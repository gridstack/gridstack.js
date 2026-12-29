import { describe, it, expect, afterEach, vi } from 'vitest'
import { createApp, defineComponent, h, onMounted, onUnmounted, ref, type App } from 'vue'
import type { GridHTMLElement, GridItemHTMLElement, GridStack as GridStackInstance } from 'gridstack'
import type { GridStackWidget } from './src/types'
import { GridStack } from './src/gridstack'
import { useWidgetSerializer, useGridStackItem, useGridStack } from './src/composables'

function flush(): Promise<void> {
  return new Promise((r) => setTimeout(r, 50))
}

/** Mount a Vue app into a fresh div and return { app, container }. */
function mountApp(component: ReturnType<typeof defineComponent> | ReturnType<typeof h>) {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const app = createApp(typeof component === 'object' && 'setup' in component
    ? component
    : defineComponent({ render: () => component }))
  app.mount(container)
  return { app, container }
}

/**
 * Replicates the DOM/engine bookkeeping GS core does in the `drop` handler when an
 * item is dragged from one live grid into another (gridstack.ts `.on(this.el, 'drop', ...)`):
 * the item element is reused via `appendChild` (no `addRemoveCB` call) and the node object
 * is moved from one engine's node list to the other's. Used to reproduce cross-grid DnD
 * without driving the real pointer-based drag/drop implementation through jsdom.
 */
function simulateCrossGridDrop(from: GridStackInstance, to: GridStackInstance, el: GridItemHTMLElement) {
  const node = el.gridstackNode!
  const f = from as unknown as { engine: { nodes: unknown[]; removedNodes: unknown[]; removeNodeFromLayoutCache(n: unknown): void }; _triggerRemoveEvent(): unknown; _triggerChangeEvent(): unknown }
  const t = to as unknown as { engine: { nodes: unknown[]; addedNodes: unknown[] }; el: HTMLElement; _triggerAddEvent(): unknown; _triggerChangeEvent(): unknown }

  f.engine.removeNodeFromLayoutCache(node)
  f.engine.nodes = f.engine.nodes.filter((n) => n !== node)
  f.engine.removedNodes.push(node)
  f._triggerRemoveEvent()
  f._triggerChangeEvent()

  node.grid = to
  t.engine.nodes.push(node)
  t.el.appendChild(el)
  t.engine.addedNodes.push(node)
  t._triggerAddEvent()
  t._triggerChangeEvent()
}

