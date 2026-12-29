import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { createRoot, type Root } from "react-dom/client";
import { act } from "react";
import { useEffect, useState } from "react";
import type { GridHTMLElement, GridItemHTMLElement, GridStack as GridStackInstance } from "gridstack";
import type { GridStackWidget } from "gridstack";
import { GridStack } from "./src/gridstack";
import { useWidgetSerializer, useGridStackItem, useGridStack } from "./src/hooks";

function flush(): Promise<void> {
  return new Promise((r) => {
    setTimeout(r, 0);
  });
}

/**
 * Replicates the DOM/engine bookkeeping GS core does in the `drop` handler when an
 * item is dragged from one live grid into another (gridstack.ts `.on(this.el, 'drop', ...)`):
 * the item element is reused via `appendChild` (no `addRemoveCB` call) and the node object
 * is moved from one engine's node list to the other's. Used to reproduce cross-grid DnD
 * without driving the real pointer-based drag/drop implementation through jsdom.
 */
function simulateCrossGridDrop(from: GridStackInstance, to: GridStackInstance, el: GridItemHTMLElement) {
  const node = el.gridstackNode!;
  const f = from as unknown as { engine: { nodes: unknown[]; removedNodes: unknown[]; removeNodeFromLayoutCache(n: unknown): void }; _triggerRemoveEvent(): unknown; _triggerChangeEvent(): unknown };
  const t = to as unknown as { engine: { nodes: unknown[]; addedNodes: unknown[] }; el: HTMLElement; _triggerAddEvent(): unknown; _triggerChangeEvent(): unknown };

  f.engine.removeNodeFromLayoutCache(node);
  f.engine.nodes = f.engine.nodes.filter((n) => n !== node);
  f.engine.removedNodes.push(node);
  f._triggerRemoveEvent();
  f._triggerChangeEvent();

  node.grid = to;
  t.engine.nodes.push(node);
  t.el.appendChild(el);
  t.engine.addedNodes.push(node);
  t._triggerAddEvent();
  t._triggerChangeEvent();
}

function Num({ start }: { start: number }) {
  const [n] = useState(start);
  useWidgetSerializer({ serialize: () => ({ extra: n }) });
  return <span data-testid="num">{n}</span>;
}

