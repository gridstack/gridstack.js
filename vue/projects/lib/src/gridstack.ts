import {
  defineComponent,
  h,
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  watch,
  type Component,
  type PropType,
} from 'vue'
import { GridStack, Utils } from 'gridstack'
import type {
  GridStackDroppedHandler,
  GridStackElementHandler,
  GridStackNodesHandler,
} from 'gridstack'
import { GS_CONTEXT_KEY } from './gridstack-context'
import { GridStackItem } from './gridstack-item'
import { installGridStackVueCallbacks } from './registry'
import type {
  GridHTMLElement,
  GridItemHTMLElement,
  GridStackHostApi,
  GridStackNode,
  GridStackOptions,
  GridStackWidget,
} from './types'

/** Maps `component` JSON keys to Vue components (props merged from saved `props`). */
export type ComponentMap = Record<string, Component>

/**
 * per-key JSON of the options, used to only send what changed to updateOptions().
 * Skips `children`: they are only the initial layout, GS owns the layout after init (use grid.load() to replace it) #3474
 */
function optionsSignatures(o: GridStackOptions): Record<string, string> {
  const sigs: Record<string, string> = {}
  for (const [k, v] of Object.entries(o)) {
    if (k === 'children') continue
    try {
      sigs[k] = JSON.stringify(v) ?? String(v)
    } catch {
      sigs[k] = String(v)
    }
  }
  return sigs
}

/** the <GridStack> host showing an item element now (the outermost grid it is in, sub-grids report to it) */
function hostOf(el: GridItemHTMLElement): GridStackHostApi | undefined {
  let g = el.gridstackNode?.grid
  while (g?.parentGridNode?.grid) g = g.parentGridNode.grid
  return (g?.el as GridHTMLElement | undefined)?._gridComp
}

/** all nodes in a grid, including sub-grids */
function allNodes(g: GridStack): GridStackNode[] {
  return g.engine.nodes.flatMap((n) => [n as GridStackNode, ...(n.subGrid ? allNodes(n.subGrid) : [])])
}

/**
 * `<GridStack>` — root component.
 *
 * - Pass `options` (with `children`) to seed the initial layout. `children` is only the initial layout: GS owns the layout
 *   after that, so use `grid.save()` to persist it and `grid.load()` to replace it. Later `options` changes only send the keys
 *   that changed to `grid.updateOptions()` (#3474).
 * - Pass `components` to map `component` strings in widget JSON to Vue components.
 * - Listens to all GS events via emits; also exposes `getGrid()` for imperative access.
 * - Use the `#empty` slot to render content when the grid has no items.
 * - Slot content (default) is rendered _outside_ the `.grid-stack` div (host chrome: toolbars etc.).
 */
