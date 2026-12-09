import { test, expect, Page } from '@playwright/test';
import path from 'node:path';

// #3474 a framework wrapper re-render calls updateOptions() (and so load(children)) with the layout it had
// before the gesture started. That must not overwrite the item being resized/dragged.
const stale = [{ id: 'a', x: 0, y: 0, w: 2, h: 1 }, { id: 'b', x: 2, y: 0, w: 2, h: 1 }];

async function setup(page: Page) {
  await page.setViewportSize({ width: 1000, height: 800 });
  await page.setContent(`<style>
    body { margin: 0; padding: 30px; }
    .grid-stack { width: 600px; background: #eee; }
    .grid-stack-item-content { background: lightblue; }
  </style><div class="grid-stack"></div>`);
  await page.addStyleTag({ path: path.resolve('dist/gridstack.css') });
  await page.addScriptTag({ path: path.resolve('dist/gridstack-all.js') });
  await page.evaluate((children) => {
    // GridStack emits a CustomEvent named dragstart, not an HTML5 DragEvent.
    // Keep Playwright's native-drag detector from waiting for a nonexistent native drag.
    window.addEventListener('dragstart', event => {
      if (event instanceof CustomEvent) event.stopImmediatePropagation();
    }, true);
    const w = window as any;
    w.grid = w.GridStack.init({ column: 6, cellHeight: 100, margin: 0, animate: false, children: structuredClone(children) });
  }, stale);
}

const nodes = (page: Page) => page.evaluate(() => (window as any).grid.engine.nodes
  .map((n: any) => ({ id: n.id, x: n.x, y: n.y, w: n.w, h: n.h })).sort((a: any, b: any) => a.id < b.id ? -1 : 1));

const overlap = (n: { x: number, y: number, w: number, h: number }[]) =>
  n[0].x < n[1].x + n[1].w && n[1].x < n[0].x + n[0].w && n[0].y < n[1].y + n[1].h && n[1].y < n[0].y + n[0].h;

const rerender = (page: Page) => page.evaluate((children) => {
  (window as any).grid.updateOptions({ class: 'v2', children: structuredClone(children) });
}, stale);

test('resize: updateOptions(children) mid gesture keeps the resized item size', async ({ page }) => {
  await setup(page);
  const a = page.locator('[gs-id="a"]');
  const box = (await a.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2); // hover shows the handle
  const handle = a.locator('.ui-resizable-se');
  const hb = (await handle.boundingBox())!;
  await page.mouse.move(hb.x + hb.width / 2, hb.y + hb.height / 2);
  await page.mouse.down();
  await page.mouse.move(hb.x + 100, hb.y + hb.height / 2, { steps: 10 });
  await expect.poll(async () => (await nodes(page))[0].w).toBe(3);
  const during = await nodes(page);

  await rerender(page);
  const now = await nodes(page);
  expect(now[0]).toEqual(during[0]);
  expect(overlap(now)).toBe(false);

  await page.mouse.move(hb.x + 105, hb.y + hb.height / 2, { steps: 2 });
  await page.mouse.up();
  const after = await nodes(page);
  expect(after[0]).toEqual({ id: 'a', x: 0, y: 0, w: 3, h: 1 });
  expect(overlap(after)).toBe(false); // b got pushed out of the way
});

test('drag: updateOptions(children) mid gesture keeps the dragged item position', async ({ page }) => {
  await setup(page);
  const a = page.locator('[gs-id="a"]');
  const box = (await a.boundingBox())!;
  await page.mouse.move(box.x + 50, box.y + 50);
  await page.mouse.down();
  await page.mouse.move(box.x + 60, box.y + 60, { steps: 5 });
  await page.mouse.move(box.x + 350, box.y + 60, { steps: 20 }); // a moves to x=3, b gets out of the way
  await expect.poll(async () => (await nodes(page))[0].x).toBe(3);
  const during = await nodes(page);

  await rerender(page);
  const now = await nodes(page);
  expect(now[0]).toEqual(during[0]);
  expect(overlap(now)).toBe(false);

  await page.mouse.move(box.x + 352, box.y + 60, { steps: 2 });
  await page.mouse.up();
  const after = await nodes(page);
  expect(after[0]).toMatchObject({ id: 'a', x: 3, w: 2 });
  expect(overlap(after)).toBe(false);
  expect(await page.evaluate(() => (window as any).grid.engine.nodes.some((n: any) => n._moving || n._resizing))).toBe(false);
});
