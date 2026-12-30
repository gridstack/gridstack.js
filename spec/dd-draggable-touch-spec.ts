/**
 * #2666 - touch drag listener lifetime + iOS visible-viewport clipping
 */
import { Utils } from '../src/utils';

// force the touch code path (jsdom has no ontouchstart so isTouch is false by default)
vi.mock('../src/dd-touch', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../src/dd-touch')>();
  return { ...actual, isTouch: true };
});

describe('2666 touch drag >', () => {
  'use strict';

  it('un-binds the touch handlers it bound, on the same element', async () => {
    const { DDDraggable } = await import('../src/dd-draggable');
    const el = document.createElement('div');
    el.className = 'grid-stack-item';
    document.body.appendChild(el);

    const added: [string, unknown, unknown][] = [];
    const removed: [string, unknown, unknown][] = [];
    const origAdd = el.addEventListener.bind(el);
    const origRemove = el.removeEventListener.bind(el);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    el.addEventListener = ((t: string, f: any, o: any) => { added.push([t, f, o]); return origAdd(t, f, o); }) as any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    el.removeEventListener = ((t: string, f: any, o: any) => { removed.push([t, f, o]); return origRemove(t, f, o); }) as any;

    const dd = new DDDraggable(el, {});
    const down = new MouseEvent('mousedown', { button: 0, bubbles: true });
    Object.defineProperty(down, 'currentTarget', { value: el });
    Object.defineProperty(down, 'target', { value: el });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (dd as any)._mouseDown(down);

    const touchAdds = added.filter(([t]) => t.startsWith('touch') && t !== 'touchstart');
    expect(touchAdds.length).toBe(3); // touchmove, touchend, touchcancel

    // _mouseUp is a *document* handler, so its currentTarget is not `el` - it must still clean up `el`
    const up = new MouseEvent('mouseup', { bubbles: true });
    Object.defineProperty(up, 'currentTarget', { value: document });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (dd as any)._mouseUp(up);

    for (const [type, fn, opt] of touchAdds) {
      const match = removed.find(([t, f, o]) => t === type && f === fn && !!o === !!opt);
      expect(match, `${type} listener was never removed from the element it was added to`).toBeTruthy();
    }

    dd.destroy();
    document.body.removeChild(el);
  });

  it('touchDelay: drag waits only if the grid scrolls, resize never, options override (#3490)', async () => {
    const { GridStack } = await import('../src/gridstack');
    const { DDTouch, cancelPendingTouchDrag } = await import('../src/dd-touch');
    const down = vi.spyOn(Utils, 'simulateMouseEvent').mockImplementation(() => {});
    vi.useFakeTimers();
    document.body.insertAdjacentHTML('afterbegin', '<div class="grid-stack"></div>');
    /** touch the element and return true if the drag/resize started right away */
    const startsNow = (target: Element): boolean => {
      down.mockClear();
      const e = new Event('touchstart', { cancelable: true }) as Event & { touches: unknown[], changedTouches: unknown[] };
      e.touches = e.changedTouches = [{ clientX: 5, clientY: 5, target }];
      target.dispatchEvent(e);
      const now = down.mock.calls.some(([, type]) => type === 'mousedown');
      cancelPendingTouchDrag(); // reset for the next touch
      DDTouch.touchHandled = false;
      return now;
    };
    try {
      const item = () => grid.el.querySelector('.grid-stack-item-content')!;
      const handle = () => grid.el.querySelector('.ui-resizable-se')!;
      // nothing scrolls (jsdom has no layout): neither waits
      let grid = GridStack.init({ children: [{ content: 'a' }] });
      expect(startsNow(item())).toBe(true);
      expect(startsNow(handle())).toBe(true);
      // a button inside is left to the browser, so its tap still works and touch isn't left 'handled'
      grid.el.querySelector('.grid-stack-item-content')!.insertAdjacentHTML('beforeend', '<button>b</button>');
      const startsOnButton = startsNow(grid.el.querySelector('button')!);
      expect(startsOnButton).toBe(false);
      expect(DDTouch.touchDelayTimer).toBeFalsy();
      // page scrolls: drag waits (so a swipe scrolls), resize still doesn't
      const scroll = vi.spyOn(Element.prototype, 'scrollHeight', 'get').mockReturnValue(1000);
      expect(startsNow(item())).toBe(false);
      expect(startsNow(handle())).toBe(true);
      grid.destroy(false);

      // explicit options always win over the scroll check
      grid = GridStack.init({ draggable: { touchDelay: 0 }, resizable: { touchDelay: 100 }, children: [{ content: 'a' }] });
      expect(startsNow(item())).toBe(true);
      expect(startsNow(handle())).toBe(false);
      scroll.mockRestore();
      grid.destroy(false);

      grid = GridStack.init({ draggable: { touchDelay: 100 }, children: [{ content: 'a' }] });
      expect(startsNow(item())).toBe(false); // waits even though nothing scrolls
      grid.destroy();
    } finally {
      document.querySelector('.grid-stack')?.remove();
      vi.useRealTimers();
      down.mockRestore();
    }
  });

  it('getVisibleViewport() uses visualViewport (iOS bars/pinch-zoom) with innerHeight fallback', () => {
    const orig = window.visualViewport;
    Object.defineProperty(window, 'visualViewport', { value: { offsetTop: 30, height: 500 }, configurable: true });
    expect(Utils.getVisibleViewport()).toEqual({ top: 30, bottom: 530 });

    Object.defineProperty(window, 'visualViewport', { value: undefined, configurable: true });
    expect(Utils.getVisibleViewport()).toEqual({ top: 0, bottom: window.innerHeight });

    Object.defineProperty(window, 'visualViewport', { value: orig, configurable: true });
  });
});