describe('GridStack Vue wrapper', () => {
  let app: App
  let container: HTMLDivElement

  afterEach(() => {
    app?.unmount()
    container?.remove()
  })

  it('renders component mode into .grid-stack-item-content via teleport', async () => {
    const T = defineComponent({
      props: { label: { type: String, default: '' } },
      setup(props) {
        return () => h('span', { 'data-testid': 'portal' }, props.label)
      },
    })

    const Root = defineComponent({
      setup() {
        const options = {
          column: 12, cellHeight: 50, margin: 0,
          children: [
            { id: 'a', x: 0, y: 0, w: 2, h: 2, component: 'T', props: { label: 'hello' } },
          ],
        }
        return () =>
          h(GridStack, { options, components: { T } })
      },
    })

    ;({ app, container } = mountApp(Root))
    await flush()

    expect(document.querySelector('[data-testid="portal"]')?.textContent).toBe('hello')
  })

  it('renders a drag-in widget that has a component but no id (#2976)', async () => {
    const T = defineComponent({
      props: { label: { type: String, default: '' } },
      setup(props) {
        return () => h('span', { 'data-testid': 'portal' }, props.label)
      },
    })

    const Root = defineComponent({
      setup() {
        const options = {
          column: 12, cellHeight: 50, margin: 0,
          children: [],
        }
        return () =>
          h(GridStack, { options, components: { T } })
      },
    })

    ;({ app, container } = mountApp(Root))
    await flush()

    const gridEl = container.querySelector('.grid-stack') as GridHTMLElement
    const grid = gridEl.gridstack!

    // drag-in nodes don't have ids, only the spec they carry.
    const spec: GridStackWidget = { x: 0, y: 0, w: 2, h: 2, component: 'T', props: { label: 'hello' } }
    grid.addWidget(spec)
    await flush()

    expect(document.querySelector('[data-testid="portal"]')?.textContent).toBe('hello')
  })

  it('save() merges useWidgetSerializer into widget props', async () => {
    const Num = defineComponent({
      props: { start: { type: Number, default: 0 } },
      setup(props) {
        const n = ref(props.start)
        useWidgetSerializer({ serialize: () => ({ extra: n.value }) })
        return () => h('span', { 'data-testid': 'num' }, String(n.value))
      },
    })

    const Root = defineComponent({
      setup() {
        const options = {
          column: 12, cellHeight: 50, margin: 0,
          children: [
            { id: 'c1', x: 0, y: 0, w: 2, h: 2, component: 'Num', props: { start: 7 } },
          ],
        }
        return () =>
          h(GridStack, { options, components: { Num } })
      },
    })

    ;({ app, container } = mountApp(Root))
    await flush()

    const gridEl = container.querySelector('.grid-stack') as GridHTMLElement
    const g = gridEl?.gridstack
    expect(g).toBeTruthy()
    const saved = g!.save(true, false) as GridStackWidget[]
    const w = saved.find((n) => String(n.id) === 'c1')
    expect(w?.props?.extra).toBe(7)
  })

  it('supports two sibling grids', async () => {
    const Root = defineComponent({
      setup() {
        return () =>
          h('div', [
            h(GridStack, { options: { column: 12, cellHeight: 40, margin: 0, children: [] }, components: {} }),
            h(GridStack, { options: { column: 6, cellHeight: 40, margin: 0, children: [] }, components: {} }),
          ])
      },
    })

    ;({ app, container } = mountApp(Root))
    await flush()

    expect(container.querySelectorAll('.grid-stack').length).toBe(2)
  })

  it('keeps slot content outside the .grid-stack root (no overlap with items)', async () => {
    const Root = defineComponent({
      setup() {
        return () =>
          h(
            GridStack,
            { options: { column: 12, cellHeight: 40, margin: 0, children: [] }, components: {} },
            { default: () => h('div', { 'data-testid': 'host-chrome' }, 'toolbar') },
          )
      },
    })

    ;({ app, container } = mountApp(Root))
    await flush()

    const chrome = container.querySelector('[data-testid="host-chrome"]')
    const stack = container.querySelector('.grid-stack')
    expect(chrome).toBeTruthy()
    expect(stack).toBeTruthy()
    expect(stack?.contains(chrome)).toBe(false)
  })

  it('unmount destroys without throwing', async () => {
    const T = defineComponent({
      props: { t: { type: String, default: '' } },
      setup(props) { return () => h('span', props.t) },
    })

    const show = ref(true)
    const Root = defineComponent({
      setup() {
        return () =>
          show.value
            ? h(GridStack, {
                options: {
                  column: 12, cellHeight: 40,
                  children: [{ id: 'x', x: 0, y: 0, w: 1, h: 1, component: 'T', props: { t: 'x' } }],
                },
                components: { T },
              })
            : h('div')
      },
    })

    ;({ app, container } = mountApp(Root))
    await flush()

    show.value = false
    await flush()

    expect(container.querySelector('.grid-stack')).toBeNull()
  })

  it('keeps component content rendered after cross-grid drag & drop (#3371)', async () => {
    const T = defineComponent({
      props: { label: { type: String, default: '' } },
      setup(props) {
        return () => h('span', { 'data-testid': 'portal' }, props.label)
      },
    })

    const Root = defineComponent({
      setup() {
        const optionsA = {
          column: 12, cellHeight: 50, margin: 0, acceptWidgets: true,
          children: [
            { id: 'a1', x: 0, y: 0, w: 2, h: 2, component: 'T', props: { label: 'hello' } },
          ],
        }
        const optionsB = {
          column: 12, cellHeight: 50, margin: 0, acceptWidgets: true,
          children: [] as GridStackWidget[],
        }
        return () =>
          h('div', [
            h(GridStack, { options: optionsA, components: { T } }),
            h(GridStack, { options: optionsB, components: { T } }),
          ])
      },
    })

    ;({ app, container } = mountApp(Root))
    await flush()

    expect(document.querySelector('[data-testid="portal"]')?.textContent).toBe('hello')

    const [gridElA, gridElB] = Array.from(container.querySelectorAll('.grid-stack')) as GridHTMLElement[]
    const gridA = gridElA.gridstack!
    const gridB = gridElB.gridstack!
    const itemEl = gridElA.querySelector('.grid-stack-item') as GridItemHTMLElement

    simulateCrossGridDrop(gridA, gridB, itemEl)
    await flush()

    // The item's DOM element physically moved into grid B's container...
    expect(gridElB.contains(itemEl)).toBe(true)
    // ...and its Vue-rendered content must have followed, not been unmounted.
    expect(document.querySelector('[data-testid="portal"]')?.textContent).toBe('hello')
  })

  it('re-renders item content after an interactive resize (#2974)', async () => {
    const ShowH = defineComponent({
      setup() {
        const item = useGridStackItem()
        return () => h('span', { 'data-testid': 'h' }, String(item.node?.h ?? '?'))
      },
    })

    const Root = defineComponent({
      setup() {
        const options = {
          column: 12, cellHeight: 50, margin: 0,
          children: [{ id: 'z1', x: 0, y: 0, w: 2, h: 2, component: 'H' }],
        }
        return () => h(GridStack, { options, components: { H: ShowH } })
      },
    })

    ;({ app, container } = mountApp(Root))
    await flush()

    expect(document.querySelector('[data-testid="h"]')?.textContent).toBe('2')

    const gridEl = container.querySelector('.grid-stack') as GridHTMLElement
    const g = gridEl.gridstack!

    // what an interactive resize leaves behind: the node is mutated in place and `change` fires.
    // (a programmatic grid.update() instead goes through updateCB -> requestUpdate, which did bump)
    const t = g as unknown as { _triggerChangeEvent(): unknown }
    g.engine.nodes[0].h = 5
    g.engine.nodes[0]._dirty = true
    t._triggerChangeEvent()
    await flush()

    expect(document.querySelector('[data-testid="h"]')?.textContent).toBe('5')
  })

  it('keeps item content mounted when change fires while node.el is the drag placeholder (#3459)', async () => {
    let mounts = 0
    const Probe = defineComponent({
      setup() {
        mounts++
        return () => h('span', { 'data-testid': 'probe' }, 'hi')
      },
    })

    const Root = defineComponent({
      setup() {
        const options = {
          column: 12, cellHeight: 50, margin: 0,
          children: [{ id: 'p1', x: 0, y: 0, w: 2, h: 2, component: 'P' }],
        }
        return () => h(GridStack, { options, components: { P: Probe } })
      },
    })

    ;({ app, container } = mountApp(Root))
    await flush()
    expect(document.querySelector('[data-testid="probe"]')).not.toBeNull()

    const g = (container.querySelector('.grid-stack') as GridHTMLElement).gridstack!
    const node = g.engine.nodes[0]
    const realEl = node.el!

    // what _onStartMoving leaves behind: node.el is the placeholder (no .grid-stack-item-content)
    node.el = g.placeholder
    const t = g as unknown as { _triggerChangeEvent(): unknown }
    node.h = 3
    node._dirty = true
    t._triggerChangeEvent()
    await flush()

    expect(document.querySelector('[data-testid="probe"]')).not.toBeNull()
    expect(mounts).toBe(1)

    node.el = realEl
  })

  it('#3474 only sends the changed options keys to updateOptions(), never children again', async () => {
    // app re-renders with an unrelated option change, and children still holding the initial layout
    const children = [{ id: 'a', x: 0, y: 0, w: 2, h: 1 }, { id: 'b', x: 2, y: 0, w: 2, h: 1 }]
    const cls = ref('v1')
    const tick = ref(0)
    const Root = defineComponent({
      setup() {
        return () => h('div', { 'data-tick': tick.value }, [
          h(GridStack, { options: { column: 12, cellHeight: 50, margin: 0, class: cls.value, children: children.map(w => ({ ...w })) } }),
        ])
      },
    })

    ;({ app, container } = mountApp(Root))
    await flush()
    const g = (container.querySelector('.grid-stack') as GridHTMLElement).gridstack!
    const a = g.engine.nodes.find(n => n.id === 'a')!
    g.update(a.el!, { x: 6 }) // user moved it - GS owns the layout now
    const spy = vi.spyOn(g, 'updateOptions')

    tick.value++ // same content, new options object
    await flush()
    expect(spy).not.toHaveBeenCalled()

    cls.value = 'v2'
    await flush()
    expect(spy).toHaveBeenCalledTimes(1)
    expect(spy).toHaveBeenCalledWith({ class: 'v2' })
    expect(g.el.classList.contains('v2')).toBe(true)
    expect(a.x).toBe(6) // not reverted to the initial children
    spy.mockRestore()
  })

  describe('dragging between grids keeps the widget content (reparent, no re-create)', () => {
    // each instance gets a new name, so a re-create shows in the log
    let seq = 0
    let log: string[] = []
    let api: ReturnType<typeof useGridStack> | undefined
    const W = defineComponent({
      setup() {
        const s = `w${++seq}`
        const item = useGridStackItem()
        api = useGridStack()
        useWidgetSerializer({ serialize: () => ({ s }) })
        onMounted(() => log.push(`mount ${s}`))
        onUnmounted(() => log.push(`unmount ${s}`))
        return () => h('span', { 'data-testid': 'w' }, `${s}:${item.node?.h}`)
      },
    })
    const opts = { column: 12, cellHeight: 50, margin: 0, acceptWidgets: true }
    const optsA = { ...opts, children: [{ id: 'x', x: 0, y: 0, w: 2, h: 1, component: 'W' }] }
    const optsB = { ...opts, children: [] as GridStackWidget[] }
    const showA = ref(true)
    const showB = ref(true)
    const text = () => document.querySelector('[data-testid="w"]')?.textContent

    /** mount grids A (with widget x) and B, then drop x into B */
    async function dropAtoB() {
      seq = 0; log = []
      showA.value = true; showB.value = true
      const Root = defineComponent({
        setup() {
          return () => h('div', [
            showA.value ? h(GridStack, { key: 'A', options: optsA, components: { W } }) : null,
            showB.value ? h(GridStack, { key: 'B', options: optsB, components: { W } }) : null,
          ])
        },
      })
      ;({ app, container } = mountApp(Root))
      await flush()
      const [elA, elB] = Array.from(container.querySelectorAll('.grid-stack')) as GridHTMLElement[]
      const [A, B] = [elA.gridstack!, elB.gridstack!]
      const itemEl = elA.querySelector('.grid-stack-item') as GridItemHTMLElement
      simulateCrossGridDrop(A, B, itemEl)
      await flush()
      return { A, B, elA, elB, itemEl }
    }

    it('keeps the same instance, follows changes in the new grid, saves and comes back', async () => {
      const { A, B, elA, elB, itemEl } = await dropAtoB()
      expect(elB.contains(itemEl)).toBe(true)
      expect(log).toEqual(['mount w1'])
      expect(text()).toBe('w1:1')

      // a change in B (ex: resize) re-renders the widget, even though A's <GridStack> renders it
      const t = B as unknown as { _triggerChangeEvent(): unknown }
      const n = itemEl.gridstackNode!
      n.h = 3
      n._dirty = true
      t._triggerChangeEvent()
      await flush()
      expect(text()).toBe('w1:3')

      // B's save() still gets the widget serializer data
      expect((B.save(false) as GridStackWidget[])[0].props).toEqual({ s: 'w1' })

      // and back to A
      simulateCrossGridDrop(B, A, itemEl)
      await flush()
      expect(elA.contains(itemEl)).toBe(true)
      expect(log).toEqual(['mount w1'])
    })

    it('removing it from the new grid removes its content (also through useGridStack())', async () => {
      let { B, itemEl } = await dropAtoB()
      B.removeWidget(itemEl)
      await flush()
      expect(log).toEqual(['mount w1', 'unmount w1'])
      expect(text()).toBeUndefined()
      app.unmount(); container.remove()

      ;({ B, itemEl } = await dropAtoB())
      api!.removeWidget(itemEl) // A's api, item now in B
      await flush()
      expect(B.engine.nodes.length).toBe(0)
      expect(log).toEqual(['mount w1', 'unmount w1'])
    })

    it('unmounting the grid it came from hands it to the new grid', async () => {
      const { B, elB, itemEl } = await dropAtoB()
      showA.value = false
      await flush()
      // A's Vue tree is gone, so it is re-created once, in B
      expect(log).toEqual(['mount w1', 'unmount w1', 'mount w2'])
      expect(elB.contains(itemEl)).toBe(true)
      expect(text()).toBe('w2:1')
      expect((B.save(false) as GridStackWidget[])[0].props).toEqual({ s: 'w2' })
    })

    it('unmounting the grid it was dragged to removes its content', async () => {
      await dropAtoB()
      showB.value = false
      await flush()
      expect(log).toEqual(['mount w1', 'unmount w1'])
      expect(text()).toBeUndefined()
    })
  })
})
