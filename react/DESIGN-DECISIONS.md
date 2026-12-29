# React wrapper design decisions

## Two public components

`<GridStack>` and `<GridStackItem>` are the only **required** building blocks. There is no separate React “provider” layer: the grid host installs GridStack’s **static** callbacks once (`installGridStackReactCallbacks`) so `addRemoveCB` / `saveCB` / `updateCB` behave like the Angular wrapper—dispatch through DOM back-refs (`_gridComp` on the grid element, `_gridItemRef` on items) instead of closing over per-app React state.

## Component mode vs templating every cell

**Recommended:** define layout as JSON (`options.children`) plus a `components` map keyed by the `component` field on each widget, mirroring Angular’s `selector` + `input` (`component` + `props`). React content is rendered with **`createPortal`** into `.grid-stack-item-content` so the React tree can stay mounted across drag/reparent when the DOM node moves.

## Cross-grid drag keeps the content (owner model)

React can't move a subtree from one parent component to another without unmounting it, so the `<GridStack>` that created a widget keeps rendering it wherever GS moves its element (another grid, a sub-grid) - same as Angular, where the item component stays in the source grid's `ViewContainerRef`. GS reparents the element, and the `.grid-stack-item-content` node the portal targets moves with it, so nothing is re-created. The host looks its widgets up by element (`findNode()`), the grid a widget is dragged to tells the owner to re-render it on `added`/`change`/`removed`, and on unmount an owner hands its widgets living elsewhere to that grid's `<GridStack>` (re-created once there, as its own React tree is going away).

**Not recommended:** driving the grid purely from React with `items.map(() => <GridStackItem>)` as the source of truth for *which* widgets exist. That fights GridStack’s ownership of add/remove and external drops.

## Save / restore

`grid.save()` uses `GridStack.saveCB` to copy `component` / `props` from engine nodes into the serialized widget. `useWidgetSerializer` registers per-item `serialize()` hooks that are merged into `props` during save (via `mergeWidgetPropsForSave` on the host API).

## Types

Public widget/options types extend the core `gridstack` types with optional `component`, `props`, and DOM extensions (`GridHTMLElement`, `GridItemHTMLElement`). Consumers can import from `gridstack/dist/react` after a build that emits `dist/react/`.

## Legacy wrapper

The previous `GridStackProvider` / `GridStackRender` / `GridStackRenderProvider` stack under `react/lib/` has been removed in favor of this API.
