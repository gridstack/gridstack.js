import { test, expect, Page } from '@playwright/test';
import path from 'node:path';

// #2575 dropping into a grid under a css transform scale lands where the dragged item is
const cellHeight = 70;

/** two 12 column grids, each under its own (optional) css transform */
async function setup(page: Page, wrap1: string, wrap2: string) {
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.setContent(`<style>
    body { margin: 0; padding: 20px; }
    .wrap { width: 1000px; transform-origin: 0 0; margin-bottom: 40px; }
    .grid-stack { background: #eee; }
    .grid-stack-item-content { background: lightblue; }
  </style>
  <div class="wrap" style="transform: ${wrap1}"><div id="g1" class="grid-stack"></div></div>
  <div class="wrap" style="transform: ${wrap2}"><div id="g2" class="grid-stack"></div></div>`);
  await page.addStyleTag({ path: path.resolve('dist/gridstack.css') });
  await page.addScriptTag({ path: path.resolve('dist/gridstack-all.js') });
  await page.evaluate((cellHeight) => {
    const w = window as any;
    const opts = { column: 12, cellHeight, row: 3, float: true, acceptWidgets: true, animate: false }; // fixed rows: don't grow (and push the other grid away) as we drag past
    w.grids = [w.GridStack.init(opts, '#g1'), w.GridStack.init(opts, '#g2')];
    w.grids[0].load([{ id: 'a', x: 0, y: 0, w: 1, h: 1 }]);
  }, cellHeight);
}

const saved = (page: Page) => page.evaluate(() => (window as any).grids.map((g: any) => g.save(false).map((n: any) => `${n.id}@${n.x},${n.y}`).join(' ')));

/** grab 'a' at its center and return where to put the mouse so the item's top-left lands on a cell of the given grid */
async function grab(page: Page) {
  const a = (await page.locator('[gs-id="a"]').boundingBox())!;
  const gx = a.x + a.width / 2, gy = a.y + a.height / 2;
  await page.mouse.move(gx, gy);
  await page.mouse.down();
  await page.mouse.move(gx + 10, gy + 5, { steps: 5 });
  return async (grid: string, x: number, y: number) => {
    const g = (await page.locator(grid).boundingBox())!;
    const scaleY = g.height / await page.locator(grid).evaluate(el => (el as HTMLElement).offsetHeight);
    return { x: g.x + x * g.width / 12 + (gx - a.x), y: g.y + y * cellHeight * scaleY + (gy - a.y) };
  };
}

test('non uniform scale: dragged out to the page then into a grid, drops on the cell under the item', async ({ page }) => {
  await setup(page, 'scale(0.5, 1)', 'scale(0.5, 1)');
  const cell = await grab(page);
  const out = await cell('#g1', 4, -2); // above the grid
  await page.mouse.move(out.x, out.y, { steps: 10 });
  await expect(page.locator('.grid-stack-placeholder')).toHaveCount(0);
  const to = await cell('#g2', 8, 1);
  await page.mouse.move(to.x, to.y, { steps: 20 });
  await page.mouse.up();
  expect(await saved(page)).toEqual(['', 'a@8,1']); // used to swap the x/y scales: a@4,2
});

test('target grid under a different scale than the source grid', async ({ page }) => {
  await setup(page, 'none', 'scale(0.5)');
  const cell = await grab(page);
  const to = await cell('#g2', 9, 1);
  await page.mouse.move(to.x, to.y, { steps: 20 });
  await page.mouse.up();
  expect(await saved(page)).toEqual(['', 'a@9,1']); // measured the source grid's scale (1): a@4,0
});

test('releasing right as it enters a scaled grid', async ({ page }) => {
  await setup(page, 'scale(0.5)', 'scale(0.5)');
  const cell = await grab(page);
  const to = await cell('#g2', 9, 0);
  await page.mouse.move(to.x, to.y, { steps: 1 }); // a single move in, no follow-up
  await page.mouse.up();
  expect(await saved(page)).toEqual(['', 'a@9,0']); // first cell came from unscaled px: a@4,0
});