export const GridStackComponent = defineComponent({
  name: 'GridStack',

  props: {
    options: {
      type: Object as PropType<GridStackOptions>,
      required: true,
    },
    components: {
      type: Object as PropType<ComponentMap>,
      default: () => ({}),
    },
  },

  emits: [
    'added',
    'change',
    'removed',
    'enable',
    'disable',
    'drag',
    'dragstart',
    'dragstop',
    'dropped',
    'resize',
    'resizestart',
    'resizestop',
  ],

  setup(props, { slots, emit, expose }) {
    installGridStackVueCallbacks()

    // Raw (non-reactive) reference to the GridStack instance.
    // IMPORTANT: never wrap in Vue ref() — Vue proxies break GS internals.
    let grid: GridStack | null = null
    /** options we last applied (per key JSON), to only send what changed */
    let prevOptsSigs: Record<string, string> = {}

    /**
     * Reactive flag that flips to true once the grid is initialized.
     * Used so the render function reacts to grid availability without proxying the GS instance.
     */
    const gridReady = ref(false)

    /** Bumped after GS-driven structural changes (added/removed) so descendant composables re-compute. */
    const layoutVersion = ref(0)

    /** True when the grid currently has no items. */
    const isEmpty = ref(false)

    /** IDs of widgets added by `addRemoveCB` that need a teleport anchor. */
    const syntheticIds = ref<Set<string>>(new Set())

    // Ids scheduled for deferred removal — cancelled if the same id re-registers
    // within the same microtask (cross-grid DnD: GS fires remove before add).
    const pendingRemoval = new Set<string>()

    // Item elements we created, by id. Like Angular, we keep rendering their content wherever GS moves them
    // (another grid, a sub-grid), so dragging between grids reparents the DOM instead of re-creating the content.
    const itemEls = new Map<string, GridItemHTMLElement>()

    const serializersRef = new Map<string, () => Record<string, unknown> | undefined>()
    const deserializersRef = new Map<string, (data: Record<string, unknown>) => void>()

    function registerSyntheticItemId(id: string) {
      pendingRemoval.delete(id) // cancel deferred removal for cross-grid DnD
      const next = new Set(syntheticIds.value)
      next.add(id)
      syntheticIds.value = next
    }

    function unregisterSyntheticItemId(id: string) {
      // Defer by one microtask — if registerSyntheticItemId fires in the same sync block
      // (cross-grid DnD), it cancels this removal and the Vue subtree never unmounts.
      pendingRemoval.add(id)
      void Promise.resolve().then(() => {
        if (!pendingRemoval.has(id)) return
        pendingRemoval.delete(id)
        const next = new Set(syntheticIds.value)
        next.delete(id)
        syntheticIds.value = next
        serializersRef.delete(id)
        deserializersRef.delete(id)
        itemEls.delete(id)
      })
    }

    function registerItem(id: string, el: GridItemHTMLElement) {
      itemEls.set(id, el)
    }

    /** live node of an item we created, wherever it is now (its element knows) */
    function findNode(id: string): GridStackNode | undefined {
      const node = itemEls.get(id)?.gridstackNode
      if (node) return node as GridStackNode
      return grid ? Utils.findInGrid(grid, id, true) as GridStackNode | undefined : undefined
    }

    function requestUpdate() {
      layoutVersion.value++
    }

    function registerWidgetSerializer(
      id: string,
      serialize: () => Record<string, unknown> | undefined,
      deserialize?: (data: Record<string, unknown>) => void,
    ) {
      serializersRef.set(id, serialize)
      if (deserialize) deserializersRef.set(id, deserialize)
      return () => {
        serializersRef.delete(id)
        deserializersRef.delete(id)
      }
    }

    function mergeWidgetPropsForSave(id: string, w: GridStackWidget) {
      const extra = serializersRef.get(id)?.()
      if (extra) w.props = { ...(w.props ?? {}), ...extra }
    }

    function deserializeWidget(id: string, w: GridStackWidget) {
      if (w.props) deserializersRef.get(id)?.(w.props)
    }

    const hostApi: GridStackHostApi = {
      registerItem,
      registerSyntheticItemId,
      unregisterSyntheticItemId,
      requestUpdate,
      registerWidgetSerializer,
      mergeWidgetPropsForSave,
      deserializeWidget,
    }

    /** Reference to the `.grid-stack` root div — set via `onVnodeMounted`. */
    let rootEl: GridHTMLElement | null = null

    onMounted(() => {
      if (!rootEl) return

      // Stamp _gridComp BEFORE calling init() so that addRemoveCB fires during
      // init() can already reach the host API to register synthetic item IDs.
      rootEl._gridComp = hostApi

      // Remove orphaned .grid-stack-item children left by prior hot-reload cycles
      // before calling init() so GS doesn't auto-register stale elements.
      const itemClass =
        (props.options as Record<string, unknown>).itemClass as string | undefined ??
        'grid-stack-item'
      Array.from(rootEl.children).forEach((child) => {
        if (
          child.classList.contains(itemClass) &&
          !(child as GridItemHTMLElement).gridstackNode
        ) {
          child.remove()
        }
      })

      grid = GridStack.init(props.options, rootEl)
      if (!grid) return
      prevOptsSigs = optionsSignatures(props.options)
      gridReady.value = true
      layoutVersion.value++
      isEmpty.value = !grid.engine.nodes.length

      hookEvents()
    })

    onBeforeUnmount(() => {
      unhookEvents()
      // widgets we created that now live in another <GridStack>: hand them over so they keep showing (re-created there)
      itemEls.forEach((itemEl, id) => {
        const host = hostOf(itemEl)
        if (!host || host === hostApi) return
        itemEls.delete(id)
        itemEl._gridItemRef = { id, gridComp: host }
        itemEl.querySelectorAll<GridHTMLElement>('.grid-stack').forEach((sub) => { sub._gridComp = host })
        host.registerItem(id, itemEl)
        if ((itemEl.gridstackNode as GridStackNode | undefined)?.component) host.registerSyntheticItemId(id)
      })
      // widgets another <GridStack> created that live in our grid: it can stop rendering them
      if (grid) allNodes(grid).forEach((n) => {
        const r = (n.el as GridItemHTMLElement | undefined)?._gridItemRef
        if (r && r.gridComp !== hostApi) r.gridComp.unregisterSyntheticItemId(r.id)
      })
      if (rootEl) delete rootEl._gridComp
      grid?.destroy(false)
      grid = null
      gridReady.value = false
    })

    // Watch for options reference changes and forward only the keys that changed to the live grid instance.
    // `children` is never sent again: re-sending the initial layout with an unrelated change would move the widgets back #3474
    watch(
      () => props.options,
      (next) => {
        if (!grid) return
        const sigs = optionsSignatures(next)
        const changed: Record<string, unknown> = {}
        let hasChanges = false
        for (const k in sigs) {
          if (sigs[k] !== prevOptsSigs[k]) { changed[k] = (next as Record<string, unknown>)[k]; hasChanges = true }
        }
        prevOptsSigs = sigs
        if (hasChanges) grid.updateOptions(changed as GridStackOptions)
      },
    )

    // Cross-grid DnD: GS reuses the item element, and the <GridStack> that created it keeps rendering its
    // content (no re-create). Let that one re-read the node when it changes in our grid.
    function updateOwners(nodes: GridStackNode[]) {
      const owners = new Set<GridStackHostApi>()
      nodes.forEach((n) => {
        const owner = (n.el as GridItemHTMLElement | undefined)?._gridItemRef?.gridComp
        if (owner && owner !== hostApi) owners.add(owner)
      })
      owners.forEach((owner) => owner.requestUpdate())
    }

    function hookEvents() {
      if (!grid) return

      grid.on('added', ((e: Event, nodes: Parameters<GridStackNodesHandler>[1]) => {
        layoutVersion.value++
        isEmpty.value = false
        updateOwners(nodes)
        emit('added', e, nodes)
      }) as GridStackNodesHandler)

      // change = position/resize. The portal *targets* are unaffected, but anything reading
      // node geometry (useGridStackItem().node, watched via layoutVersion) is now stale: a
      // programmatic grid.update() re-renders via updateCB -> requestUpdate while an interactive
      // drag/resize did not, so resizing an item never reached Vue (#2974).
      grid.on('change', ((e: Event, nodes: Parameters<GridStackNodesHandler>[1]) => {
        layoutVersion.value++
        updateOwners(nodes)
        emit('change', e, nodes)
      }) as GridStackNodesHandler)

      grid.on('removed', ((e: Event, nodes: Parameters<GridStackNodesHandler>[1]) => {
        layoutVersion.value++
        isEmpty.value = !grid!.engine.nodes.length
        updateOwners(nodes)
        emit('removed', e, nodes)
      }) as GridStackNodesHandler)

      grid.on('enable', (e: Event) => emit('enable', e))
      grid.on('disable', (e: Event) => emit('disable', e))

      grid.on('drag', (e: Event, el: HTMLElement) => {
        emit('drag', e, el)
      })
      grid.on('dragstart', (e: Event, el: HTMLElement) => {
        emit('dragstart', e, el)
      })
      grid.on('dragstop', (e: Event, el: HTMLElement) => {
        emit('dragstop', e, el)
      })
      grid.on('dropped', ((e: Event, prev: GridStackWidget, curr: GridStackWidget) => {
        emit('dropped', e, prev, curr)
      }) as GridStackDroppedHandler)
      grid.on('resize', ((e: Event, el: HTMLElement) => {
        emit('resize', e, el)
      }) as GridStackElementHandler)
      grid.on('resizestart', ((e: Event, el: HTMLElement) => {
        emit('resizestart', e, el)
      }) as GridStackElementHandler)
      grid.on('resizestop', ((e: Event, el: HTMLElement) => {
        emit('resizestop', e, el)
      }) as GridStackElementHandler)
    }

    function unhookEvents() {
      if (!grid) return
      ;['added', 'change', 'removed', 'enable', 'disable', 'drag', 'dragstart', 'dragstop',
        'dropped', 'resize', 'resizestart', 'resizestop'].forEach((ev) => grid!.off(ev))
    }

    expose({
      getGrid: () => grid,
    })

    // Provide context so GridStackItem and composables can reach the grid.
    provide(GS_CONTEXT_KEY, {
      get grid() { return grid },
      layoutVersion,
      findNode,
      registerWidgetSerializer,
    })

    return () => {
      // Build teleport anchors for GS-driven (synthetic) widget additions.
      const synItems: ReturnType<typeof h>[] = []
      if (gridReady.value && grid && syntheticIds.value.size > 0) {
        for (const synId of syntheticIds.value) {
          const node = findNode(synId) as GridStackWidget | undefined
          if (!node?.component) continue
          const Comp = props.components[node.component]
          if (!Comp) continue
          const wProps = (node.props ?? {}) as Record<string, unknown>
          synItems.push(
            h(GridStackItem, { key: `__gs_syn__${synId}`, id: synId, options: node as Partial<GridStackWidget> },
              { default: () => h(Comp, wProps) },
            ),
          )
        }
      }

      return h('div', { class: 'gs-wrapper' }, [
        // Empty slot — rendered when grid has no items (mirrors Angular [empty-content]).
        isEmpty.value ? slots.empty?.() : undefined,
        // The `.grid-stack` div — onVnodeMounted captures the DOM reference.
        h('div', {
          class: 'grid-stack',
          onVnodeMounted: (vnode) => {
            rootEl = vnode.el as GridHTMLElement | null
          },
        }, synItems),
        // Default slot rendered outside the grid (toolbars, debug panels, etc.).
        slots.default?.(),
      ])
    }
  },
})

export { GridStackComponent as GridStack }
