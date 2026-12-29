import { useContext, useEffect, useMemo, useRef } from "react";
import { Utils } from "gridstack";
import type { GridItemHTMLElement, GridStackElement, GridStackNode } from "gridstack";
import { GridStackContext } from "./gridstack-context";
import { GridStackWidgetContext } from "./gridstack-widget-context";
import type { GridStackWidget } from "./types";

export interface UseWidgetSerializerOptions<T extends Record<string, unknown>> {
  serialize?: () => T | undefined;
  deserialize?: (data: T) => void;
}

/**
 * Registers serialize/deserialize for a widget component.
 * `serialize` is called during `grid.save()`; `deserialize` is called when GS
 * updates the node (e.g. after `grid.load()` or `updateCB`).
 */
export function useWidgetSerializer<T extends Record<string, unknown>>(
  _opts: UseWidgetSerializerOptions<T>
): void {
  const ctx = useContext(GridStackWidgetContext);
  const optsRef = useRef(_opts);
  optsRef.current = _opts;

  useEffect(() => {
    if (!ctx?.registerSerializer) return;
    return ctx.registerSerializer(
      () => optsRef.current.serialize?.() as Record<string, unknown> | undefined,
      (data) => optsRef.current.deserialize?.(data as T)
    );
  }, [ctx]);
}

export function useGridStack() {
  const ctx = useContext(GridStackContext);
  if (!ctx) {
    throw new Error("useGridStack must be used within <GridStack>");
  }
  const { grid, layoutVersion, registerWidgetSerializer } = ctx;
  return useMemo(
    () => ({
      grid,
      layoutVersion,
      registerWidgetSerializer,
      addWidget: (w: GridStackWidget) => grid?.addWidget(w),
      // remove from the grid the item is in now (it may have been dragged to another grid or a sub-grid)
      removeWidget: (
        el: GridStackElement,
        removeDOM?: boolean,
        triggerEvent?: boolean
      ) => Utils.getElements(el).forEach((e) =>
        ((e as GridItemHTMLElement).gridstackNode?.grid ?? grid)?.removeWidget(e, removeDOM, triggerEvent)),
      removeAll: (removeDOM = true) => grid?.removeAll(removeDOM),
      save: (saveContent = true, saveGridOpt = false) =>
        grid?.save(saveContent, saveGridOpt),
    }),
    [grid, layoutVersion, registerWidgetSerializer]
  );
}

export type UseGridStackItemResult = {
  id: string;
  node: GridStackNode | undefined;
};

export function useGridStackItem(): UseGridStackItemResult {
  const wctx = useContext(GridStackWidgetContext);
  const ctx = useContext(GridStackContext);
  if (!wctx?.id) {
    throw new Error("useGridStackItem must be used inside <GridStackItem> content");
  }
  if (!ctx) {
    throw new Error("useGridStackItem must be used within <GridStack>");
  }
  const { findNode, layoutVersion } = ctx;
  // found by its element, so items dragged to another grid or a sub-grid are still found
  const node = useMemo(
    () => findNode(wctx.id),
    [findNode, wctx.id, layoutVersion] // eslint-disable-line react-hooks/exhaustive-deps -- layoutVersion: re-read on GS changes
  );
  return { id: wctx.id, node };
}
