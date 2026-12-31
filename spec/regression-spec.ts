import { GridItemHTMLElement, GridStack, GridStackWidget } from '../src/gridstack';
import type { ColumnOptions, GridStackNode, GridStackMode, GridStackOptions } from '../src/types';
import { Utils } from '../src/utils';
import { DDElement } from '../src/dd-element';
import { DDDraggable } from '../src/dd-draggable';
import { DDManager } from '../src/dd-manager';
import { DDTouch, touchstart, cancelPendingTouchDrag } from '../src/dd-touch';

describe('regression >', () => {
  'use strict';

  let grid: GridStack;
  let findEl = function(id: string): GridItemHTMLElement {
    return grid.engine.nodes.find(n => n.id === id)!.el!;
  };
  let findSubEl = function(id: string, index = 0): GridItemHTMLElement {
    return grid.engine.nodes[index].subGrid?.engine.nodes.find(n => n.id === id)!.el!;
  };


  // empty grid
  let gridstackEmptyHTML =
  '<div style="width: 800px; height: 600px" id="gs-cont">' +
  '  <div class="grid-stack"></div>' +
  '</div>';

  describe('2492 load() twice >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackEmptyHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('', () => {
      let items: GridStackWidget[] = [
        {x: 0, y: 0, w:2, content: '0 wide'},
        {x: 1, y: 0, content: '1 over'},
        {x: 2, y: 1, content: '2 float'},
      ];
      let count = 0;
      items.forEach(n => n.id = String(count++));
      grid = GridStack.init({cellHeight: 70, margin: 5}).load(items);

      let el0 = findEl('0');
      let el1 = findEl('1');
      let el2 = findEl('2');

      expect(el0.getAttribute('gs-x')).toBe('0');
      expect(el0.getAttribute('gs-y')).toBe('0');
      expect(el0.children[0].innerHTML).toBe(items[0].content!);
      expect(parseInt(el1.getAttribute('gs-x'))).toBe(1);
      expect(parseInt(el1.getAttribute('gs-y'))).toBe(1);
      expect(parseInt(el2.getAttribute('gs-x'))).toBe(2);
      expect(el2.getAttribute('gs-y')).toBe('0');

      // loading with changed content should be same positions
      items.forEach(n => n.content += '*')
      grid.load(items);
      expect(el0.getAttribute('gs-x')).toBe('0');
      expect(el0.getAttribute('gs-y')).toBe('0');
      expect(el0.children[0].innerHTML).toBe(items[0].content!);
      expect(parseInt(el1.getAttribute('gs-x'))).toBe(1);
      expect(parseInt(el1.getAttribute('gs-y'))).toBe(1);
      expect(parseInt(el2.getAttribute('gs-x'))).toBe(2);
      expect(el2.getAttribute('gs-y')).toBe('0');
    });
  });

  describe('2865 nested grid resize >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackEmptyHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('', () => {
      let children: GridStackWidget[] = [{},{},{}];
      let items: GridStackWidget[] = [
        {x: 0, y: 0, w:3, h:5, sizeToContent: true, subGridOpts: {children, column: 'auto'}}
      ];
      let count = 0;
      [...items, ...children].forEach(n => n.id = String(count++));
      grid = GridStack.init({cellHeight: 70, margin: 5, children: items});

      let nested = findEl('0');
      let el1 = findSubEl('1');
      let el2 = findSubEl('2');
      let el3 = findSubEl('3');
      expect(nested.getAttribute('gs-x')).toBe('0');
      expect(nested.getAttribute('gs-y')).toBe('0');
      expect(parseInt(nested.getAttribute('gs-w'))).toBe(3);
      // TODO: sizeToContent doesn't seem to be called in headless mode ??? works in browser.
      // expect(nested.getAttribute('gs-h')).toBe(null); // sizeToContent 5 -> 1 which is null
      expect(el1.getAttribute('gs-x')).toBe('0');
      expect(el1.getAttribute('gs-y')).toBe('0');
      expect(parseInt(el2.getAttribute('gs-x'))).toBe(1);
      expect(el2.getAttribute('gs-y')).toBe('0');
      expect(parseInt(el3.getAttribute('gs-x'))).toBe(2);
      expect(el3.getAttribute('gs-y')).toBe('0');

      // now resize the nested grid to 2 -> should reflow el3
      grid.update(nested, {w:2});
      expect(nested.getAttribute('gs-x')).toBe('0');
      expect(nested.getAttribute('gs-y')).toBe('0');
      expect(parseInt(nested.getAttribute('gs-w'))).toBe(2);
      // TODO: sizeToContent doesn't seem to be called in headless mode ??? works in browser.
      // expect(parseInt(nested.getAttribute('gs-h'))).toBe(2);
      expect(el1.getAttribute('gs-x')).toBe('0');
      expect(el1.getAttribute('gs-y')).toBe('0');
      expect(parseInt(el2.getAttribute('gs-x'))).toBe(1);
      expect(el2.getAttribute('gs-y')).toBe('0');
      // 3rd item pushed to next row
      expect(el3.getAttribute('gs-x')).toBe('0');
      expect(parseInt(el3.getAttribute('gs-y'))).toBe(1);
    });
  });

  describe('3175 hovering to nest must not lose the underlying widget >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackEmptyHTML);
    });
    afterEach(() => {
      delete GridStack.addRemoveCB;
      document.body.removeChild(document.getElementById('gs-cont'));
    });

    // NOTE: the report is a video on the nested_advanced demo with no code reference, and the
    // dynamic-nesting trigger needs real 80%-coverage drag geometry, so this could NOT be
    // reproduced at the API level. These lock in the create -> revert round trip either way.
    const makeGrid = () => GridStack.init({column: 12, cellHeight: 50, subGridDynamic: true,
      children: [{id: 'under', x: 0, y: 0, w: 4, h: 2, content: 'IMPORTANT'}]});

    it('keeps the hovered widget when a sub-grid is created over it', () => {
      grid = makeGrid();
      const under = grid.engine.nodes.find(n => n.id === 'under')!;
      grid.makeSubGrid(under.el!, undefined, {id: 'dropped', w: 2, h: 2, content: 'new'} as GridStackNode);

      const sg = under.subGrid!;
      expect(sg).toBeTruthy();
      expect(sg.engine.nodes.length).toBeGreaterThan(0);
      expect(sg.el.textContent).toContain('IMPORTANT'); // the underlying widget is still there
    });

    it('keeps it through the addRemoveCB path too (framework wrappers)', () => {
      GridStack.addRemoveCB = (parent, w, add, isGrid) => {
        if (!add) return undefined;
        if (isGrid) {
          const e = Utils.createDiv(['grid-stack']);
          parent.appendChild(e);
          return e;
        }
        const e = Utils.createDiv(['grid-stack-item']);
        const c = Utils.createDiv(['grid-stack-item-content'], e);
        if (w.content) c.textContent = w.content;
        return e;
      };
      grid = makeGrid();
      const under = grid.engine.nodes.find(n => n.id === 'under')!;
      grid.makeSubGrid(under.el!, undefined, {id: 'dropped', w: 2, h: 2, content: 'new'} as GridStackNode);
      expect(under.subGrid!.el.textContent).toContain('IMPORTANT');
    });

    it('gives the widget back when the temporary sub-grid is reverted', () => {
      grid = makeGrid();
      const under = grid.engine.nodes.find(n => n.id === 'under')!;
      grid.makeSubGrid(under.el!, undefined, {id: 'dropped', w: 2, h: 2, content: 'new'} as GridStackNode);
      const sg = under.subGrid!;

      sg.removeAsSubGrid(); // what leaving the hover does for a temp sub-grid

      expect(grid.engine.nodes.length).toBeGreaterThan(0);
      expect(grid.el.textContent).toContain('IMPORTANT'); // not swallowed by the revert
    });
  });

  describe('2625 narrowed sub-grid must still lay out properly >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin',
        '<div style="width: 1200px; height: 600px" id="gs-cont"><div class="grid-stack"></div></div>');
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });

    // NOTE: re-checked on 2026-09-14 and this no longer reproduces (reported against v10.0.1);
    // locking the behavior in rather than fixing it.
    it('items reflow instead of stacking on top of each other', () => {
      grid = GridStack.init({column: 12, cellHeight: 50, children: [
        {id: 'sub', x: 0, y: 0, w: 4, h: 4, subGridOpts: {column: 'auto', children: [
          {id: '6', x: 0, y: 0, w: 1, h: 1},
          {id: '7', x: 1, y: 0, w: 1, h: 1},
        ]}},
      ]});
      const sub = grid.engine.nodes.find(n => n.id === 'sub')!;
      const sg = sub.subGrid!;
      expect(sg.getColumn()).toBe(4);

      grid.update(sub.el!, {w: 1}); // resize the sub-grid item down to its narrowest

      expect(sg.getColumn()).toBe(1);
      const n6 = sg.engine.nodes.find(n => n.id === '6')!;
      const n7 = sg.engine.nodes.find(n => n.id === '7')!;
      const overlap = n6.x! < n7.x! + n7.w! && n7.x! < n6.x! + n6.w! &&
                      n6.y! < n7.y! + n7.h! && n7.y! < n6.y! + n6.h!;
      expect(overlap).toBe(false);
      expect([n6.y, n7.y].sort()).toEqual([0, 1]); // stacked vertically, not on top of each other

      // and the DOM agrees, so they actually render apart
      expect(n7.el!.getAttribute('gs-y')).toBe('1');
      expect(sg.el.getAttribute('gs-current-row')).toBe('2');
      expect(sg.el.style.minHeight).toBe('100px'); // grew to fit both rows
    });
  });

  describe('3000 float: pushed items restore when dragging back >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackEmptyHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });

    // NOTE: this no longer reproduced when re-checked on 2026-09-14 (the mode:'float' rework in
    // 61e358bf landed after the report), so this locks the reported behavior in rather than fixing it.
    it('two h=2 items, pushed 3 rows down, both come back', () => {
      grid = GridStack.init({mode: 'float', cellHeight: 50, children: [
        {id: 'A', x: 0, y: 0, w: 2, h: 2},
        {id: 'B', x: 0, y: 2, w: 2, h: 2},
      ]});
      const A = grid.engine.nodes.find(n => n.id === 'A')!;
      const B = grid.engine.nodes.find(n => n.id === 'B')!;

      grid.engine.cleanNodes().beginUpdate(A); // dragstart snapshots _orig for everyone
      expect(B._orig!.y).toBe(2);

      [1, 2, 3].forEach(y => grid.engine.moveNode(A, {x: 0, y, w: 2, h: 2}));
      expect(A.y).toBe(3);
      expect(B.y).toBe(5); // pushed the reported 3 rows

      [2, 1, 0].forEach(y => grid.engine.moveNode(A, {x: 0, y, w: 2, h: 2}));
      expect(A.y).toBe(0);
      expect(B.y).toBe(2); // ...and restored, rather than stranded at 5
      grid.engine.endUpdate();
    });

    it('a third item blocking the way only holds items back as far as it must', () => {
      grid = GridStack.init({mode: 'float', cellHeight: 50, children: [
        {id: 'A', x: 0, y: 0, w: 2, h: 2},
        {id: 'B', x: 0, y: 2, w: 2, h: 2},
        {id: 'C', x: 4, y: 0, w: 2, h: 2},
      ]});
      const [A, B, C] = ['A', 'B', 'C'].map(id => grid.engine.nodes.find(n => n.id === id)!);
      grid.engine.cleanNodes().beginUpdate(A);

      [1, 2, 3].forEach(y => grid.engine.moveNode(A, {x: 0, y, w: 2, h: 2}));
      expect(B.y).toBe(5);
      [2, 1, 0].forEach(y => grid.engine.moveNode(A, {x: 0, y, w: 2, h: 2}));
      expect(B.y).toBe(2);
      expect(C.y).toBe(0); // untouched in its own column
      grid.engine.endUpdate();
    });
  });

  describe('3012 update() from inside a drag/resize handler >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackEmptyHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });

    it('keeps node._orig alive so the stop event does not crash', () => {
      grid = GridStack.init({cellHeight: 50, children: [{id: 'A', x: 0, y: 0, w: 3, h: 3}]});
      const A = grid.engine.nodes.find(n => n.id === 'A')!;

      grid.engine.cleanNodes().beginUpdate(A); // resizestart
      expect(A._updating).toBe(true);
      expect(A._orig).toEqual({x: 0, y: 0, w: 3, h: 3});

      // the aspect-ratio handler: update() from inside the 'resize' event
      grid.update(A.el!, {h: 4});
      expect(A.h).toBe(4);
      // used to be deleted here, then onEndMoving did `node._orig!.w` -> TypeError
      expect(A._orig).toEqual({x: 0, y: 0, w: 3, h: 3});
      expect(() => A.w !== A._orig!.w).not.toThrow();

      grid.engine.endUpdate();
    });

    it('still clears _orig for a plain update() outside a gesture (#2669)', () => {
      grid = GridStack.init({cellHeight: 50, children: [{id: 'A', x: 0, y: 0, w: 3, h: 3}]});
      const A = grid.engine.nodes.find(n => n.id === 'A')!;
      grid.engine.saveInitial();
      expect(A._orig).toBeDefined();
      grid.update(A.el!, {h: 4});
      expect(A._updating).toBeFalsy();
      expect(A._orig).toBeUndefined();
    });
  });

  describe('3179 shrink-to-fit during a drag >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackEmptyHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });

    // NOTE: the 'shrinkToFit' feature itself isn't built here - you called that a lot of work in
    // the thread. What IS fixed is the blocker that stopped the reporter doing it themselves:
    // update() during a drag used to wipe node._orig and then throw "missing _orig.w" (see #3012).
    it('lets an app shrink on dragstart and grow back on dragstop', () => {
      grid = GridStack.init({column: 6, cellHeight: 50, mode: 'float', children: [
        {id: 'big', x: 0, y: 0, w: 4, h: 2},
        {id: 'a', x: 4, y: 0, w: 2, h: 1},
        {id: 'b', x: 4, y: 1, w: 1, h: 1}, // leaves a 1x1 gap at (5,1)
      ]});
      const big = grid.engine.nodes.find(n => n.id === 'big')!;
      const orig = {w: big.w!, h: big.h!};

      grid.engine.cleanNodes().beginUpdate(big);   // dragstart
      grid.update(big.el!, {w: 1, h: 1});          // shrink so it can enter the small gap
      expect(big._orig).toBeDefined();             // ...and the drag baseline survives it

      grid.update(big.el!, {x: 5, y: 1});          // drag into the gap
      expect(() => big.w !== big._orig!.w).not.toThrow(); // what onEndMoving does at dragstop

      grid.update(big.el!, orig);                  // grow back
      grid.engine.endUpdate();
      expect(big.w).toBe(orig.w);
      expect(big.h).toBe(orig.h);
    });

    it('leaves no overlap behind after the round trip', () => {
      grid = GridStack.init({column: 6, cellHeight: 50, mode: 'float', children: [
        {id: 'big', x: 0, y: 0, w: 4, h: 2},
        {id: 'a', x: 4, y: 0, w: 2, h: 1},
      ]});
      const big = grid.engine.nodes.find(n => n.id === 'big')!;
      grid.engine.cleanNodes().beginUpdate(big);
      grid.update(big.el!, {w: 1, h: 1});
      grid.update(big.el!, {x: 5, y: 0});
      grid.update(big.el!, {w: 4, h: 2});
      grid.engine.endUpdate();

      const ns = grid.engine.nodes;
      for (let i = 0; i < ns.length; i++) {
        for (let j = i + 1; j < ns.length; j++) {
          const a = ns[i], b = ns[j];
          const over = a.x! < b.x! + b.w! && b.x! < a.x! + a.w! && a.y! < b.y! + b.h! && b.y! < a.y! + a.h!;
          expect(over).toBe(false);
        }
      }
    });
  });
  describe("2866 mode:'list' inserts between and reflows right >", () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackEmptyHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });

    /** row-major reading order, which is the order 'list' mode maintains */
    const order = () => grid.engine.nodes.slice()
      .sort((a, b) => (a.y! * 4 + a.x!) - (b.y! * 4 + b.x!))
      .map(n => n.id).join('');

    // NOTE: this is the 'mobile icon rearrange' behavior the issue asked for, and mode:'list'
    // (shipped with the top/float/list/compact rework) already provides it - so this locks it in.
    it('dropping on an item takes its place and shifts the rest right', () => {
      grid = GridStack.init({column: 4, cellHeight: 50, mode: 'list', children: [
        {id: 'A', x: 0, y: 0, w: 1, h: 1}, {id: 'B', x: 1, y: 0, w: 1, h: 1},
        {id: 'C', x: 2, y: 0, w: 1, h: 1}, {id: 'D', x: 3, y: 0, w: 1, h: 1},
        {id: 'E', x: 0, y: 1, w: 1, h: 1},
      ]});
      expect(order()).toBe('ABCDE');

      const E = grid.engine.nodes.find(n => n.id === 'E')!;
      grid.update(E.el!, {x: 1, y: 0}); // drop E onto B's slot

      expect(order()).toBe('AEBCD');    // E takes the slot, B/C/D shift right and wrap
      const D = grid.engine.nodes.find(n => n.id === 'D')!;
      expect(D.y).toBe(1);              // reflowed onto the next row rather than being pushed down
    });

    it('keeps the run gapless as items move', () => {
      grid = GridStack.init({column: 3, cellHeight: 50, mode: 'list', children: [
        {id: 'A', x: 0, y: 0, w: 1, h: 1}, {id: 'B', x: 1, y: 0, w: 1, h: 1},
        {id: 'C', x: 2, y: 0, w: 1, h: 1}, {id: 'D', x: 0, y: 1, w: 1, h: 1},
      ]});
      const D = grid.engine.nodes.find(n => n.id === 'D')!;
      grid.update(D.el!, {x: 0, y: 0}); // all the way to the front
      expect(order()).toBe('DABC');
      // every slot from 0..3 is used exactly once - no holes left behind
      const slots = grid.engine.nodes.map(n => n.y! * 3 + n.x!).sort((a, b) => a - b);
      expect(slots).toEqual([0, 1, 2, 3]);
    });
  });

  describe("2583 cellHeight:'fill' - rows divide the container height >", () => {
    /** a fixed 800x600 container, like the reporter's */
    const container = (h = 600) =>
      `<div style="width: 800px; height: ${h}px" id="gs-cont"><div class="grid-stack" style="height: 100%;"></div></div>`;

    afterEach(() => {
      document.getElementById('gs-cont')?.remove();
    });

    const setHeight = (h: number) => {
      const gs = document.querySelector('.grid-stack') as HTMLElement;
      if (gs) Object.defineProperty(gs, 'clientHeight', {value: h, configurable: true});
    };

    it('divides the container height by the row count', () => {
      document.body.insertAdjacentHTML('afterbegin', container());
      setHeight(600);
      grid = GridStack.init({column: 3, row: 2, cellHeight: 'fill', margin: 0});
      // 2 rows in 600px => 300 each, the same way 3 columns split 800px of width
      expect(grid.getCellHeight(true)).toBe(300);
    });

    it('follows the row count, so fewer items still fill the height', () => {
      document.body.insertAdjacentHTML('afterbegin', container());
      setHeight(600);
      grid = GridStack.init({column: 3, row: 3, cellHeight: 'fill', margin: 0,
        children: [{x: 0, y: 0, w: 1, h: 1}, {x: 1, y: 0, w: 1, h: 1}]});
      expect(grid.getCellHeight(true)).toBe(200); // 600 / 3 rows
    });

    it('includes margins so rows still fit perfectly', () => {
      document.body.insertAdjacentHTML('afterbegin', container());
      setHeight(600);
      grid = GridStack.init({column: 3, row: 2, cellHeight: 'fill', margin: 10});
      expect(grid.getCellHeight(true)).toBe(300);
    });

    it('re-fills when the container resizes', () => {
      document.body.insertAdjacentHTML('afterbegin', container());
      setHeight(600);
      grid = GridStack.init({column: 3, row: 2, cellHeight: 'fill', margin: 0});
      expect(grid.getCellHeight(true)).toBe(300);

      setHeight(400);
      grid.cellHeight();               // what the ResizeObserver path calls
      expect(grid.getCellHeight(true)).toBe(200);
    });

    it("leaves 'auto' and explicit values alone", () => {
      document.body.insertAdjacentHTML('afterbegin', container());
      setHeight(600);
      grid = GridStack.init({column: 3, row: 2, cellHeight: 50, margin: 0});
      expect(grid.getCellHeight(true)).toBe(50);
      grid.cellHeight('fill');
      expect(grid.getCellHeight(true)).toBe(300);
      grid.cellHeight(70);
      expect(grid.getCellHeight(true)).toBe(70); // switched back off
    });

    it('is saved with the grid options, so a reloaded grid still fills', () => {
      document.body.insertAdjacentHTML('afterbegin', container());
      setHeight(600);
      grid = GridStack.init({column: 3, row: 2, cellHeight: 'fill', margin: 0});
      const saved = grid.save(true, true) as GridStackOptions;
      expect(saved.cellHeight).toBe('fill');

      document.getElementById('gs-cont')!.remove();
      document.body.insertAdjacentHTML('afterbegin', container());
      setHeight(400);
      grid = GridStack.init(saved);
      expect(grid.getCellHeight(true)).toBe(200);

      grid.cellHeight(70);
      expect((grid.save(true, true) as GridStackOptions).cellHeight).toBe(70);
    });
  });

  describe('2627 dragstart/dragstop for sidebar items >', () => {
    let side: HTMLElement;
    afterEach(() => {
      delete DDManager.mouseHandled;
      delete DDManager.dragElement;
      document.getElementById('gs-cont')?.remove();
    });

    const setupSidebar = (opts: Record<string, unknown> = {}) => {
      document.body.insertAdjacentHTML('afterbegin',
        '<div id="gs-cont"><div class="sidebar-item grid-stack-item">drag me</div>' +
        '<div class="grid-stack"></div></div>');
      side = document.querySelector('.sidebar-item') as HTMLElement;
      grid = GridStack.init({acceptWidgets: true, cellHeight: 50});
      GridStack.setupDragIn('.sidebar-item', opts, [{w: 2, h: 2}]);
      return side;
    };

    const dragIt = () => {
      const dd = (side as GridItemHTMLElement).ddElement!.ddDraggable!;
      const down = new MouseEvent('mousedown', {button: 0, bubbles: true, clientX: 0, clientY: 0});
      Object.defineProperty(down, 'target', {value: side});
      Object.defineProperty(down, 'currentTarget', {value: side});
      dd['_mouseDown'](down);
      dd['_mouseMove'](new MouseEvent('mousemove', {clientX: 40, clientY: 40}));
      dd['_mouseUp'](new MouseEvent('mouseup'));
    };

    it('fires DOM dragstart / drag / dragstop on the sidebar element', () => {
      setupSidebar();
      const seen: string[] = [];
      ['dragstart', 'drag', 'dragstop'].forEach(t => side.addEventListener(t, () => seen.push(t)));

      dragIt();

      // v10 dropped native HTML5 DnD and sidebar items had no grid to route through, so
      // addEventListener('dragstart') never fired at all
      expect(seen).toContain('dragstart');
      expect(seen).toContain('dragstop');
      expect(seen.indexOf('dragstart')).toBeLessThan(seen.indexOf('dragstop'));
    });

    it('still calls callbacks the caller passed to setupDragIn', () => {
      const start = vi.fn(), stop = vi.fn();
      setupSidebar({start, stop});
      dragIt();
      expect(start).toHaveBeenCalled();
      expect(stop).toHaveBeenCalled();
    });

    it('hands the drag ui data along on the event detail', () => {
      setupSidebar();
      let detail: {el?: HTMLElement, ui?: unknown} | undefined;
      side.addEventListener('dragstart', (e) => { detail = (e as CustomEvent).detail; });
      dragIt();
      expect(detail?.el).toBe(side);
      expect(detail?.ui).toBeDefined();
    });
  });

  describe('3148 drag handle inside a shadow root >', () => {
    let host: GridItemHTMLElement;
    afterEach(() => {
      delete DDManager.mouseHandled;
      host?.remove();
    });

    /** a card whose drag handle lives inside a web component's shadow root */
    const build = () => {
      document.body.insertAdjacentHTML('afterbegin',
        '<div class="grid-stack-item"><div class="grid-stack-item-content">' +
        '<div class="card"></div></div></div>');
      host = document.querySelector('.grid-stack-item') as GridItemHTMLElement;
      const card = host.querySelector('.card') as HTMLElement;
      const shadow = card.attachShadow({mode: 'open'});
      shadow.innerHTML = '<button class="drag-handle">::</button><div class="body">scroll me</div>';
      const dd = DDElement.init(host).setupDraggable({handle: '.drag-handle'}).ddDraggable!;
      return { dd, shadow };
    };

    it('finds it, instead of falling back to the whole card', () => {
      const { dd, shadow } = build();
      const handle = shadow.querySelector('.drag-handle') as HTMLElement;
      // querySelectorAll() stops at the shadow boundary, so this used to come back empty and
      // dragEls fell back to [the whole item] - the entire card stayed draggable
      expect(dd['dragEls']).toEqual([handle]);
      expect(dd['dragEls']).not.toContain(host);
    });

    it('only the handle starts a drag, so the rest can still scroll', () => {
      const { dd, shadow } = build();
      const started = (target: HTMLElement): boolean => {
        target.dispatchEvent(new MouseEvent('mousedown', {button: 0, bubbles: true, composed: true}));
        const ok = !!dd['mouseDownEvent'];
        dd['_mouseUp'](new MouseEvent('mouseup'));
        delete DDManager.mouseHandled;
        return ok;
      };
      expect(started(shadow.querySelector('.drag-handle') as HTMLElement)).toBe(true);
      expect(started(shadow.querySelector('.body') as HTMLElement)).toBe(false);
    });

    it("does not steal a nested item's handle", () => {
      document.body.insertAdjacentHTML('afterbegin',
        '<div class="grid-stack-item outer"><div class="grid-stack-item-content">' +
        '<div class="grid-stack"><div class="grid-stack-item inner">' +
        '<div class="grid-stack-item-content"><div class="card"></div></div>' +
        '</div></div></div></div>');
      host = document.querySelector('.outer') as GridItemHTMLElement;
      const card = host.querySelector('.card') as HTMLElement;
      const shadow = card.attachShadow({mode: 'open'});
      shadow.innerHTML = '<button class="drag-handle">::</button>';
      const dd = DDElement.init(host).setupDraggable({handle: '.drag-handle'}).ddDraggable!;
      // that handle belongs to .inner (through the shadow host), not to us
      expect(dd['dragEls']).toEqual([host]); // fell back to ourself, correctly
    });
  });

  describe('3188 touch blocked after removing a widget >', () => {
    let el: GridItemHTMLElement;
    afterEach(() => {
      DDTouch.touchHandled = false;
      delete DDManager.mouseHandled;
      delete DDManager.dragElement;
      el?.remove();
    });

    const makeDraggable = (): DDDraggable => {
      document.body.insertAdjacentHTML('afterbegin',
        '<div class="grid-stack-item"><div class="grid-stack-item-content">x</div></div>');
      el = document.querySelector('.grid-stack-item') as GridItemHTMLElement;
      return DDElement.init(el).setupDraggable({handle: '.grid-stack-item-content'}).ddDraggable!;
    };

    it('destroying a widget mid-touch releases the global touch latch', () => {
      const dd = makeDraggable();
      const handle = el.querySelector('.grid-stack-item-content') as HTMLElement;

      // what the delayed touchstart does once the 300ms long-press elapses
      DDTouch.touchHandled = true;
      const down = new MouseEvent('mousedown', {button: 0, bubbles: true});
      Object.defineProperty(down, 'target', {value: handle});
      Object.defineProperty(down, 'currentTarget', {value: handle});
      dd['_mouseDown'](down);
      expect(dd['mouseDownEvent']).toBeTruthy();

      // now the widget gets removed out from under the touch - no touchend will ever arrive
      dd.destroy();

      expect(DDTouch.touchHandled).toBe(false);
      expect(DDManager.mouseHandled).toBeFalsy();
    });

    it('a later touchstart is no longer swallowed', () => {
      const dd = makeDraggable();
      const handle = el.querySelector('.grid-stack-item-content') as HTMLElement;
      DDTouch.touchHandled = true;
      const down = new MouseEvent('mousedown', {button: 0, bubbles: true});
      Object.defineProperty(down, 'target', {value: handle});
      Object.defineProperty(down, 'currentTarget', {value: handle});
      dd['_mouseDown'](down);
      dd.destroy();

      // touchstart() bails out at the top on a set latch, so nothing could ever drag again
      const next = makeDraggable();
      const nextHandle = el.querySelector('.grid-stack-item-content') as HTMLElement;
      const touch = {clientX: 5, clientY: 5} as Touch;
      const ev = {
        type: 'touchstart', currentTarget: nextHandle, touches: [touch], changedTouches: [touch],
        cancelable: true, preventDefault: () => undefined,
      } as unknown as TouchEvent;
      touchstart(ev);
      expect(DDTouch.touchDelayTimer).toBeTruthy(); // it armed, instead of early-returning
      cancelPendingTouchDrag();
      next.destroy();
    });
  });

  describe('2953 maxRow overlap from API >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackEmptyHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('update() that cannot fit under maxRow is refused, not overlapped', () => {
      grid = GridStack.init({maxRow: 4, cellHeight: 50, children: [
        {id: 'A', x: 0, y: 0, w: 12, h: 2},
        {id: 'B', x: 0, y: 2, w: 12, h: 2},
      ]});
      const A = grid.engine.nodes.find(n => n.id === 'A')!;
      const B = grid.engine.nodes.find(n => n.id === 'B')!;

      // grid is full (maxRow=4): growing A to 3 would need B at y=3..5, past maxRow.
      // interactive resize refuses this, so the API must too rather than overlap B.
      grid.update(A.el!, {h: 3});
      expect(A.h).toBe(2);
      expect(B.y).toBe(2);
      expect(grid.engine.getRow()).toBe(4);
      const overlap = A.y! < B.y! + B.h! && B.y! < A.y! + A.h!;
      expect(overlap).toBe(false);
    });
    it('update() that does fit still pushes items down', () => {
      grid = GridStack.init({maxRow: 6, cellHeight: 50, children: [
        {id: 'A', x: 0, y: 0, w: 12, h: 2},
        {id: 'B', x: 0, y: 2, w: 12, h: 2},
      ]});
      const A = grid.engine.nodes.find(n => n.id === 'A')!;
      const B = grid.engine.nodes.find(n => n.id === 'B')!;
      grid.update(A.el!, {h: 3});
      expect(A.h).toBe(3);
      expect(B.y).toBe(3);
    });
  });

  describe('locked item with maxRow >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackEmptyHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    const y = (id: string) => grid.engine.nodes.find(n => n.id === id)!.y;

    // the locked item is never in the way, so the result must not depend on maxRow
    [0, 5].forEach(maxRow => {
      it(`update() grows an item in place next to a locked one, maxRow=${maxRow}`, () => {
        grid = GridStack.init({maxRow, cellHeight: 50, children: [
          {id: 'lock', x: 0, y: 2, w: 2, h: 2, locked: true},
          {id: 'A', x: 3, y: 0, w: 3, h: 2},
          {id: 'B', x: 3, y: 2, w: 3, h: 1},
        ]});
        grid.update(grid.engine.nodes.find(n => n.id === 'A')!.el!, {h: 3});
        expect([y('lock'), y('A'), y('B')]).toEqual([2, 0, 3]);
      });
    });

    [0, 5].forEach(maxRow => {
      it(`update() pushes the item it lands on instead of covering it, maxRow=${maxRow}`, () => {
        grid = GridStack.init({maxRow, cellHeight: 50, children: [
          {id: 'lock', x: 3, y: 1, w: 2, h: 1, locked: true},
          {id: 'B', x: 1, y: 0, w: 2, h: 2},
          {id: 'A', x: 0, y: 2, w: 3, h: 2},
        ]});
        grid.update(grid.engine.nodes.find(n => n.id === 'A')!.el!, {y: 1});
        expect([y('lock'), y('A'), y('B')]).toEqual([1, 0, 2]);
      });
    });

    it('willItFit() agrees with where addWidget() puts the item', () => {
      const children = [
        {id: 'lock', x: 2, y: 3, w: 2, h: 2, locked: true},
        {id: 'A', x: 5, y: 0, w: 1, h: 2},
        {id: 'B', x: 2, y: 0, w: 1, h: 2},
      ];
      const w = {x: 5, y: 1, w: 1, h: 1};
      grid = GridStack.init({column: 6, maxRow: 5, cellHeight: 50, children});
      expect(grid.willItFit({...w})).toBe(true);
      grid.addWidget({...w});
      expect(grid.engine.getRow()).toBe(5);
    });

    it('willItFit() agrees with addWidget() after locking an item at runtime', () => {
      const w = {x: 0, y: 0, w: 1, h: 2};
      grid = GridStack.init({column: 4, maxRow: 3, cellHeight: 50, children: [
        {id: 'n0', x: 1, y: 1, w: 3, h: 2},
        {id: 'n1', x: 0, y: 0, w: 3, h: 1},
      ]});
      grid.update(grid.engine.nodes.find(n => n.id === 'n0')!.el!, {locked: true});
      expect(grid.willItFit({...w})).toBe(true);
      grid.addWidget({...w});
      expect(grid.engine.getRow()).toBe(3);
    });
  });

  describe('2703 icon inside a button drag handle >', () => {
    let el: HTMLElement;
    afterEach(() => {
      el?.remove();
    });

    const mouseDown = (target: HTMLElement): boolean => {
      const dd = (el as GridItemHTMLElement).ddElement?.ddDraggable;
      const e = new MouseEvent('mousedown', {button: 0, bubbles: true});
      Object.defineProperty(e, 'target', {value: target});
      Object.defineProperty(e, 'currentTarget', {value: dd!['dragEls'][0]});
      // returns true when it bailed out (did NOT take the drag)
      const skipped = dd!['_mouseDown'](e) === true && !dd!['mouseDownEvent'];
      dd!['_mouseUp'](new MouseEvent('mouseup'));
      delete DDManager.mouseHandled;
      return !skipped; // true = drag was taken
    };

    it('drags from the icon nested in a <button> handle', () => {
      document.body.insertAdjacentHTML('afterbegin',
        '<div class="grid-stack-item"><div class="grid-stack-item-content">' +
        '<button class="my-handle"><i class="icon"></i></button></div></div>');
      el = document.querySelector('.grid-stack-item');
      DDElement.init(el).setupDraggable({handle: '.my-handle'});

      const button = el.querySelector('.my-handle') as HTMLElement;
      const icon = el.querySelector('.icon') as HTMLElement;
      expect(mouseDown(button)).toBe(true); // already worked
      expect(mouseDown(icon)).toBe(true);   // #2703: used to bail on the <button> blocklist
    });

    it('still lets a <button> nested in a larger handle keep its click', () => {
      document.body.insertAdjacentHTML('afterbegin',
        '<div class="grid-stack-item"><div class="grid-stack-item-content">' +
        '<button class="action">go</button></div></div>');
      el = document.querySelector('.grid-stack-item');
      DDElement.init(el).setupDraggable({handle: '.grid-stack-item-content'});

      const action = el.querySelector('.action') as HTMLElement;
      expect(mouseDown(action)).toBe(false); // must NOT start a drag
    });
  });

  describe('2819 diagonal drag stuck on a tall neighbour it barely grazes >', () => {
    const CH = 50, CW = 50;
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackEmptyHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });

    // reporter's video: dragging mostly sideways, with a small amount of vertical mouse creep,
    // froze completely against a tall neighbour instead of continuing to slide horizontally -
    // even though the row the item started on was completely free the whole way across.
    it('still slides sideways when the vertical component fails 50% coverage', () => {
      grid = GridStack.init({column: 12, cellHeight: CH, mode: 'float', children: [
        {id: 'move', x: 5, y: 0, w: 2, h: 1},
        {id: 'big', x: 0, y: 1, w: 2, h: 6},
      ]});
      const move = grid.engine.nodes.find(n => n.id === 'move')!;
      const big = grid.engine.nodes.find(n => n.id === 'big')!;

      grid.engine.cleanNodes().beginUpdate(move);
      move._moving = true;
      grid.engine.cacheRects(CW, CH, 0, 0, 0, 0);

      // dx=-4 (mostly horizontal), dy=1 (a sliver dipping into 'big' row) - only 1 of 6 rows of
      // overlap (~17%), nowhere near the 50% needed to push 'big' out of the way
      grid.engine.moveNodeCheck(move, {x: 1, y: 1, w: 2, h: 1, cellWidth: CW, cellHeight: CH,
        rect: {x: 1 * CW, y: 1 * CH, w: 2 * CW, h: 1 * CH}});

      expect(big.y).toBe(1); // untouched, correctly - coverage really is too small to push it
      expect(move.y).toBe(0); // stayed on its original free row...
      expect(move.x).toBe(1); // ...but still allowed to slide over sideways, not stuck at x=5
      grid.engine.endUpdate();
    });

    it('does not slide sideways into something actually blocking that row', () => {
      grid = GridStack.init({column: 12, cellHeight: CH, mode: 'float', children: [
        {id: 'move', x: 5, y: 0, w: 2, h: 1},
        {id: 'big', x: 0, y: 1, w: 2, h: 6},
        {id: 'blocker', x: 1, y: 0, w: 2, h: 1},
      ]});
      const move = grid.engine.nodes.find(n => n.id === 'move')!;

      grid.engine.cleanNodes().beginUpdate(move);
      move._moving = true;
      grid.engine.cacheRects(CW, CH, 0, 0, 0, 0);

      grid.engine.moveNodeCheck(move, {x: 1, y: 1, w: 2, h: 1, cellWidth: CW, cellHeight: CH,
        rect: {x: 1 * CW, y: 1 * CH, w: 2 * CW, h: 1 * CH}});

      // the horizontal-only fallback still engaged (not frozen at its starting spot)...
      expect(move.x === 5 && move.y === 0).toBe(false);
      // ...but went through the normal collision/push logic rather than teleporting onto 'blocker'
      const ns = grid.engine.nodes;
      for (let i = 0; i < ns.length; i++) {
        for (let j = i + 1; j < ns.length; j++) {
          const a = ns[i], b = ns[j];
          const overlap = a.x! < b.x! + b.w! && b.x! < a.x! + a.w! && a.y! < b.y! + b.h! && b.y! < a.y! + a.h!;
          expect(overlap).toBe(false);
        }
      }
      grid.engine.endUpdate();
    });
  });

  describe('2208 cellHeight in viewport units drifts items >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackEmptyHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });

    it('converts vw/vh to pixels instead of guessing from the first item', () => {
      grid = GridStack.init({column: 12, cellHeight: '1vw', margin: 0,
        children: [{x: 0, y: 0, w: 1, h: 1}]});
      expect(grid.opts.cellHeightUnit).toBe('vw');
      // 1vw = 1% of the viewport width. We used to fall through to measuring the first item, which
      // is only approximate - and positions are y*cellHeight, so the error grew with the row index
      expect(grid.getCellHeight(true)).toBeCloseTo(window.innerWidth / 100, 6);

      grid.cellHeight('2vh');
      expect(grid.opts.cellHeightUnit).toBe('vh');
      expect(grid.getCellHeight(true)).toBeCloseTo(2 * window.innerHeight / 100, 6);
    });

    it('still handles the units it already knew', () => {
      grid = GridStack.init({column: 12, cellHeight: '10mm', margin: 0});
      expect(grid.getCellHeight(true)).toBeCloseTo(10 * (96 / 2.54) / 10, 6);
      grid.cellHeight('50px');
      expect(grid.getCellHeight(true)).toBe(50);
    });

    it('a row position is an exact multiple of the cell height, however far down', () => {
      grid = GridStack.init({column: 12, cellHeight: '1vw', margin: 0,
        children: [{id: 'top', x: 0, y: 0, w: 1, h: 1}, {id: 'low', x: 0, y: 40, w: 1, h: 1}]});
      const ch = grid.getCellHeight(true);
      // no accumulating drift: row 40 sits at exactly 40 cells down
      expect(40 * ch).toBeCloseTo(40 * window.innerWidth / 100, 6);
      expect(Number.isFinite(ch)).toBe(true);
      expect(ch).toBeGreaterThan(0);
    });
  });

  describe('1959 update() must not overlap a locked item >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackEmptyHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });

    const overlaps = (a: GridStackNode, b: GridStackNode): boolean =>
      a.y! < b.y! + b.h! && b.y! < a.y! + a.h! && a.x! < b.x! + b.w! && b.x! < a.x! + a.w!;

    const setup = (mode: GridStackMode, lockY: number, startY: number) => {
      grid?.destroy(false);
      document.getElementById('gs-cont')!.innerHTML = '<div class="grid-stack"></div>';
      grid = GridStack.init({column: 12, cellHeight: 50, mode, children: [
        {id: 'lock', x: 0, y: lockY, w: 2, h: 2, locked: true, noMove: true, noResize: true},
        {id: 'move', x: 0, y: startY, w: 2, h: 2},
      ]});
      const move = grid.engine.nodes.find(n => n.id === 'move')!;
      const lock = grid.engine.nodes.find(n => n.id === 'lock')!;
      expect(overlaps(move, lock)).toBe(false); // sane starting layout
      return { move, lock };
    };

    it('stays put rather than overlapping, across modes and targets', () => {
      const bad: string[] = [];
      (['top', 'float', 'list', 'compact'] as GridStackMode[]).forEach(mode => {
        [0, 2, 4].forEach(lockY => {
          [6, 7].forEach(startY => {
            [0, 1, 2, 3, 4, 5].forEach(targetY => {
              const { move, lock } = setup(mode, lockY, startY);
              grid.update(move.el!, {y: targetY});
              if (overlaps(move, lock)) {
                bad.push(`${mode} lock@${lockY} ${startY}->${targetY} landed @${move.y}`);
              }
            });
          });
        });
      });
      expect(bad).toEqual([]);
    });

    it('still moves when the locked item is not in the way', () => {
      const { move, lock } = setup('top', 0, 6);
      grid.update(move.el!, {y: 2}); // right below the locked rows 0-1
      expect(move.y).toBe(2);
      expect(overlaps(move, lock)).toBe(false);
    });

    it('still pushes a plain (unlocked) neighbour out of the way', () => {
      grid?.destroy(false);
      document.getElementById('gs-cont')!.innerHTML = '<div class="grid-stack"></div>';
      grid = GridStack.init({column: 12, cellHeight: 50, mode: 'float', children: [
        {id: 'free', x: 0, y: 0, w: 2, h: 2},
        {id: 'move', x: 0, y: 6, w: 2, h: 2},
      ]});
      const move = grid.engine.nodes.find(n => n.id === 'move')!;
      const free = grid.engine.nodes.find(n => n.id === 'free')!;
      grid.update(move.el!, {y: 0});
      expect(overlaps(move, free)).toBe(false);
      expect(move.y).toBe(0); // took the spot, pushed the other one
      expect(free.y).toBe(2);
    });
  });

  describe('3306 a dropped item glides in from where it was let go of >', () => {
    let host: HTMLElement;
    const rect = (left: number, top: number, width = 100, height = 50) => ({left, top, width, height, right: left + width, bottom: top + height, x: left, y: top} as DOMRect);

    beforeEach(() => {
      vi.useFakeTimers();
      vi.spyOn(Utils, 'getValuesFromTransformedElement').mockReturnValue({xScale: 1, yScale: 1, xOffset: 0, yOffset: 0});
      document.body.insertAdjacentHTML('afterbegin',
        '<div id="gs-cont"><div class="grid-stack"><div class="grid-stack-item"><div class="grid-stack-item-content">x</div></div></div></div>');
      host = document.querySelector('.grid-stack-item') as HTMLElement;
      Object.defineProperty(host, 'offsetWidth', {value: 100, configurable: true});
      Object.defineProperty(host, 'offsetHeight', {value: 50, configurable: true});
    });
    afterEach(() => {
      delete DDManager.mouseHandled;
      delete DDManager.dragElement;
      vi.restoreAllMocks();
      vi.useRealTimers();
      document.getElementById('gs-cont')?.remove();
    });

    /** drag the item, then let go of it at `from` (or Esc, or outside any grid) while it lands at `to` (what the grid does in its dragstop) */
    const dragAndDrop = (from: DOMRect, to: DOMRect, duration = '0.3s, 0.3s, 0.3s, 0.3s, 0.3s', end: 'up' | 'esc' | 'outside' = 'up') => {
      const handle = host.querySelector('.grid-stack-item-content') as HTMLElement;
      const dd = DDElement.init(host as GridItemHTMLElement).setupDraggable({handle: '.grid-stack-item-content'}).ddDraggable!;
      const down = new MouseEvent('mousedown', {button: 0, bubbles: true, clientX: 100, clientY: 100});
      Object.defineProperty(down, 'target', {value: handle});
      Object.defineProperty(down, 'currentTarget', {value: handle});
      dd['_mouseDown'](down);
      dd['_mouseMove'](new MouseEvent('mousemove', {clientX: 120, clientY: 120}));
      expect(dd['dragging']).toBe(true);
      vi.spyOn(host, 'getBoundingClientRect').mockReturnValueOnce(from).mockReturnValue(to);
      const computed = window.getComputedStyle;
      vi.spyOn(window, 'getComputedStyle').mockImplementation((e, p) => e === host ? {transitionDuration: duration} as CSSStyleDeclaration : computed(e, p));
      if (end === 'outside') (host as GridItemHTMLElement).gridstackNode = {_temporaryRemoved: true}; // what the grid _leave() does
      if (end === 'esc') dd['_keyEvent'](new KeyboardEvent('keydown', {key: 'Escape'}));
      else dd['_mouseUp'](new MouseEvent('mouseup'));
      return dd;
    };

    it('shows it where it was let go of, then animates it to where it landed', () => {
      dragAndDrop(rect(300, 200), rect(0, 50));
      expect(host.style.transform).toBe('translate(300px, 150px)'); // still where the mouse let go
      expect(host.classList.contains('ui-draggable-dropping')).toBe(true); // above the others
      // 'fixed' where it landed so a scrolling grid parent doesn't clip it while outside
      expect(host.style.position).toBe('fixed');
      expect([host.style.left, host.style.top, host.style.width, host.style.height]).toEqual(['0px', '50px', '100px', '50px']);

      vi.advanceTimersByTime(50); // drag styles are gone
      expect(host.style.transition).toBe('transform 100ms');
      expect(host.style.transform).toBe('');

      vi.advanceTimersByTime(100);
      expect(host.style.transition).toBe(''); // back to the grid CSS transitions
      expect(host.classList.contains('ui-draggable-dropping')).toBe(false);
      expect([host.style.position, host.style.left, host.style.top, host.style.width, host.style.height]).toEqual(['', '', '', '', '']);
    });

    it('glides twice as long going back to where it started on Esc', () => {
      dragAndDrop(rect(300, 200), rect(0, 50), undefined, 'esc');
      vi.advanceTimersByTime(50);
      expect(host.style.transition).toBe('transform 200ms');
      vi.advanceTimersByTime(200);
      expect(host.classList.contains('ui-draggable-dropping')).toBe(false);
    });

    it('glides twice as long going back to where it started when let go outside any grid', () => {
      dragAndDrop(rect(300, 200), rect(0, 50), undefined, 'outside');
      vi.advanceTimersByTime(50);
      expect(host.style.transition).toBe('transform 200ms');
    });

    it('is no slower than the grid animation', () => {
      dragAndDrop(rect(300, 200), rect(0, 50), '50ms, 0.04s');
      vi.advanceTimersByTime(50);
      expect(host.style.transition).toBe('transform 50ms');
    });

    it('keeps where the grid moved it meanwhile', () => {
      dragAndDrop(rect(300, 200), rect(0, 50));
      vi.advanceTimersByTime(80); // mid glide
      host.style.top = 'calc(2 * var(--gs-cell-height))';
      vi.advanceTimersByTime(200);
      expect(host.style.position).toBe('');
      expect(host.style.top).toBe('calc(2 * var(--gs-cell-height))');
      expect(host.style.left).toBe('');
    });

    it('converts to the item px when a parent is scaled', () => {
      dragAndDrop(rect(300, 200, 50, 25), rect(0, 50, 50, 25)); // shown at half its 100x50 size
      expect(host.style.transform).toBe('translate(600px, 300px)');
    });

    it('lands right away when the grid does not animate', () => {
      dragAndDrop(rect(300, 200), rect(0, 50), '0s');
      expect(host.style.transform).not.toBe('');
      vi.advanceTimersByTime(50);
      expect(host.style.transform).toBe('');
      expect(host.style.transition).toBe('');
      expect(host.classList.contains('ui-draggable-dropping')).toBe(false);
    });

    it('does nothing when it lands where it was let go of', () => {
      dragAndDrop(rect(0, 50), rect(0, 50));
      expect(host.style.transform).toBe('');
      expect(host.classList.contains('ui-draggable-dropping')).toBe(false);
    });

    it('lands it right away when dragged again while gliding in, so the next drag does not keep our styles', () => {
      const dd = dragAndDrop(rect(300, 200), rect(0, 50));
      vi.advanceTimersByTime(80); // mid glide
      expect(host.style.transition).toBe('transform 100ms');

      const handle = host.querySelector('.grid-stack-item-content') as HTMLElement;
      const down = new MouseEvent('mousedown', {button: 0, bubbles: true, clientX: 100, clientY: 100});
      Object.defineProperty(down, 'target', {value: handle});
      Object.defineProperty(down, 'currentTarget', {value: handle});
      vi.mocked(host.getBoundingClientRect).mockReturnValue(rect(0, 50));
      delete DDManager.mouseHandled;
      dd['_mouseDown'](down);
      dd['_mouseMove'](new MouseEvent('mousemove', {clientX: 120, clientY: 120}));
      expect(dd['dragging']).toBe(true);
      expect(host.classList.contains('ui-draggable-dropping')).toBe(false);
      dd['_mouseUp'](new MouseEvent('mouseup')); // lands where it was let go of: no glide
      vi.advanceTimersByTime(1000);
      expect(host.style.transform).toBe('');
      expect(host.style.transition).toBe(''); // not stuck on our 'transform 100ms'
      expect(host.style.position).toBe('');
    });
  });

  describe('3306 #3021 let go outside any grid goes back to where it started, like Esc >', () => {
    afterEach(() => {
      delete DDManager.mouseHandled;
      delete DDManager.dragElement;
      vi.useRealTimers();
      document.getElementById('gs-cont')?.remove();
    });

    it('puts it and the item it pushed back', () => {
      vi.useFakeTimers();
      document.body.insertAdjacentHTML('afterbegin', '<div id="gs-cont"><div class="grid-stack"></div></div>');
      const grid = GridStack.init({float: true, cellHeight: 50, children: [{id: 'a', x: 0, y: 0, w: 2}, {id: 'b', x: 2, y: 0, w: 2}]});
      const [a, b] = grid.engine.nodes;
      const el = a.el as GridItemHTMLElement;
      const dd = el.ddElement!.ddDraggable!;
      const handle = el.querySelector('.grid-stack-item-content') as HTMLElement;
      const down = new MouseEvent('mousedown', {button: 0, bubbles: true, clientX: 10, clientY: 10});
      Object.defineProperty(down, 'target', {value: handle});
      Object.defineProperty(down, 'currentTarget', {value: handle});
      dd['_mouseDown'](down);
      dd['_mouseMove'](new MouseEvent('mousemove', {clientX: 40, clientY: 40}));
      expect(dd['dragging']).toBe(true);

      b.y = 1; a.x = 2; // a took b's spot while dragged, pushing it down
      grid['_leave'](el); // dragged out of the grid
      dd['_mouseUp'](new MouseEvent('mouseup')); // let go outside

      expect([a.x, a.y, b.x, b.y]).toEqual([0, 0, 2, 0]); // was left at x:2 (overlapping b once it moved back #3021)
      expect(grid.engine.nodes).toContain(a);
      expect(el.getAttribute('gs-x')).toBe('0');
      grid.destroy();
    });
  });

  describe('R to rotate while dragging >', () => {
    afterEach(() => {
      vi.restoreAllMocks();
      delete DDManager.mouseHandled;
      delete DDManager.dragElement;
      document.getElementById('gs-cont')?.remove();
    });

    it('keeps the grid animating after', () => {
      document.body.insertAdjacentHTML('afterbegin', '<div id="gs-cont"><div class="grid-stack"></div></div>');
      const grid = GridStack.init({cellHeight: 50, children: [{id: 'a', w: 2}]});
      const [a] = grid.engine.nodes;
      const el = a.el as GridItemHTMLElement;
      const dd = el.ddElement!.ddDraggable!;
      const handle = el.querySelector('.grid-stack-item-content') as HTMLElement;
      const down = new MouseEvent('mousedown', {button: 0, bubbles: true, clientX: 10, clientY: 10});
      Object.defineProperty(down, 'target', {value: handle});
      Object.defineProperty(down, 'currentTarget', {value: handle});
      dd['_mouseDown'](down);
      dd['_mouseMove'](new MouseEvent('mousemove', {clientX: 40, clientY: 40}));
      expect(grid.opts.animate).toBe(true);

      dd['_keyEvent'](new KeyboardEvent('keydown', {key: 'r'}));
      expect([a.w, a.h]).toEqual([1, 2]);
      dd['_mouseUp'](new MouseEvent('mouseup'));
      expect(grid.opts.animate).toBe(true); // was turned off for good, so no more grid (or drop glide #3306) animation
      expect(grid.el.classList.contains('grid-stack-animate')).toBe(true);
      grid.destroy();
    });

    // what the probe reads in the grid for each css transform (jsdom has no layout): screen px = grid px / scale + offset
    [
      {name: 'no transform', xScale: 1, yScale: 1, xOffset: 0, yOffset: 0},
      {name: 'scale(0.5, 0.8)', xScale: 2, yScale: 1.25, xOffset: 0, yOffset: 0},
      {name: 'translate(150px, 90px)', xScale: 1, yScale: 1, xOffset: 150, yOffset: 90},
      {name: 'translate(200px, 100px) scale(2)', xScale: 0.5, yScale: 0.5, xOffset: 200, yOffset: 100},
    ].forEach(({name, ...t}) => {
      it(`keeps the grabbed cell under the cursor: ${name}`, () => {
        document.body.insertAdjacentHTML('afterbegin', '<div id="gs-cont"><div class="grid-stack"></div></div>');
        const grid = GridStack.init({cellHeight: 50, float: true, children: [{id: 'a', x: 4, y: 2, w: 3, h: 2}]});
        Object.defineProperty(grid.el, 'clientWidth', {value: 1200, configurable: true}); // 100px columns
        vi.spyOn(Utils, 'getValuesFromTransformedElement').mockReturnValue(t);
        const [a] = grid.engine.nodes;
        const el = a.el as GridItemHTMLElement;
        const screen = (x: number, y: number) => ({clientX: x / t.xScale + t.xOffset, clientY: y / t.yScale + t.yOffset});
        el.getBoundingClientRect = () => {
          const {clientX, clientY} = screen(a.x! * 100, a.y! * 50);
          return new DOMRect(clientX, clientY, a.w! * 100 / t.xScale, a.h! * 50 / t.yScale);
        };
        const dd = el.ddElement!.ddDraggable!;
        const handle = el.querySelector('.grid-stack-item-content') as HTMLElement;
        const down = new MouseEvent('mousedown', {button: 0, bubbles: true, ...screen(630, 120)});
        Object.defineProperty(down, 'target', {value: handle});
        Object.defineProperty(down, 'currentTarget', {value: handle});
        dd['_mouseDown'](down);
        dd['_mouseMove'](new MouseEvent('mousemove', screen(650, 125))); // on the top right cell: 6,2

        const move = vi.spyOn(dd as any, '_mouseMove').mockReturnValue(true); // follow-up move needs a real layout
        dd['_keyEvent'](new KeyboardEvent('keydown', {key: 'r'}));
        move.mockRestore(); // so _mouseUp() removes the real listener
        expect([a.x, a.y, a.w, a.h]).toEqual([5, 0, 2, 3]); // 6,2 is still in it
        dd['_mouseUp'](new MouseEvent('mouseup'));
        grid.destroy();
      });
    });
  });

  describe('2728 drag + page scroll under a css transform >', () => {
    let host: HTMLElement;
    // jsdom has no layout, so the real probe measures 0x0 -> scale Infinity. Feed it a
    // believable translate(50,100) scale(0.5) reading like demo/transform.html has.
    const SCALED = {xScale: 2, yScale: 2, xOffset: 50, yOffset: 100};

    afterEach(() => {
      delete DDManager.mouseHandled;
      delete DDManager.dragElement;
      vi.restoreAllMocks();
      document.getElementById('gs-cont')?.remove();
    });

    /** get into a live dragging state so helper/dragOffset/dragTransform are all set up */
    const startDrag = (transform = SCALED) => {
      vi.spyOn(Utils, 'getValuesFromTransformedElement').mockReturnValue({...transform});
      document.body.insertAdjacentHTML('afterbegin',
        '<div id="gs-cont"><div class="scaled"><div class="grid-stack">' +
        '<div class="grid-stack-item"><div class="grid-stack-item-content">x</div></div>' +
        '</div></div></div>');
      host = document.querySelector('.grid-stack-item');
      const handle = host.querySelector('.grid-stack-item-content') as HTMLElement;
      const dd = DDElement.init(host as GridItemHTMLElement).setupDraggable({handle: '.grid-stack-item-content'}).ddDraggable!;
      const down = new MouseEvent('mousedown', {button: 0, bubbles: true, clientX: 100, clientY: 100});
      Object.defineProperty(down, 'target', {value: handle});
      Object.defineProperty(down, 'currentTarget', {value: handle});
      dd['_mouseDown'](down);
      dd['_mouseMove'](new MouseEvent('mousemove', {clientX: 120, clientY: 120}));
      expect(dd['dragging']).toBe(true);
      return dd;
    };

    it('backs the helper out by however far the containing block scrolled', () => {
      const dd = startDrag();
      expect(dd['_cbDrift']).toEqual({dx: 0, dy: 0});

      const move = new MouseEvent('mousemove', {clientX: 120, clientY: 120});
      dd['_dragFollow'](move);
      const before = parseFloat(dd['helper']!.style.top);
      expect(Number.isFinite(before)).toBe(true);

      // page scrolls down 200px: the transformed block - and the fixed probe inside it - slides up 200
      vi.mocked(Utils.getValuesFromTransformedElement).mockReturnValue({...SCALED, yOffset: SCALED.yOffset - 200});
      document.dispatchEvent(new Event('scroll'));
      expect(dd['_cbDrift']).toEqual({dx: 0, dy: -200});

      dd['_dragFollow'](move);
      const after = parseFloat(dd['helper']!.style.top);
      // pushed back down by the scroll, expressed in the block's own unscaled units
      expect(after - before).toBeCloseTo(200 * SCALED.yScale, 5);

      dd['_mouseUp'](new MouseEvent('mouseup'));
      expect(dd['_cbDrift']).toEqual({dx: 0, dy: 0});
    });

    it('no transform: the fixed probe reads (0,0) at any scroll, so nothing is corrected', () => {
      const NONE = {xScale: 1, yScale: 1, xOffset: 0, yOffset: 0};
      const dd = startDrag(NONE);
      const move = new MouseEvent('mousemove', {clientX: 120, clientY: 120});
      dd['_dragFollow'](move);
      const before = parseFloat(dd['helper']!.style.top);

      document.dispatchEvent(new Event('scroll')); // probe still (0,0) - viewport is the containing block
      expect(dd['_cbDrift']).toEqual({dx: 0, dy: 0});
      dd['_dragFollow'](move);
      expect(parseFloat(dd['helper']!.style.top)).toBe(before);
      dd['_mouseUp'](new MouseEvent('mouseup'));
    });

    it('stops listening for scroll once the drag ends', () => {
      const dd = startDrag();
      dd['_mouseUp'](new MouseEvent('mouseup'));
      vi.mocked(Utils.getValuesFromTransformedElement).mockReturnValue({...SCALED, yOffset: SCALED.yOffset - 500});
      document.dispatchEvent(new Event('scroll'));
      expect(dd['_cbDrift']).toEqual({dx: 0, dy: 0});
    });
  });

  describe('2729 draggable cancel inside shadow DOM >', () => {
    let host: HTMLElement;
    afterEach(() => {
      delete DDManager.mouseHandled;
      host?.remove();
    });

    /** item whose content holds a web component with `.no-drag` inside its shadow root */
    const build = (cancel: string) => {
      document.body.insertAdjacentHTML('afterbegin',
        '<div class="grid-stack-item"><div class="grid-stack-item-content">' +
        '<div class="wc"></div><span class="plain">plain</span>' +
        '</div></div>');
      host = document.querySelector('.grid-stack-item');
      const wc = host.querySelector('.wc') as HTMLElement;
      const shadow = wc.attachShadow({mode: 'open'});
      shadow.innerHTML = '<div class="no-drag">handle off</div><div class="ok">draggable</div>';
      DDElement.init(host as GridItemHTMLElement).setupDraggable({handle: '.grid-stack-item-content', cancel});
      return shadow;
    };

    /** dispatch a real composed mousedown so the browser/jsdom retargets e.target like it would live */
    const dragStarted = (target: HTMLElement): boolean => {
      const dd = (host as GridItemHTMLElement).ddElement!.ddDraggable!;
      target.dispatchEvent(new MouseEvent('mousedown', {button: 0, bubbles: true, composed: true, cancelable: true}));
      const started = !!dd['mouseDownEvent'];
      dd['_mouseUp'](new MouseEvent('mouseup'));
      delete DDManager.mouseHandled;
      return started;
    };

    it('honors cancel for an element inside a shadow root', () => {
      const shadow = build('.no-drag');
      expect(dragStarted(shadow.querySelector('.ok') as HTMLElement)).toBe(true);
      // #2729: e.target is retargeted to the <div class="wc"> host out here, and closest()
      // does not cross the shadow boundary, so this used to start a drag anyway
      expect(dragStarted(shadow.querySelector('.no-drag') as HTMLElement)).toBe(false);
    });

    it('still honors cancel in the light DOM', () => {
      build('.plain');
      expect(dragStarted(host.querySelector('.plain') as HTMLElement)).toBe(false);
      expect(dragStarted(host.querySelector('.grid-stack-item-content') as HTMLElement)).toBe(true);
    });
  });

  describe('3355 nested scroll containers dead-end the drag >', () => {
    let inner: HTMLElement, outer: HTMLElement, item: HTMLElement;
    afterEach(() => {
      vi.restoreAllMocks();
      document.getElementById('gs-cont')?.remove();
    });

    /** an item inside a scroller inside another scroller, each with its own limits */
    const nest = (innerAtLimit: boolean) => {
      document.body.insertAdjacentHTML('afterbegin',
        '<div id="gs-cont"><div class="outer"><div class="inner">' +
        '<div class="grid-stack-item"><div class="grid-stack-item-content">x</div></div>' +
        '</div></div></div>');
      outer = document.querySelector('.outer') as HTMLElement;
      inner = document.querySelector('.inner') as HTMLElement;
      item = document.querySelector('.grid-stack-item') as HTMLElement;

      const mk = (el: HTMLElement, top: number, max: number) => {
        const box = {top};
        Object.defineProperty(el, 'scrollTop', {
          get: () => box.top,
          set: (v: number) => { box.top = Math.max(0, Math.min(v, max)); },
          configurable: true,
        });
        return box;
      };
      const innerBox = mk(inner, innerAtLimit ? 500 : 0, 500);
      const outerBox = mk(outer, 0, 500);

      const dd = DDElement.init(item as GridItemHTMLElement).setupDraggable({}).ddDraggable!;
      const self = dd as unknown as {
        helper?: HTMLElement; _autoScrollContainer?: HTMLElement; _autoScrollMaxSpeed?: number;
        lastDrag?: MouseEvent;
        _getScrollAmount(el: HTMLElement, s: HTMLElement, y: number): number;
        _autoScrollTick(): void; dragging?: boolean;
      };
      self.helper = item;
      self._autoScrollContainer = inner;
      self._autoScrollMaxSpeed = 10;
      self.lastDrag = { clientY: 0 } as MouseEvent; // tick reads the cursor from here
      // pretend the cursor is near the bottom edge with the item still clipped there, so we want to scroll DOWN
      vi.spyOn(self as unknown as Record<string, () => number>, '_getScrollAmount').mockReturnValue(40);
      // getScrollElement walks up and should find `outer` above `inner`
      vi.spyOn(Utils, 'getScrollElement').mockImplementation(() => outer);
      return { dd, self, innerBox, outerBox };
    };

    it('hands off to the outer container when the inner one is pinned', () => {
      const { self, innerBox, outerBox } = nest(true);
      expect(innerBox.top).toBe(500); // already at its limit

      self._autoScrollTick();

      expect(outerBox.top).toBeGreaterThan(0); // the page behind finally moves
      expect(self._autoScrollContainer).toBe(outer); // and we keep going on that one
    });

    it('stays on the inner container while it can still scroll', () => {
      const { self, innerBox, outerBox } = nest(false);
      self._autoScrollTick();
      expect(innerBox.top).toBeGreaterThan(0);
      expect(outerBox.top).toBe(0); // outer untouched
      expect(self._autoScrollContainer).toBe(inner);
    });

    it('gives up once everything is pinned', () => {
      const { self, outerBox } = nest(true);
      outerBox.top = 500; // both at their limits
      const stop = vi.spyOn(self as unknown as Record<string, () => void>, '_stopScrolling');
      self._autoScrollTick();
      expect(stop).toHaveBeenCalled();
    });
  });

  describe('3356 auto-scroll follows the cursor, not the dragged box >', () => {
    let item: HTMLElement, scrollEl: HTMLElement;
    afterEach(() => {
      vi.restoreAllMocks();
      document.getElementById('gs-cont')?.remove();
    });

    // a 500px-tall visible scroll region ([0,500]); band = max(500*0.08,30) = 40px, maxSpeed = max(500/150,4) = 4
    const setup = (itemTop: number, itemBottom: number) => {
      document.body.insertAdjacentHTML('afterbegin',
        '<div id="gs-cont"><div class="grid-stack-item"><div class="grid-stack-item-content">x</div></div></div>');
      item = document.querySelector('.grid-stack-item') as HTMLElement;
      scrollEl = document.getElementById('gs-cont') as HTMLElement;
      const rect = (top: number, bottom: number) => () =>
        ({ top, bottom, height: bottom - top, left: 0, right: 0, width: 0, x: 0, y: top, toJSON: () => ({}) } as DOMRect);
      item.getBoundingClientRect = rect(itemTop, itemBottom);
      scrollEl.getBoundingClientRect = rect(0, 500);
      vi.spyOn(Utils, 'getVisibleViewport').mockReturnValue({ top: 0, bottom: 1000 }); // viewport bigger than the region

      const dd = DDElement.init(item as GridItemHTMLElement).setupDraggable({}).ddDraggable!;
      const self = dd as unknown as { helper?: HTMLElement; _getScrollAmount(el: HTMLElement, s: HTMLElement, y: number): number };
      self.helper = item;
      return (clientY: number) => self._getScrollAmount(item, scrollEl, clientY);
    };

    it('an oversized item overhanging both edges does NOT scroll while the cursor sits mid-region', () => {
      const scroll = setup(-200, 700); // hangs past top AND bottom the whole drag
      expect(scroll(250)).toBe(0); // old box-based logic scrolled here since the box was always clipped
    });

    it('scrolls down when the cursor nears the bottom edge and the item is clipped below', () => {
      const scroll = setup(-200, 700);
      expect(scroll(480)).toBeGreaterThan(0);
    });

    it('scrolls up when the cursor nears the top edge and the item is clipped above', () => {
      const scroll = setup(-200, 700);
      expect(scroll(20)).toBeLessThan(0);
    });

    it('does NOT scroll toward an edge the item is already clear of (clip guard)', () => {
      const scroll = setup(100, 400); // fully inside the region
      expect(scroll(480)).toBe(0); // cursor at the bottom band, but nothing of the item hangs below
    });

    it('scrolls faster the closer the cursor gets to the edge', () => {
      const scroll = setup(-200, 700);
      expect(Math.abs(scroll(495))).toBeGreaterThan(Math.abs(scroll(470)));
    });

    /** drives updateScrollPosition() for a drag that started at `startY`, with a controllable "wants to scroll"
     * amount. Scroll container visible over [0,500] so the bottom edge is at 500, the top edge at 0 */
    const gate = (startY: number) => {
      document.body.insertAdjacentHTML('afterbegin',
        '<div id="gs-cont"><div class="grid-stack-item"><div class="grid-stack-item-content">x</div></div></div>');
      const el = document.querySelector('.grid-stack-item') as HTMLElement;
      const dd = DDElement.init(el as GridItemHTMLElement).setupDraggable({}).ddDraggable!;
      const self = dd as unknown as {
        helper?: HTMLElement; lastDrag?: MouseEvent; _autoScrollAnimId?: number; _autoScrollContainer?: HTMLElement;
        dragging?: boolean; mouseDownEvent?: MouseEvent;
        _getScrollAmount(el: HTMLElement, s: HTMLElement, y: number): number;
        _mouseMove(e: MouseEvent): boolean;
        updateScrollPosition(g: HTMLElement): void;
      };
      self.helper = el;
      self.mouseDownEvent = { clientY: startY } as MouseEvent;
      el.getBoundingClientRect = () => ({ top: 0, bottom: 500, height: 500, left: 0, right: 0, width: 0, x: 0, y: 0, toJSON: () => ({}) } as DOMRect);
      vi.spyOn(Utils, 'getVisibleViewport').mockReturnValue({ top: 0, bottom: 1000 });
      const box = { amount: 5 }; // >0 = wants to scroll DOWN, <0 = UP, 0 = cursor not near an edge
      vi.spyOn(Utils, 'getScrollElement').mockReturnValue(el);
      vi.spyOn(self as unknown as Record<string, () => number>, '_getScrollAmount').mockImplementation(() => box.amount);
      // mocked so the loop never actually runs; we assert on this instance's own anim id (no shared-global pollution)
      vi.spyOn(window, 'requestAnimationFrame').mockReturnValue(123 as unknown as number);
      const move = (clientY: number) => { self.lastDrag = { clientY } as MouseEvent; self.updateScrollPosition(el); };
      return { el, self, move, box };
    };

    it('waits until the cursor has moved 10px toward the edge from where the drag started', () => {
      const { self, move } = gate(460); // started in the bottom band, 40px from the edge
      move(460); move(465);             // not moved / only 5px toward the edge
      expect(self._autoScrollAnimId).toBeUndefined();
      move(455);                        // moved AWAY from the edge
      expect(self._autoScrollAnimId).toBeUndefined();
      move(470);                        // 10px toward the edge since the start -> STARTS
      expect(self._autoScrollAnimId).toBe(123);
    });

    it('sliding sideways along the band with a clipped item does NOT start', () => {
      const { self, move } = gate(470);
      move(472); move(468); move(471); move(470); // a little vertical wobble, but no net move toward the edge
      expect(self._autoScrollAnimId).toBeUndefined();
    });

    it('speed does not matter - a single jump counts, since it is measured from the start', () => {
      const { self, move } = gate(300); // started mid-grid
      move(470);                        // one big move straight into the band
      expect(self._autoScrollAnimId).toBe(123);
    });

    it('already within 10px of the edge (or past it) starts right away', () => {
      const { self, move } = gate(495);
      move(495);                        // hasn't moved, but is right at the edge
      expect(self._autoScrollAnimId).toBe(123);
    });

    it('works the same toward the top edge', () => {
      const { self, move, box } = gate(35);
      box.amount = -5;                  // wants to scroll UP
      move(35); move(30);               // only 5px up from the start, 30px from the top edge
      expect(self._autoScrollAnimId).toBeUndefined();
      move(25);                         // 10px up -> STARTS
      expect(self._autoScrollAnimId).toBe(123);
    });

    it('still STARTS after a quick push takes the cursor off the grid (grid no longer sends drag events)', () => {
      const { el, self } = gate(300);
      vi.spyOn(self as unknown as Record<string, () => void>, '_dragFollow').mockImplementation(() => {});
      vi.spyOn(self as unknown as Record<string, () => void>, '_callDrag').mockImplementation(() => {}); // grid did _leave(): nobody calls updateScrollPosition
      self.dragging = true;
      self._autoScrollContainer = el; // registered by the grid while the cursor was still over it
      const prevDrop = DDManager.dropElement;
      delete DDManager.dropElement;   // cursor is now over empty space
      try {
        self._mouseMove({ clientY: 340 } as MouseEvent); // one fast 40px push toward the bottom edge
        expect(self._autoScrollAnimId).toBe(123);
      } finally {
        DDManager.dropElement = prevDrop;
      }
    });

    it('leaves the start to the grid while the cursor is over one (no double handling)', () => {
      const { el, self } = gate(300);
      vi.spyOn(self as unknown as Record<string, () => void>, '_dragFollow').mockImplementation(() => {});
      vi.spyOn(self as unknown as Record<string, () => void>, '_callDrag').mockImplementation(() => {});
      vi.spyOn(self as unknown as Record<string, () => void>, '_checkDropTarget').mockImplementation(() => {}); // stays over it
      const check = vi.spyOn(self as unknown as Record<string, () => void>, '_checkAutoScroll');
      self.dragging = true;
      self.mouseDownEvent = { clientY: 300 } as MouseEvent;
      self._autoScrollContainer = el;
      const prevDrop = DDManager.dropElement;
      DDManager.dropElement = {} as typeof DDManager.dropElement; // over some grid's droppable
      try {
        self._mouseMove({ clientY: 340 } as MouseEvent);
        expect(check).not.toHaveBeenCalled();
      } finally {
        DDManager.dropElement = prevDrop;
      }
    });
  });
  describe('drop target by item shape, not the cursor >', () => {
    let main: GridStack, sub: GridStack, item: GridItemHTMLElement, dd: DDDraggable;
    let cell: HTMLElement & { getAnimations?: () => object[] }; // the sub-grid's .grid-stack-item
    let cellBox: DOMRect, mainBox: DOMRect, otherBox: DOMRect | undefined, other: GridStack | undefined;
    const box = (left: number, top: number, w: number, h: number) =>
      ({left, top, right: left + w, bottom: top + h, width: w, height: h, x: left, y: top} as DOMRect);
    const inside = (b: DOMRect | undefined, x: number, y: number) => !!b && x >= b.left && x <= b.right && y >= b.top && y <= b.bottom;
    const self = () => dd as unknown as { helper?: HTMLElement; _checkDropTarget(e: MouseEvent): void };
    const subDrop = () => sub.el.ddElement!.ddDroppable!;
    const mainDrop = () => main.el.ddElement!.ddDroppable!;

    /** the item (100x100) at the given spot, as a mouse move would report (the cursor doesn't matter) */
    const moveTo = (left: number, top: number) => {
      vi.spyOn(self().helper!, 'getBoundingClientRect').mockReturnValue(box(left, top, 100, 100));
      self()._checkDropTarget(new MouseEvent('mousemove', {clientX: left + 50, clientY: top + 5}));
    };
    const leaveAll = () => {
      moveTo(150, 40); // into the parent
      moveTo(150, -10); // and out of it all
      expect(DDManager.dropElement).toBeUndefined();
    };

    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', '<div id="gs-cont" style="width: 800px"><div class="grid-stack main"></div></div>');
      main = GridStack.init({column: 12, acceptWidgets: true, children: [
        {x: 0, y: 0, w: 6, h: 4, id: 'g', subGridOpts: {acceptWidgets: true, children: [{x: 0, y: 0, id: 'i'}]}},
      ]}, '.grid-stack.main');
      sub = main.engine.nodes[0].subGrid!;
      item = sub.engine.nodes[0].el!;
      cell = main.engine.nodes[0].el!;
      // the sub-grid fills the top left of the main one, flush with its top/left/bottom edges like in nested.html
      cellBox = box(100, 100, 400, 400);
      mainBox = box(100, 100, 800, 400);
      otherBox = other = undefined;
      vi.spyOn(cell, 'getBoundingClientRect').mockImplementation(() => cellBox);
      vi.spyOn(main.el, 'getBoundingClientRect').mockImplementation(() => mainBox);
      // what's under a point (jsdom has no layout)
      (document as unknown as {elementFromPoint: (x: number, y: number) => Element}).elementFromPoint = (x, y) =>
        inside(cellBox, x, y) ? sub.el : inside(otherBox, x, y) ? other!.el : inside(mainBox, x, y) ? main.el : document.body;
      dd = item.ddElement!.ddDraggable!;
      self().helper = item;
      vi.spyOn(item, 'getBoundingClientRect').mockReturnValue(box(150, 150, 100, 100)); // being dragged in the sub-grid
      DDManager.dragElement = dd;
      DDManager.dropElement = subDrop();
    });
    afterEach(() => {
      vi.restoreAllMocks();
      delete (document as unknown as {elementFromPoint?: unknown}).elementFromPoint;
      delete DDManager.dragElement;
      delete DDManager.dropElement;
      document.getElementById('gs-cont')?.remove();
    });

    it('stays in the sub-grid while at least half of the item is over it', () => {
      moveTo(150, 50); // exactly half above
      expect(DDManager.dropElement).toBe(subDrop());
    });

    for (const [dir, left, top] of [['above', 150, 40], ['below', 150, 460], ['left', 40, 200], ['right', 460, 200]] as const) {
      it(`hands the item to the parent grid once more than half is ${dir} the sub-grid`, () => {
        moveTo(left, top);
        expect(DDManager.dropElement).toBe(mainDrop());
        expect(sub.engine.nodes.find(n => n.id === 'i')).toBeUndefined(); // left the sub-grid
      });
    }

    it('ignores the cursor coming in or going out', () => {
      cell.dispatchEvent(new MouseEvent('mouseleave'));
      expect(DDManager.dropElement).toBe(subDrop());
      moveTo(150, 40); // into the parent
      cell.dispatchEvent(new MouseEvent('mouseenter'));
      main.el.dispatchEvent(new MouseEvent('mouseleave'));
      expect(DDManager.dropElement).toBe(mainDrop());
    });

    it('goes into a sub-grid once mostly over it, so it does not flip right back out', () => {
      moveTo(150, 40); // into the parent
      moveTo(150, 60); // 60% over the sub-grid
      expect(DDManager.dropElement).toBe(mainDrop());
      moveTo(150, 80); // 80%
      expect(DDManager.dropElement).toBe(subDrop());
    });

    it('goes by where the sub-grid is drawn, once it has settled', () => {
      moveTo(150, 40); // into the parent, which pushes the sub-grid down to make room...
      cell.getAnimations = () => [{transitionProperty: 'top'}]; // ...sliding down
      moveTo(150, 90); // over where it was, but it's on its way
      expect(DDManager.dropElement).toBe(mainDrop());

      cell.getAnimations = () => [];
      cellBox = box(100, 210, 400, 400); // settled below our placeholder
      moveTo(150, 120); // over where it used to be (now our own placeholder) isn't going back in
      expect(DDManager.dropElement).toBe(mainDrop());
      moveTo(150, 190); // mostly over where it is now
      expect(DDManager.dropElement).toBe(subDrop());

      cell.getAnimations = () => [{transitionProperty: 'top'}]; // the parent no longer has us, so it slides back up
      cellBox = box(100, 300, 400, 400); // whatever mid way says...
      moveTo(150, 195);
      expect(DDManager.dropElement).toBe(subDrop()); // ...is ignored
      cell.getAnimations = () => [];
      cellBox = box(100, 100, 400, 400); // back home, we're well inside
      moveTo(150, 200);
      expect(DDManager.dropElement).toBe(subDrop());
    });

    it('measures the whole sub-grid cell, not just its rows', () => {
      vi.spyOn(sub.el, 'getBoundingClientRect').mockReturnValue(box(100, 100, 400, 100)); // the nested .grid-stack is 1 row
      moveTo(150, 300); // well inside the cell, below its rows
      expect(DDManager.dropElement).toBe(subDrop());
    });

    it('leaves the outermost grid only once the item is mostly out of it', () => {
      moveTo(150, 40); // into the parent
      moveTo(150, 30); // 30% still over it
      expect(DDManager.dropElement).toBe(mainDrop());
      moveTo(150, 20); // 20%
      expect(DDManager.dropElement).toBeUndefined();
    });

    it('goes into a sub-grid shorter than the item once it spans its whole height #3198', () => {
      cellBox = box(100, 100, 400, 50); // half the item's height
      moveTo(150, 300); // out to the parent
      expect(DDManager.dropElement).toBe(mainDrop());
      moveTo(150, 120); // over 60% of its height
      expect(DDManager.dropElement).toBe(mainDrop());
      moveTo(150, 75); // over all of it (half the item): as much as can fit
      expect(DDManager.dropElement).toBe(subDrop());
    });

    it('enters the outermost grid once half of the item is over it', () => {
      leaveAll();
      moveTo(150, 30); // 30%
      expect(DDManager.dropElement).toBeUndefined();
      moveTo(150, 60); // 60%
      expect(DDManager.dropElement).toBe(mainDrop());
    });

    it('coming in at the edge of a nest it goes into the outermost grid first, as it went out', () => {
      leaveAll();
      moveTo(150, 55); // 55% over both: enough for the outer grid, not the sub-grid
      expect(DDManager.dropElement).toBe(mainDrop());
    });

    it('coming in fast right over a sub-grid goes straight in (not pushing it out of the way first)', () => {
      leaveAll();
      const enter = vi.spyOn(mainDrop(), '_mouseEnter');
      moveTo(150, 150);
      expect(DDManager.dropElement).toBe(subDrop());
      expect(enter).not.toHaveBeenCalled();
    });

    it('flying out fast leaves it all at once (not dropping it in the parent grid for a moment)', () => {
      const enter = vi.spyOn(mainDrop(), '_mouseEnter');
      moveTo(150, -200);
      expect(DDManager.dropElement).toBeUndefined();
      expect(enter).not.toHaveBeenCalled();
    });

    it('moves between plain grids once half of the item is over the other one', () => {
      document.getElementById('gs-cont')!.insertAdjacentHTML('beforeend', '<div class="grid-stack other"></div>');
      other = GridStack.init({acceptWidgets: true}, '.grid-stack.other');
      mainBox = box(100, 100, 400, 400);
      otherBox = box(500, 100, 400, 400);
      vi.spyOn(other.el, 'getBoundingClientRect').mockImplementation(() => otherBox!);
      const otherDrop = other.el.ddElement!.ddDroppable!;

      moveTo(440, 200); // 40% over the other grid
      expect(DDManager.dropElement).toBe(subDrop());
      moveTo(470, 200); // 70%: straight there
      expect(DDManager.dropElement).toBe(otherDrop);
      expect(DDManager.dropElement).toBe(otherDrop);
      moveTo(445, 200); // 45/55, not clearly more over the nest yet
      expect(DDManager.dropElement).toBe(otherDrop);
      moveTo(430, 200); // back: 70% over the nest, enough for its outer grid but not the sub-grid
      expect(DDManager.dropElement).toBe(mainDrop());
      moveTo(420, 200); // 80%
      expect(DDManager.dropElement).toBe(subDrop());
    });

    it('does not push a sub-grid that would take it out of the way (so we can get over it, and in)', () => {
      // as a real drag start does (the node then points to the placeholder, not the item)
      (sub as unknown as { _onStartMoving(...a: unknown[]): void })._onStartMoving(item, new Event('dragstart'), {position: {top: 0, left: 0}}, sub.engine.nodes[0], 66, 100);
      moveTo(150, 40); // into the parent above the sub-grid, which makes room
      const g = main.engine.nodes.find(n => n.id === 'g')!, i = main.engine.nodes.find(n => n.id === 'i')!;
      expect([i.y, g.y]).toEqual([0, 1]); // pushed down below us
      // the parent's drag handling, well down onto the sub-grid (the engine alone would push it by now)
      const dragTo = (top: number) => (main as unknown as { _dragOrResize(...a: unknown[]): void })
        ._dragOrResize(item, {type: 'drag', target: item}, {position: {left: 0, top}}, i, 800 / 12, 100);
      dragTo(320);
      expect([i.y, g.y]).toEqual([0, 1]); // not pushed any further

      sub.opts.acceptWidgets = false; // one that won't take us is moved around as before (we get past it)
      dragTo(330);
      expect(i.y).toBeGreaterThan(g.y!);
    });

    it('moves between side by side sub-grids once clearly more over the other one, not on the line between them', () => {
      // a second sub-grid right of the first one, both flush in the parent
      main.addWidget({x: 6, y: 0, w: 6, h: 4, id: 'g2', subGridOpts: {acceptWidgets: true}});
      const g2 = main.engine.nodes.find(n => n.id === 'g2')!, sub2 = g2.subGrid!, sub2Drop = sub2.el.ddElement!.ddDroppable!;
      const cell2Box = box(500, 100, 400, 400);
      vi.spyOn(g2.el!, 'getBoundingClientRect').mockImplementation(() => cell2Box);
      (document as unknown as {elementFromPoint: (x: number, y: number) => Element}).elementFromPoint = (x, y) =>
        inside(cellBox, x, y) ? sub.el : inside(cell2Box, x, y) ? sub2.el : inside(mainBox, x, y) ? main.el : document.body;

      moveTo(445, 200); // 45/55 over the other one: stays, rather than dropping it in the parent in between
      expect(DDManager.dropElement).toBe(subDrop());
      moveTo(465, 200); // 35/65
      expect(DDManager.dropElement).toBe(sub2Drop);
      moveTo(445, 200); // back on the line: no flip
      expect(DDManager.dropElement).toBe(sub2Drop);
      moveTo(430, 200); // 70/30
      expect(DDManager.dropElement).toBe(subDrop());
    });

    it('drops into a hidden (collapsed) sub-grid as its first widget, which its parent does not push out of the way', () => {
      main.addWidget({x: 6, y: 0, w: 6, h: 4, id: 'g2', subGridOpts: {acceptWidgets: true, children: [{x: 0, y: 0, id: 'j'}]}});
      const g2 = main.engine.nodes.find(n => n.id === 'g2')!, sub2 = g2.subGrid!, sub2Drop = sub2.el.ddElement!.ddDroppable!;
      const cell2Box = box(500, 100, 400, 400);
      vi.spyOn(g2.el!, 'getBoundingClientRect').mockImplementation(() => cell2Box);
      // a hidden grid isn't hit itself, only its cell (eg: the section header)
      (document as unknown as {elementFromPoint: (x: number, y: number) => Element}).elementFromPoint = (x, y) =>
        inside(cellBox, x, y) ? sub.el : inside(cell2Box, x, y) ? g2.el! : inside(mainBox, x, y) ? main.el : document.body;
      (sub2.el as unknown as {checkVisibility: () => boolean}).checkVisibility = () => false; // jsdom has no layout
      delete g2.subGrid; // as an app may do while it's collapsed

      moveTo(150, 40); // out to the parent
      const accepting = (main as unknown as { _acceptingSubGrid(n: GridStackNode, p: object): GridStackNode | undefined })._acceptingSubGrid;
      expect(accepting.call(main, main.engine.nodes.find(n => n.id === 'i')!, {x: 6, y: 0})).toBe(g2);
      moveTo(650, 200); // on its middle
      expect(DDManager.dropElement).toBe(sub2Drop);
      expect(sub2.el.classList.contains('ui-droppable-over')).toBe(true);
      const yOf = (id: string) => sub2.engine.nodes.find(n => n.id === id)?.y;
      expect([yOf('i'), yOf('j')]).toEqual([0, 1]);
      moveTo(150, 40); // out again
      expect(sub2.el.classList.contains('ui-droppable-over')).toBe(false);
      moveTo(650, 200);
      sub2Drop.drop(new MouseEvent('mouseup'));
      expect(item.parentElement).toBe(sub2.el);
      expect([yOf('i'), yOf('j')]).toEqual([0, 1]);
    });

    it('goes into a hidden (collapsed) sub-grid from its middle only, so near its edges it goes in between instead', () => {
      // two collapsed ones stacked, as tall as the widget: some of it is always over one or the other
      const hidden = (y: number, b: DOMRect) => {
        const n = main.addWidget({x: 6, y, w: 6, h: 1, subGridOpts: {acceptWidgets: true}}).gridstackNode!;
        vi.spyOn(n.el!, 'getBoundingClientRect').mockImplementation(() => b);
        (n.subGrid!.el as unknown as {checkVisibility: () => boolean}).checkVisibility = () => false; // jsdom has no layout
        return n;
      };
      const pBox = box(500, 100, 400, 100), sBox = box(500, 200, 400, 100); // middles at y 125-175 and 225-275
      const p = hidden(0, pBox), s = hidden(1, sBox);
      const pDrop = p.subGrid!.el.ddElement!.ddDroppable!, sDrop = s.subGrid!.el.ddElement!.ddDroppable!;
      (document as unknown as {elementFromPoint: (x: number, y: number) => Element}).elementFromPoint = (x, y) =>
        inside(cellBox, x, y) ? sub.el : inside(pBox, x, y) ? p.el! : inside(sBox, x, y) ? s.el! : inside(mainBox, x, y) ? main.el : document.body;

      moveTo(150, 40); // out to the parent
      moveTo(650, 200); // centered on the lower one
      expect(DDManager.dropElement).toBe(sDrop);
      moveTo(650, 160); // center on its top edge (60% of the widget still over it): in between, in the parent
      expect(DDManager.dropElement).toBe(mainDrop());
      moveTo(650, 200);
      moveTo(650, 125); // its top edge to the upper one's bottom edge: in between too, rather than straight in the upper one
      expect(DDManager.dropElement).toBe(mainDrop());
      moveTo(650, 100); // centered on the upper one
      expect(DDManager.dropElement).toBe(pDrop);
    });

    it('moves past a collapsed sub-grid in its parent like any widget, but into it from its middle', () => {
      vi.spyOn(main, 'cellWidth').mockReturnValue(800 / 12);
      vi.spyOn(main, 'getCellHeight').mockReturnValue(100);
      main.update(cell, {h: 1}); // collapsed: 1 row, its middle at y 125-175 while at the top
      cellBox = box(100, 100, 400, 100);
      (sub.el as unknown as {checkVisibility: () => boolean}).checkVisibility = () => false;
      (sub as unknown as { _onStartMoving(...a: unknown[]): void })._onStartMoving(item, new Event('dragstart'), {position: {top: 0, left: 0}}, sub.engine.nodes[0], 66, 100);
      moveTo(150, 40); // into the parent above it
      const g = main.engine.nodes.find(n => n.id === 'g')!, i = main.engine.nodes.find(n => n.id === 'i')!;
      expect([i.y, g.y]).toEqual([0, 1]);
      // the parent's drag handling, the widget drawn there (top relative to the grid)
      const dragTo = (top: number) => {
        vi.spyOn(self().helper!, 'getBoundingClientRect').mockReturnValue(box(150, 100 + top, 100, 100));
        (main as unknown as { _dragOrResize(...a: unknown[]): void })
          ._dragOrResize(item, {type: 'drag', target: item}, {position: {left: 0, top}}, i, 800 / 12, 100);
      };
      dragTo(80); // down onto it: past it
      expect([g.y, i.y]).toEqual([0, 1]);
      dragTo(30); // back up, center on its middle: stay below it (going in)
      expect([g.y, i.y]).toEqual([0, 1]);
      dragTo(-30); // center on its top edge: above it
      expect(g.y).toBe(1);
      expect(i.y).toBeLessThan(1);
    });

    it('goes by the grabbed handle, so a tall widget leaves by its header', () => {
      mainBox = box(100, 0, 800, 500); // room above the sub-grid
      moveTo(150, 80); // 80% of the widget still over the sub-grid
      expect(DDManager.dropElement).toBe(subDrop());
      const content = item.querySelector<HTMLElement>('.grid-stack-item-content')!; // the handle
      vi.spyOn(item, 'getBoundingClientRect').mockReturnValue(box(150, 150, 100, 100));
      vi.spyOn(content, 'getBoundingClientRect').mockReturnValue(box(150, 150, 100, 20));
      const d = dd as unknown as { mouseDownEvent: object, _handleBox?: object, _getHandleBox(): object };
      d.mouseDownEvent = {target: content};
      d._handleBox = d._getHandleBox();
      expect(d._handleBox).toEqual({left: 0, top: 0, width: 100, height: 20});
      moveTo(150, 81); // the handle is out
      expect(DDManager.dropElement).toBe(mainDrop());
    });

    it('grows a small handle to 10% of the widget each way, kept inside it', () => {
      const content = item.querySelector<HTMLElement>('.grid-stack-item-content')!;
      const d = dd as unknown as { mouseDownEvent: object, _getHandleBox(): object | undefined };
      d.mouseDownEvent = {target: content};
      vi.spyOn(item, 'getBoundingClientRect').mockReturnValue(box(0, 0, 200, 400));
      const handleAt = (b: DOMRect) => { vi.spyOn(content, 'getBoundingClientRect').mockReturnValue(b); return d._getHandleBox(); };
      expect(handleAt(box(0, 0, 200, 20))).toEqual({left: 0, top: 0, width: 200, height: 40}); // header: taller, down from the top
      expect(handleAt(box(90, 190, 4, 4))).toEqual({left: 82, top: 172, width: 20, height: 40}); // grip: around its center
      expect(handleAt(box(196, 396, 4, 4))).toEqual({left: 180, top: 360, width: 20, height: 40}); // in the corner: slid back inside
      expect(handleAt(box(0, 0, 0, 0))).toBeUndefined(); // nothing to measure: the whole widget
    });

    it('comes out of a sub-grid on the side its grabbed handle is, not the widget center', () => {
      vi.spyOn(main, 'cellWidth').mockReturnValue(800 / 12);
      vi.spyOn(main, 'getCellHeight').mockReturnValue(100);
      vi.spyOn(sub, 'getCellHeight').mockReturnValue(100);
      main.mode('float');
      main.update(cell, {y: 1, h: 2}); // rows 1-2, center at 2
      cellBox = box(100, 100, 400, 200);
      mainBox = box(100, 0, 800, 500);
      sub.update(item, {w: 6, h: 3});
      (sub as unknown as { _onStartMoving(...a: unknown[]): void })._onStartMoving(item, new Event('dragstart'), {position: {top: 0, left: 0}}, sub.engine.nodes[0], 66, 100);
      dd._handleBox = {left: 0, top: 0, width: 400, height: 60}; // its top 60px
      vi.spyOn(self().helper!, 'getBoundingClientRect').mockReturnValue(box(100, 60, 400, 300)); // center below the sub-grid's, handle above
      self()._checkDropTarget(new MouseEvent('mousemove'));
      const g = main.engine.nodes.find(n => n.id === 'g')!, i = main.engine.nodes.find(n => n.id === 'i')!;
      expect(DDManager.dropElement).toBe(mainDrop());
      expect(i.y).toBeLessThan(g.y!); // above it (by the widget center, it'd be below)
    });

    it('coming out of a sub-grid below or beside it lands there in the parent, not above it (pushed out of the way)', () => {
      vi.spyOn(main, 'cellWidth').mockReturnValue(800 / 12);
      vi.spyOn(main, 'getCellHeight').mockReturnValue(100);
      vi.spyOn(sub, 'getCellHeight').mockReturnValue(100);
      sub.update(item, {h: 2}); // 2 rows, like item 6 in nested.html
      (sub as unknown as { _onStartMoving(...a: unknown[]): void })._onStartMoving(item, new Event('dragstart'), {position: {top: 0, left: 0}}, sub.engine.nodes[0], 66, 100);
      vi.spyOn(self().helper!, 'getBoundingClientRect').mockReturnValue(box(150, 410, 100, 200)); // more than half below it...
      self()._checkDropTarget(new MouseEvent('mousemove'));
      const g = main.engine.nodes.find(n => n.id === 'g')!, i = main.engine.nodes.find(n => n.id === 'i')!;
      expect(DDManager.dropElement).toBe(mainDrop());
      expect([g.y, i.y]).toEqual([0, 4]); // ...yet its top is in its last row: it didn't get pushed (and us float up above it)
    });

    /** the grid's trash (removable), drawn at b */
    const trashAt = (b: DOMRect) => {
      const trashEl = document.getElementById('gs-cont')!.appendChild(document.createElement('div'));
      trashEl.id = 'trash';
      main.opts.removable = '#trash';
      (main as unknown as { _setupRemoveDrop(): void })._setupRemoveDrop();
      vi.spyOn(trashEl, 'getBoundingClientRect').mockImplementation(() => b);
      const find = document.elementFromPoint;
      (document as unknown as {elementFromPoint: (x: number, y: number) => Element}).elementFromPoint = (x, y) => inside(b, x, y) ? trashEl : find(x, y);
      return trashEl.ddElement!.ddDroppable!;
    };
    const removing = () => item.classList.contains('grid-stack-item-removing');

    it('goes in and out of a trash by the item shape too', () => {
      const trash = trashAt(box(1000, 100, 200, 200)); // right of the grid
      moveTo(940, 150); // 40% over it
      expect(DDManager.dropElement).toBeUndefined();
      moveTo(960, 150); // 60%
      expect([DDManager.dropElement, removing()]).toEqual([trash, true]);
      moveTo(945, 150); // 45%: still enough to stay (not flicker on its edge)
      expect(DDManager.dropElement).toBe(trash);
      moveTo(935, 150); // 35%: out soon after, unlike a grid
      expect([DDManager.dropElement, removing()]).toEqual([undefined, false]);
      moveTo(945, 150); // 45%: not back in yet
      expect(DDManager.dropElement).toBeUndefined();
    });

    it('goes into a trash drawn over the grid (a bar fixed at the bottom), and back into the grid', () => {
      const trash = trashAt(box(100, 400, 800, 100)); // over the grid's bottom
      moveTo(600, 200); // out of our sub-grid into the parent
      expect(DDManager.dropElement).toBe(mainDrop());
      moveTo(600, 420); // 80% over the bar (and still all over the grid)
      expect([DDManager.dropElement, removing()]).toEqual([trash, true]);
      moveTo(600, 300); // back up
      expect([DDManager.dropElement, removing()]).toEqual([mainDrop(), false]);
    });

    it('goes right into a sub-grid made on the fly (subGridDynamic), and out of it by the item shape', async () => {
      mainBox = box(100, 100, 800, 600); // room below the nest
      const pEl = main.addWidget({x: 6, y: 0, w: 6, h: 4, id: 'p'}); // what we paused over to nest in
      const pBox = box(500, 100, 400, 400);
      vi.spyOn(pEl, 'getBoundingClientRect').mockImplementation(() => pBox);
      const node = item.gridstackNode!;
      node._moving = true;
      node._event = new MouseEvent('mousemove');
      const temp = main.makeSubGrid(pEl, undefined, node);
      const find = document.elementFromPoint;
      (document as unknown as {elementFromPoint: (x: number, y: number) => Element}).elementFromPoint = (x, y) => inside(pBox, x, y) ? temp.el : find(x, y);
      await new Promise(r => setTimeout(r));
      expect(DDManager.dropElement).toBe(temp.el.ddElement!.ddDroppable); // without waiting to be mostly over it

      moveTo(600, 430); // 70% over it
      expect(DDManager.dropElement).toBe(temp.el.ddElement!.ddDroppable);
      moveTo(600, 470); // 30%: out to the parent, which un-nests it
      expect(DDManager.dropElement).toBe(mainDrop());
      expect(temp.el.isConnected).toBe(false);
      expect(main.engine.nodes.find(n => n.id === 'p')?.subGrid).toBeUndefined();
    });

    it('leaves to nowhere if the parent grid will not take it, and back once mostly over the sub-grid', () => {
      main.opts.acceptWidgets = false;
      moveTo(150, 40);
      expect(DDManager.dropElement).toBeUndefined();
      moveTo(150, 60); // 60% back
      expect(DDManager.dropElement).toBeUndefined();
      moveTo(150, 80); // 80%
      expect(DDManager.dropElement).toBe(subDrop());
    });

    /** a web component in the given parent holding a grid in its shadow root, drawn at b (elementFromPoint() only finds its host) */
    const shadowGrid = (parent: HTMLElement, b: DOMRect) => {
      const host = parent.appendChild(document.createElement('div'));
      const root = host.attachShadow({mode: 'open'});
      root.innerHTML = '<div><div class="grid-stack"></div></div>';
      const grid = GridStack.init({acceptWidgets: true}, root.querySelector('.grid-stack') as HTMLElement);
      vi.spyOn(grid.el, 'getBoundingClientRect').mockImplementation(() => b);
      (root as unknown as {elementFromPoint: (x: number, y: number) => Element}).elementFromPoint = (x, y) => inside(b, x, y) ? grid.el : host;
      const find = document.elementFromPoint;
      (document as unknown as {elementFromPoint: (x: number, y: number) => Element}).elementFromPoint = (x, y) => inside(b, x, y) ? host : find(x, y);
      return grid.el.ddElement!.ddDroppable!;
    };

    it('finds a grid inside a web component (shadow DOM)', () => {
      mainBox = box(100, 100, 400, 400);
      const shadowDrop = shadowGrid(document.getElementById('gs-cont')!, box(500, 100, 400, 400));
      moveTo(470, 200); // 70% over it
      expect(DDManager.dropElement).toBe(shadowDrop);
    });

    it('a grid inside a web component widget is a sub-grid of its parent (in and out of it like the others)', () => {
      const wc = main.addWidget({x: 6, y: 0, w: 6, h: 2, id: 'wc'});
      const shadowDrop = shadowGrid(wc.querySelector('.grid-stack-item-content')!, box(500, 100, 400, 200));
      moveTo(600, 400); // out of our sub-grid, in the parent below the web component
      expect(DDManager.dropElement).toBe(mainDrop());
      moveTo(600, 230); // 70%, not enough for a sub-grid
      expect(DDManager.dropElement).toBe(mainDrop());
      moveTo(600, 220); // 80%
      expect(DDManager.dropElement).toBe(shadowDrop);
      moveTo(600, 260); // 40%: out to its parent
      expect(DDManager.dropElement).toBe(mainDrop());
    });
  });

  describe('2718 re-loading a saved layout at a small breakpoint >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackEmptyHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });

    const pos = (id: string) => { const n = grid.engine.nodes.find(n => n.id === id)!; return `${n.x},${n.y} w${n.w}`; };

    it('keeps the widths you resized to (the issue steps: resize, save, load)', () => {
      grid = GridStack.init({column: 12, cellHeight: 50, children: [
        {id: 'a', x: 0, y: 0, w: 4, h: 2},
        {id: 'b', x: 4, y: 0, w: 4, h: 2},
      ]});
      grid.column(4);                                   // what a columnOpts breakpoint does
      expect(pos('b')).toBe('1,0 w1');
      grid.update(grid.engine.nodes.find(n => n.id === 'b')!.el!, {w: 2});
      const saved = grid.save(false) as GridStackWidget[]; // hands back the 12 column layout
      expect(saved.find(w => w.id === 'b')!.w).toBe(6);

      grid.load(saved);
      // used to apply the 12 column values as is, clamped to fit: b came back w:4 (full width) below a
      expect(pos('a')).toBe('0,0 w1');
      expect(pos('b')).toBe('1,0 w2');

      grid.column(12);
      expect(pos('a')).toBe('0,0 w4');
      expect(pos('b')).toBe('4,0 w6');
    });

    it('a first load at a breakpoint and a re-load agree', () => {
      const children = (): GridStackWidget[] => [
        {id: 'a', x: 0, y: 0, w: 3, h: 2},
        {id: 'b', x: 3, y: 0, w: 6, h: 2}, // only reaches 9 of our 12 columns
      ];
      // window wide breakpoint so it applies in jsdom (no layout): we start at 4 columns
      grid = GridStack.init({cellHeight: 50, columnOpts: {breakpointForWindow: true, breakpoints: [{w: 10000, c: 4}]}, children: children()});
      expect(grid.getColumn()).toBe(4);
      const first = `${pos('a')} | ${pos('b')}`;
      expect(first).toBe('0,0 w1 | 1,0 w2'); // scaled from 12, not from the 9 the items reach

      grid.load(grid.save(false) as GridStackWidget[]);
      expect(`${pos('a')} | ${pos('b')}`).toBe(first);
    });

    it('a layout first loaded at 1 column comes back when widening out (#2235)', () => {
      const children = (): GridStackWidget[] => [
        {id: '0', x: 0, y: 0}, {id: '1', x: 0, y: 1}, {id: '2', x: 1, y: 0},
        {id: 'sub0', x: 2, y: 0, w: 2, h: 3}, {id: 'sub1', x: 4, y: 0, h: 2}, // only reaches 5 of our 12 columns
      ];
      grid = GridStack.init({cellHeight: 50, columnOpts: {breakpointForWindow: true, breakpoints: [{w: 10000, c: 1}]}, children: children()});
      expect(grid.getColumn()).toBe(1);
      grid.column(12); // what widening out of the breakpoint does
      // used to cache the layout as 5 columns wide and scale that up to 12: sub0 came back at x:5 w:5
      const all = grid.engine.nodes.map(n => `${n.id}@${n.x},${n.y}w${n.w}`).sort().join(' ');
      expect(all).toBe('0@0,0w1 1@0,1w1 2@1,0w1 sub0@2,0w2 sub1@4,0w1');
    });

    it('does not touch the caller items', () => {
      grid = GridStack.init({column: 12, cellHeight: 50, children: [{id: 'a', x: 0, y: 0, w: 6, h: 2}, {id: 'b', x: 6, y: 0, w: 6, h: 2}]});
      grid.column(4);
      const saved = grid.save(false) as GridStackWidget[];
      const copy = JSON.stringify(saved.map(w => [w.x, w.y, w.w]));
      grid.load(saved);
      expect(JSON.stringify(saved.map(w => [w.x, w.y, w.w]))).toBe(copy);
    });
  });

  describe('3192 items in the DOM loaded at a breakpoint >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackEmptyHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });

    // the issue: 12 items side by side, page refreshed while at the 6 column breakpoint
    const items = (): GridStackWidget[] => Array.from({length: 12}, (_, i) => ({id: String(i), x: i, y: 0, w: 1, h: 1}));
    const columnOpts = (layout: ColumnOptions = 'compact') => ({breakpointForWindow: true, breakpoints: [{w: 10000, c: 6, layout}]});
    const layout = () => grid.engine.nodes.map(n => `${n.id}@${n.x},${n.y}`).sort((a, b) => parseInt(a) - parseInt(b)).join(' ');
    const gridEl = () => document.querySelector('#gs-cont .grid-stack') as HTMLElement;
    const fromDOM = (html = items().map(w => `<div class="grid-stack-item" gs-id="${w.id}" gs-x="${w.x}" gs-y="${w.y}"><div class="grid-stack-item-content"></div></div>`).join(''), opts: GridStackOptions = {}) => {
      gridEl().innerHTML = html;
      return GridStack.init({cellHeight: 50, columnOpts: columnOpts(), ...opts}, gridEl());
    };
    const twoRows = '0@0,0 1@1,0 2@2,0 3@3,0 4@4,0 5@5,0 6@0,1 7@1,1 8@2,1 9@3,1 10@4,1 11@5,1';

    (['compact', 'list', 'moveScale'] as ColumnOptions[]).forEach(bkLayout => {
      it(`children and DOM items both get the '${bkLayout}' breakpoint layout`, () => {
        grid = GridStack.init({cellHeight: 50, columnOpts: columnOpts(bkLayout), children: items()});
        expect(grid.getColumn()).toBe(6);
        const expected = layout();
        // 'compact'/'list' used to be re-flowed 12 wide then clamped to 6: one per row down the last column (since 14.2.0)
        if (bkLayout !== 'moveScale') expect(expected).toBe(twoRows);
        grid.destroy(false); // keep the grid element, then init it again from items in the DOM
        grid = fromDOM(undefined, {columnOpts: columnOpts(bkLayout)});
        // used to read each one's 12 column x into our 6 columns, regardless of the breakpoint layout
        expect(layout()).toBe(expected);
      });
    });

    it('scales back up to the DOM layout when widening out', () => {
      grid = fromDOM();
      grid.column(12); // what widening out of the breakpoint does
      expect(layout()).toBe(items().map(w => `${w.id}@${w.x},0`).join(' '));
    });

    it('leaves items that fit alone', () => {
      grid = fromDOM('<div class="grid-stack-item" gs-id="a" gs-x="4" gs-y="1" gs-w="2"><div class="grid-stack-item-content"></div></div>', {float: true});
      expect(layout()).toBe('a@4,1');
      grid.column(12);
      expect(layout()).toBe('a@8,1'); // no cached 12 column layout to go back to: scaled up
    });
  });

  describe('3173 update() called on the parent grid for a nested item >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackEmptyHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });

    // sub-grid events go to the top grid, so a handler there typically calls update() on it, for a nested item
    const nested = () => {
      grid = GridStack.init({cellHeight: 50, float: true, children: [
        {id: 'host', x: 0, y: 0, w: 6, h: 4, subGridOpts: {column: 6, cellHeight: 50, float: true, children: [
          {id: 's1', x: 0, y: 0, w: 1, h: 2},
          {id: 's2', x: 2, y: 0, w: 1, h: 2},
        ]}},
      ]});
      const sub = grid.engine.nodes.find(n => n.id === 'host')!.subGrid!;
      const find = (id: string) => sub.engine.nodes.find(n => n.id === id)!;
      return {sub, find};
    };

    it('lets the owning grid do it, so the update is ended (no stale drag baseline)', () => {
      const {sub, find} = nested();
      const s2 = find('s2');
      grid.update(s2.el!, {x: 4, h: 1});
      expect(`${s2.x},${s2.y} ${s2.w}x${s2.h}`).toBe('4,0 1x1');
      // the parent's engine began the update but its endUpdate() only looks at its own nodes: the item stayed
      // _updating with its pre-update _orig, which the next drag (or Esc) then snapped it back to
      expect(s2._updating).toBeUndefined();
      expect(s2._orig).toBeUndefined();
      sub.engine.beginUpdate(s2); // what a drag start does: the baseline is now the updated spot
      expect(s2._orig).toEqual({x: 4, y: 0, w: 1, h: 1});
      sub.engine.endUpdate();
    });

    it('collides with the nested grid items, not the parent ones', () => {
      const {find} = nested();
      grid.update(find('s2').el!, {x: 0});
      expect(`${find('s2').x},${find('s2').y}`).toBe('0,0');
      expect(find('s1').y).toBe(2); // pushed down out of the way, within the sub-grid
    });
  });

  describe('2388 resizing at the bottom of a scrolled grid >', () => {
    const mouse = (type: string, x: number, y: number, target: EventTarget = document) => {
      target.dispatchEvent(new MouseEvent(type, {bubbles: true, cancelable: true, button: 0, clientX: x, clientY: y}));
    };
    const origRect = Element.prototype.getBoundingClientRect;
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackEmptyHTML);
    });
    afterEach(() => {
      Element.prototype.getBoundingClientRect = origRect;
      document.body.removeChild(document.getElementById('gs-cont')!);
    });

    it('does not shrink the grid (which would clamp the scroll position and collapse the item) until resizestop', () => {
      grid = GridStack.init({cellHeight: 80, column: 12, children: [{id: 'A', x: 0, y: 0, w: 4, h: 2}, {id: 'Z', x: 0, y: 2, w: 12, h: 8}]});
      const Z = findEl('Z');
      // jsdom has no layout: Z is 8 rows tall below 2 rows
      Element.prototype.getBoundingClientRect = function(this: Element) {
        const probe = (this as HTMLElement).style?.zIndex === '-999999'; // Utils.getValuesFromTransformedElement() 1000px probe: no scale
        const r = probe ? {top: 0, height: 1000} : this === Z ? {top: 160, height: 640} : {top: 0, height: 800};
        const w = probe ? 1000 : 960;
        return {x: 0, y: r.top, left: 0, top: r.top, right: w, bottom: r.top + r.height, width: w, height: r.height, toJSON: () => ({})} as DOMRect;
      };
      const rows = () => Number(grid.el.getAttribute('gs-current-row'));
      expect(rows()).toBe(10);

      const handle = Z.querySelector('.ui-resizable-se')!;
      mouse('mousedown', 900, 795, handle);
      mouse('mousemove', 900, 790);
      mouse('mousemove', 900, 795 - 170); // ~2 rows up
      expect(Z.gridstackNode!.h).toBe(6);
      expect(rows()).toBe(10); // still as tall: shrinking now would make the browser clamp scrollTop under the mouse

      mouse('mouseup', 900, 795 - 170);
      expect(Z.gridstackNode!.h).toBe(6);
      expect(rows()).toBe(8); // now we shrink
    });
  });

  describe("2945 flickering scrollbar with cellHeight:'auto' >", () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackEmptyHTML);
    });
    afterEach(() => {
      vi.restoreAllMocks();
      document.body.removeChild(document.getElementById('gs-cont'));
    });

    /** feed cellWidth() a width we control, the way a v-scrollbar appearing/disappearing would */
    const widthControl = (grid: GridStack) => {
      const box = {w: 1200};
      vi.spyOn(grid as unknown as {_widthOrContainer: () => number}, '_widthOrContainer')
        .mockImplementation(() => box.w);
      return box;
    };

    it('settles instead of feeding the loop when width only bounces by a scrollbar', () => {
      vi.spyOn(Utils, 'scrollbarWidth').mockReturnValue(15);
      grid = GridStack.init({cellHeight: 'auto', column: 12, margin: 0,
        children: [{x: 0, y: 0, w: 1, h: 1}]});
      const box = widthControl(grid);

      const heights: number[] = [];
      // 1200 <-> 1185 is exactly one scrollbar of difference
      for (let i = 0; i < 8; i++) {
        box.w = i % 2 === 0 ? 1200 : 1185;
        grid.cellHeight();
        heights.push(grid.opts.cellHeight as number);
      }
      // after the first bounce it stops alternating
      expect(new Set(heights.slice(2)).size).toBe(1);
    });

    it('still follows a genuine resize (bigger than a scrollbar)', () => {
      vi.spyOn(Utils, 'scrollbarWidth').mockReturnValue(15);
      grid = GridStack.init({cellHeight: 'auto', column: 12, margin: 0,
        children: [{x: 0, y: 0, w: 1, h: 1}]});
      const box = widthControl(grid);

      const heights: number[] = [];
      for (const w of [1200, 600, 1200, 600]) {
        box.w = w;
        grid.cellHeight();
        heights.push(grid.opts.cellHeight as number);
      }
      expect(heights).toEqual([100, 50, 100, 50]); // must NOT be frozen
    });

    it('a slow genuine widen (steps smaller than a scrollbar) still ends square', () => {
      vi.spyOn(Utils, 'scrollbarWidth').mockReturnValue(15);
      grid = GridStack.init({cellHeight: 'auto', column: 12, margin: 0,
        children: [{x: 0, y: 0, w: 1, h: 1}]});
      const box = widthControl(grid);
      for (let w = 1104; w <= 1200; w += 8) { box.w = w; grid.cellHeight(); } // window drag, 8px per throttle tick
      expect(grid.opts.cellHeight).toBe(100);
    });
  });

  describe('2575 transform scale (see e2e/transform-scale-drop.spec.ts for the drag itself) >', () => {
    afterEach(() => {
      document.getElementById('gs-cont')?.remove();
    });

    it('a probe that can measure nothing yields identity, never Infinity', () => {
      const attached = document.createElement('div');
      document.body.appendChild(attached);
      const detached = document.createElement('div'); // like a hidden (collapsed) sub-grid we may now measure

      for (const el of [attached, detached]) {
        const t = Utils.getValuesFromTransformedElement(el);
        // 1/0 used to give Infinity here, which multiplied into every drag coordinate:
        // 'Infinity px' left/top and Infinity cell positions
        expect(Number.isFinite(t.xScale)).toBe(true);
        expect(Number.isFinite(t.yScale)).toBe(true);
        expect(t.xScale).toBe(1);
        expect(t.yScale).toBe(1);
      }
      attached.remove();
    });
  });

  describe("2235 nested column:'auto' layout lost loading at 1 column >", () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin',
        '<div style="width: 1200px; height: 600px" id="gs-cont"><div class="grid-stack"></div></div>');
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });

    const items = (): GridStackWidget[] => [
      {id: 'a', x: 0, y: 0, w: 4, h: 4},
      {id: 'sub', x: 4, y: 0, w: 8, h: 4, subGridOpts: {column: 'auto', children: [
        {id: 's1', x: 0, y: 0, w: 2, h: 2},
        {id: 's2', x: 2, y: 0, w: 2, h: 2},
      ]}},
    ];
    const sub = () => grid.engine.nodes.find(n => n.id === 'sub')!.subGrid!;
    const inner = () => sub().engine.nodes.map(n => `${n.id}@${n.x},${n.y}w${n.w}`).join(' ');

    it('the sub-grid follows the parent back out of 1 column', () => {
      grid = GridStack.init({column: 12, cellHeight: 50});
      grid.column(1);                 // the breakpoint already applied before we load (page refresh)
      grid.load(items());

      expect(sub().getColumn()).toBe(1);
      expect(inner()).toBe('s1@0,0w1 s2@0,2w1'); // squashed, as expected down here

      grid.column(12);                // resize back out of mobile

      // the only thing that synced an 'auto' sub-grid was onResize(), which early-outs when our
      // PIXEL width hasn't changed - so the sub-grid used to stay at 1 column forever
      expect(sub().getColumn()).toBe(8);
      expect(inner()).toBe('s1@0,0w2 s2@2,0w2');
    });

    it('matches loading at 12 and round-tripping through 1', () => {
      grid = GridStack.init({column: 12, cellHeight: 50});
      grid.load(items());
      const loaded = inner();
      expect(sub().getColumn()).toBe(8);

      grid.column(1);
      expect(sub().getColumn()).toBe(1);
      grid.column(12);

      expect(sub().getColumn()).toBe(8);
      expect(inner()).toBe(loaded);
    });

    it('leaves an explicit sub-grid column alone', () => {
      grid = GridStack.init({column: 12, cellHeight: 50});
      grid.column(1);
      grid.load([
        {id: 'sub', x: 0, y: 0, w: 8, h: 4, subGridOpts: {column: 4, children: [
          {id: 's1', x: 0, y: 0, w: 2, h: 2},
        ]}},
      ]);
      expect(sub().getColumn()).toBe(4);
      grid.column(12);
      expect(sub().getColumn()).toBe(4); // not auto - must not be touched
    });
  });

  describe('3198 drop a tall item into a shorter grid >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackEmptyHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });

    /** the external item being dragged in, not part of any grid */
    const makeDragged = (h: number, minH?: number): GridItemHTMLElement => {
      const el = document.createElement('div');
      el.className = 'grid-stack-item';
      el.setAttribute('gs-w', '1');
      el.setAttribute('gs-h', String(h));
      if (minH) el.setAttribute('gs-min-h', String(minH));
      return el as GridItemHTMLElement;
    };
    const accepts = (el: GridItemHTMLElement): boolean =>
      !!(grid.el as GridHTMLElement).ddElement?.ddDroppable?.accept(el);

    it('accepts an item taller than maxRow (it gets clamped on insert)', () => {
      grid = GridStack.init({maxRow: 2, cellHeight: 50, acceptWidgets: true});
      expect(accepts(makeDragged(1))).toBe(true);  // shorter: always worked
      expect(accepts(makeDragged(2))).toBe(true);  // exact fit: always worked
      expect(accepts(makeDragged(4))).toBe(true);  // #3198: used to be refused outright
    });

    it('still refuses when there is genuinely no room', () => {
      grid = GridStack.init({maxRow: 2, cellHeight: 50, column: 1, acceptWidgets: true, children: [
        {id: 'full', x: 0, y: 0, w: 1, h: 2},
      ]});
      expect(accepts(makeDragged(1))).toBe(false); // grid is completely full
    });

    it('still refuses when minH alone cannot fit', () => {
      grid = GridStack.init({maxRow: 2, cellHeight: 50, acceptWidgets: true});
      // can't clamp below minH, so this one really doesn't fit
      expect(accepts(makeDragged(4, 3))).toBe(false);
    });
  });
});