describe("GridStack React wrapper", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  it("renders component mode into .grid-stack-item-content via portal", async () => {
    await act(async () => {
      root.render(
        <GridStack
          options={{
            column: 12,
            cellHeight: 50,
            margin: 0,
            children: [
              {
                id: "a",
                x: 0,
                y: 0,
                w: 2,
                h: 2,
                component: "T",
                props: { label: "hello" },
              },
            ],
          }}
          components={{
            T: (p: Record<string, unknown>) => (
              <span data-testid="portal">{String(p.label ?? "")}</span>
            ),
          }}
        />
      );
    });
    await act(flush);
    expect(document.querySelector("[data-testid=\"portal\"]")?.textContent).toBe(
      "hello"
    );
  });

  it("save() merges useWidgetSerializer into widget props", async () => {
    await act(async () => {
      root.render(
        <GridStack
          options={{
            column: 12,
            cellHeight: 50,
            margin: 0,
            children: [
              {
                id: "c1",
                x: 0,
                y: 0,
                w: 2,
                h: 2,
                component: "Num",
                props: { start: 7 },
              },
            ],
          }}
          components={{
            Num: (p: Record<string, unknown>) => (
              <Num start={Number(p.start ?? 0)} />
            ),
          }}
        />
      );
    });
    await act(flush);

    const gridEl = container.querySelector(".grid-stack") as GridHTMLElement;
    const g = gridEl?.gridstack;
    expect(g).toBeTruthy();
    const saved = g!.save(true, false) as GridStackWidget[];
    const w = saved.find((n) => String(n.id) === "c1");
    expect(w?.props?.extra).toBe(7);
  });

  it("supports two sibling grids", async () => {
    await act(async () => {
      root.render(
        <>
          <GridStack
            options={{ column: 12, cellHeight: 40, margin: 0, children: [] }}
            components={{}}
          />
          <GridStack
            options={{ column: 6, cellHeight: 40, margin: 0, children: [] }}
            components={{}}
          />
        </>
      );
    });
    await act(flush);
    expect(container.querySelectorAll(".grid-stack").length).toBe(2);
  });

  it("keeps React host chrome outside the .grid-stack root (no overlap with items)", async () => {
    await act(async () => {
      root.render(
        <GridStack
          options={{ column: 12, cellHeight: 40, margin: 0, children: [] }}
          components={{}}
        >
          <div data-testid="host-chrome">toolbar</div>
        </GridStack>
      );
    });
    await act(flush);
    const chrome = container.querySelector("[data-testid=\"host-chrome\"]");
    const stack = container.querySelector(".grid-stack");
    expect(chrome).toBeTruthy();
    expect(stack).toBeTruthy();
    expect(stack?.contains(chrome)).toBe(false);
  });

  it("unmount destroys without throwing", async () => {
    await act(async () => {
      root.render(
        <GridStack
          options={{
            column: 12,
            cellHeight: 40,
            children: [
              {
                id: "x",
                x: 0,
                y: 0,
                w: 1,
                h: 1,
                component: "T",
                props: { t: "x" },
              },
            ],
          }}
          components={{
            T: (p: Record<string, unknown>) => (
              <span>{String(p.t ?? "")}</span>
            ),
          }}
        />
      );
    });
    await act(flush);
    await act(async () => {
      root.render(<div />);
    });
    await act(flush);
    expect(container.querySelector(".grid-stack")).toBeNull();
  });

  it("keeps component content rendered after cross-grid drag & drop (#3371)", async () => {
    const T = (p: Record<string, unknown>) => (
      <span data-testid="portal">{String(p.label ?? "")}</span>
    );

    await act(async () => {
      root.render(
        <>
          <GridStack
            options={{
              column: 12,
              cellHeight: 50,
              margin: 0,
              acceptWidgets: true,
              children: [
                { id: "a1", x: 0, y: 0, w: 2, h: 2, component: "T", props: { label: "hello" } },
              ],
            }}
            components={{ T }}
          />
          <GridStack
            options={{ column: 12, cellHeight: 50, margin: 0, acceptWidgets: true, children: [] }}
            components={{ T }}
          />
        </>
      );
    });
    await act(flush);

    expect(document.querySelector("[data-testid=\"portal\"]")?.textContent).toBe("hello");

    const [gridElA, gridElB] = Array.from(
      container.querySelectorAll(".grid-stack")
    ) as GridHTMLElement[];
    const gridA = gridElA.gridstack!;
    const gridB = gridElB.gridstack!;
    const itemEl = gridElA.querySelector(".grid-stack-item") as GridItemHTMLElement;

    await act(async () => {
      simulateCrossGridDrop(gridA, gridB, itemEl);
    });
    await act(flush);

    // The item's DOM element physically moved into grid B's container...
    expect(gridElB.contains(itemEl)).toBe(true);
    // ...and its React-rendered content must have followed, not been unmounted.
    expect(document.querySelector("[data-testid=\"portal\"]")?.textContent).toBe("hello");
  });

  it("#2976 renders a sidebar drag-in widget that has a component but no id", async () => {
    await act(async () => {
      root.render(
        <GridStack
          options={{ column: 12, cellHeight: 50, margin: 0, children: [] }}
          components={{
            Side: (p: Record<string, unknown>) => (
              <span data-testid="dragin">{String(p.label ?? "")}</span>
            ),
          }}
        />
      );
    });
    await act(flush);

    const gridEl = container.querySelector(".grid-stack") as GridHTMLElement;
    const g = gridEl?.gridstack as GridStackInstance;
    expect(g).toBeTruthy();

    // What GS core does at the end of its `drop` handler for a sidebar item
    // (gridstack.ts: `el = this.addWidget(node)`): the spec comes straight from
    // GridStack.setupDragIn(..., widgets) so it has NO id of its own.
    await act(async () => {
      g.addWidget({ w: 2, h: 2, component: "Side", props: { label: "dropped" } } as GridStackWidget);
    });
    await act(flush);

    expect(
      document.querySelector('[data-testid="dragin"]')?.textContent
    ).toBe("dropped");

    // a second drop of the same spec must get its own portal, not collide with the first
    await act(async () => {
      g.addWidget({ w: 2, h: 2, component: "Side", props: { label: "again" } } as GridStackWidget);
    });
    await act(flush);
    const both = Array.from(document.querySelectorAll('[data-testid="dragin"]')).map(e => e.textContent);
    expect(both.sort()).toEqual(["again", "dropped"]);

    // and the minted id round-trips through save() so layouts stay reloadable
    const saved = g.save(false) as GridStackWidget[];
    expect(saved.length).toBe(2);
    expect(saved.every(w => !!w.id)).toBe(true);
    expect(new Set(saved.map(w => w.id)).size).toBe(2);
  });

  it("#2974 re-renders item content after an interactive resize (change event)", async () => {
    function ShowH() {
      const { node } = useGridStackItem();
      return <span data-testid="h">{String(node?.h ?? "?")}</span>;
    }

    await act(async () => {
      root.render(
        <GridStack
          options={{
            column: 12, cellHeight: 50, margin: 0,
            children: [{ id: "z1", x: 0, y: 0, w: 2, h: 2, component: "H" }],
          }}
          components={{ H: () => <ShowH /> }}
        />
      );
    });
    await act(flush);
    expect(document.querySelector('[data-testid="h"]')?.textContent).toBe("2");

    const gridEl = container.querySelector(".grid-stack") as GridHTMLElement;
    const g = gridEl?.gridstack as GridStackInstance;

    // what an interactive resize leaves behind: the node is mutated in place and `change` fires.
    // (a programmatic grid.update() instead goes through updateCB -> requestUpdate, which did bump)
    const t = g as unknown as { _triggerChangeEvent(): unknown };
    await act(async () => {
      g.engine.nodes[0].h = 5;
      g.engine.nodes[0]._dirty = true;
      t._triggerChangeEvent();
    });
    await act(flush);

    expect(document.querySelector('[data-testid="h"]')?.textContent).toBe("5");
  });

  describe("dragging between grids keeps the widget content (reparent, no re-create)", () => {
    // each instance gets a new name, so a re-create shows in the log
    let seq = 0;
    let log: string[] = [];
    let api: ReturnType<typeof useGridStack> | undefined;
    function W() {
      const [s] = useState(() => `w${++seq}`);
      const { node } = useGridStackItem();
      api = useGridStack();
      useWidgetSerializer({ serialize: () => ({ s }) });
      useEffect(() => {
        log.push(`mount ${s}`);
        return () => { log.push(`unmount ${s}`); };
      }, [s]);
      return <span data-testid="w">{`${s}:${node?.h}`}</span>;
    }
    const opts = { column: 12, cellHeight: 50, margin: 0, acceptWidgets: true };
    const optsA = { ...opts, children: [{ id: "x", x: 0, y: 0, w: 2, h: 1, component: "W" }] };
    const optsB = { ...opts, children: [] };
    const renderGrids = (a = true, b = true) => root.render(<>
      {a && <GridStack key="A" options={optsA} components={{ W }} />}
      {b && <GridStack key="B" options={optsB} components={{ W }} />}
    </>);
    const text = () => document.querySelector('[data-testid="w"]')?.textContent;

    /** render grids A (with widget x) and B, then drop x into B */
    async function dropAtoB() {
      await act(async () => { root.render(<></>); }); // fresh grids
      await act(flush);
      seq = 0; log = [];
      await act(async () => { renderGrids(); });
      await act(flush);
      const [elA, elB] = Array.from(container.querySelectorAll(".grid-stack")) as GridHTMLElement[];
      const [A, B] = [elA.gridstack!, elB.gridstack!];
      const itemEl = elA.querySelector(".grid-stack-item") as GridItemHTMLElement;
      await act(async () => { simulateCrossGridDrop(A, B, itemEl); });
      await act(flush);
      return { A, B, elA, elB, itemEl };
    }

    it("keeps the same instance, follows changes in the new grid, saves and comes back", async () => {
      const { A, B, elA, elB, itemEl } = await dropAtoB();
      expect(elB.contains(itemEl)).toBe(true);
      expect(log).toEqual(["mount w1"]);
      expect(text()).toBe("w1:1");

      // a change in B (ex: resize) re-renders the widget, even though A's <GridStack> renders it
      const t = B as unknown as { _triggerChangeEvent(): unknown };
      await act(async () => {
        const n = itemEl.gridstackNode!;
        n.h = 3;
        n._dirty = true;
        t._triggerChangeEvent();
      });
      await act(flush);
      expect(text()).toBe("w1:3");

      // B's save() still gets the widget serializer data
      expect((B.save(false) as GridStackWidget[])[0].props).toEqual({ s: "w1" });

      // and back to A
      await act(async () => { simulateCrossGridDrop(B, A, itemEl); });
      await act(flush);
      expect(elA.contains(itemEl)).toBe(true);
      expect(log).toEqual(["mount w1"]);
    });

    it("removing it from the new grid removes its content (also through useGridStack())", async () => {
      let { B, itemEl } = await dropAtoB();
      await act(async () => { B.removeWidget(itemEl); });
      await act(flush);
      expect(log).toEqual(["mount w1", "unmount w1"]);
      expect(text()).toBeUndefined();

      ({ B, itemEl } = await dropAtoB());
      await act(async () => { api!.removeWidget(itemEl); }); // A's api, item now in B
      await act(flush);
      expect(B.engine.nodes.length).toBe(0);
      expect(log).toEqual(["mount w1", "unmount w1"]);
    });

    it("unmounting the grid it came from hands it to the new grid", async () => {
      const { B, elB, itemEl } = await dropAtoB();
      await act(async () => { renderGrids(false, true); });
      await act(flush);
      // A's React tree is gone, so it is re-created once, in B
      expect(log).toEqual(["mount w1", "unmount w1", "mount w2"]);
      expect(elB.contains(itemEl)).toBe(true);
      expect(text()).toBe("w2:1");
      expect((B.save(false) as GridStackWidget[])[0].props).toEqual({ s: "w2" });
    });

    it("unmounting the grid it was dragged to removes its content", async () => {
      await dropAtoB();
      await act(async () => { renderGrids(true, false); });
      await act(flush);
      expect(log).toEqual(["mount w1", "unmount w1"]);
      expect(text()).toBeUndefined();
    });
  });

  it("#3459 keeps item content mounted when change fires while node.el is the drag placeholder", async () => {
    let mounts = 0;
    function Probe() {
      useState(() => { mounts++; return 0; });
      return <span data-testid="probe">hi</span>;
    }

    await act(async () => {
      root.render(
        <GridStack
          options={{
            column: 12, cellHeight: 50, margin: 0,
            children: [{ id: "p1", x: 0, y: 0, w: 2, h: 2, component: "P" }],
          }}
          components={{ P: () => <Probe /> }}
        />
      );
    });
    await act(flush);
    expect(document.querySelector('[data-testid="probe"]')).not.toBeNull();

    const g = (container.querySelector(".grid-stack") as GridHTMLElement).gridstack as GridStackInstance;
    const node = g.engine.nodes[0];
    const realEl = node.el!;

    // what _onStartMoving leaves behind: node.el is the placeholder (no .grid-stack-item-content)
    node.el = g.placeholder;
    const t = g as unknown as { _triggerChangeEvent(): unknown };
    await act(async () => {
      node.h = 3;
      node._dirty = true;
      t._triggerChangeEvent();
    });
    await act(flush);

    expect(document.querySelector('[data-testid="probe"]')).not.toBeNull();
    expect(mounts).toBe(1);

    node.el = realEl;
  });

  describe("#3474 options changes after init", () => {
    // app re-renders with an unrelated option change, and children still holding the initial layout
    const children = [{ id: "a", x: 0, y: 0, w: 2, h: 1 }, { id: "b", x: 2, y: 0, w: 2, h: 1 }];
    const render = (cls: string) => root.render(
      <GridStack options={{ column: 12, cellHeight: 50, margin: 0, class: cls, children: children.map(w => ({ ...w })) }} />
    );
    const getGrid = () => (container.querySelector(".grid-stack") as GridHTMLElement).gridstack as GridStackInstance;

    it("only sends the changed keys to updateOptions(), never children again", async () => {
      await act(async () => { render("v1"); });
      await act(flush);
      const g = getGrid();
      const a = g.engine.nodes.find(n => n.id === "a")!;
      g.update(a.el!, { x: 6 }); // user moved it - GS owns the layout now
      const spy = vi.spyOn(g, "updateOptions");

      await act(async () => { render("v1"); }); // same content, new object
      await act(flush);
      expect(spy).not.toHaveBeenCalled();

      await act(async () => { render("v2"); });
      await act(flush);
      expect(spy).toHaveBeenCalledTimes(1);
      expect(spy).toHaveBeenCalledWith({ class: "v2" });
      expect(g.el.classList.contains("v2")).toBe(true);
      expect(a.x).toBe(6); // not reverted to the initial children
      spy.mockRestore();
    });

    it("doesn't restore the size of an item being resized", async () => {
      await act(async () => { render("v1"); });
      await act(flush);
      const g = getGrid();
      const a = g.engine.nodes.find(n => n.id === "a")!;
      g.engine.cleanNodes().beginUpdate(a); // resizestart
      a._resizing = true;
      g.update(a.el!, { w: 4 });            // resize
      expect(a.w).toBe(4);

      await act(async () => { render("v2"); }); // unrelated re-render mid gesture
      await act(flush);
      expect(g.el.classList.contains("v2")).toBe(true);
      expect(a.w).toBe(4);

      delete a._resizing;
      g.engine.endUpdate();
    });

    // the app still passes its old children after a widget was dragged to another grid / sub-grid:
    // GS reparented the element, it must not be re-created (or removed) by an unrelated options change
    let mounts = 0;
    function M() {
      useEffect(() => { mounts++; }, []);
      return <span data-testid="m">m</span>;
    }
    const mounted = () => document.querySelectorAll('[data-testid="m"]').length;

    it("keeps a widget dragged to another grid (content not re-created)", async () => {
      mounts = 0;
      const opts = (cls: string) => ({ column: 12, cellHeight: 50, margin: 0, acceptWidgets: true, class: cls });
      const renderTwo = (cls: string) => root.render(<>
        <GridStack options={{ ...opts(cls), children: [{ id: "x", x: 0, y: 0, w: 2, h: 1, component: "M" }] }} components={{ M }} />
        <GridStack options={{ ...opts(cls), children: [] }} components={{ M }} />
      </>);
      await act(async () => { renderTwo("v1"); });
      await act(flush);
      const [elA, elB] = Array.from(container.querySelectorAll(".grid-stack")) as GridHTMLElement[];
      const itemEl = elA.querySelector(".grid-stack-item") as GridItemHTMLElement;
      await act(async () => { simulateCrossGridDrop(elA.gridstack!, elB.gridstack!, itemEl); });
      await act(flush);
      expect(mounts).toBe(1); // the drop reparents, doesn't re-create

      await act(async () => { renderTwo("v2"); });
      await act(flush);
      expect(elB.contains(itemEl)).toBe(true);
      expect(elA.gridstack!.engine.nodes.length).toBe(0);
      expect(elB.gridstack!.engine.nodes.length).toBe(1);
      expect(mounted()).toBe(1);
      expect(mounts).toBe(1);
    });

    it("keeps a widget dragged into a sub-grid (content not re-created)", async () => {
      mounts = 0;
      const renderNested = (cls: string) => root.render(
        <GridStack options={{ column: 12, cellHeight: 50, margin: 0, class: cls, children: [
          { id: "x", x: 0, y: 0, w: 2, h: 1, component: "M" },
          { id: "sub", x: 2, y: 0, w: 6, h: 4, subGridOpts: { column: 6, cellHeight: 50, margin: 0, acceptWidgets: true, children: [] } },
        ] }} components={{ M }} />
      );
      await act(async () => { renderNested("v1"); });
      await act(flush);
      const g = getGrid();
      const sub = g.engine.nodes.find(n => n.id === "sub")!.subGrid!;
      const itemEl = g.engine.nodes.find(n => n.id === "x")!.el as GridItemHTMLElement;
      await act(async () => { simulateCrossGridDrop(g, sub, itemEl); });
      await act(flush);
      expect(mounts).toBe(1);

      await act(async () => { renderNested("v2"); });
      await act(flush);
      expect(sub.el.contains(itemEl)).toBe(true);
      expect(g.engine.nodes.map(n => n.id)).toEqual(["sub"]);
      expect(sub.engine.nodes.map(n => n.id)).toEqual(["x"]);
      expect(mounted()).toBe(1);
      expect(mounts).toBe(1);
    });
  });

  it("#2960 useGridStack().removeWidget takes an element, matching core's signature", async () => {
    let api: ReturnType<typeof useGridStack> | undefined;
    function Probe() {
      api = useGridStack();
      return null;
    }

    await act(async () => {
      root.render(
        <GridStack
          options={{
            column: 12, cellHeight: 50, margin: 0,
            children: [{ id: "r1", x: 0, y: 0, w: 2, h: 2, component: "T" }],
          }}
          components={{ T: () => <span data-testid="keep">x</span> }}
        >
          <Probe />
        </GridStack>
      );
    });
    await act(flush);

    const gridEl = container.querySelector(".grid-stack") as GridHTMLElement;
    const g = gridEl?.gridstack as GridStackInstance;
    expect(g.engine.nodes.length).toBe(1);

    const el = g.engine.nodes[0].el as GridItemHTMLElement;
    await act(async () => {
      api!.removeWidget(el, true, true);
    });
    await act(flush);

    expect(g.engine.nodes.length).toBe(0);
    expect(document.querySelector('[data-testid="keep"]')).toBeNull();
  });
});
