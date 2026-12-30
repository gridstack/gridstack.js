import { GridItemHTMLElement, GridStack, GridStackNode, GridStackOptions, GridStackWidget } from '../src/gridstack';
import { Utils } from '../src/utils';

describe('gridstack >', () => {
  'use strict';

  let grid: GridStack;
  let grids: GridStack[];
  let find = function(id: string): GridStackNode {
    return grid.engine.nodes.find(n => n.id === id)!;
  };
  let findEl = function(id: string): GridItemHTMLElement {
    return find(id).el!;
  };

  // grid has 4x2 and 4x4 top-left aligned - used on most test cases
  let gridHTML =
  '<div class="grid-stack">' +
  '  <div class="grid-stack-item" gs-x="0" gs-y="0" gs-w="4" gs-h="2" gs-id="gsItem1" id="item1">' +
  '    <div class="grid-stack-item-content">item 1 text</div>' +
  '  </div>' +
  '  <div class="grid-stack-item" gs-x="4" gs-y="0" gs-w="4" gs-h="4" gs-id="gsItem2" id="item2">' +
  '    <div class="grid-stack-item-content">item 2 text</div>' +
  '  </div>' +
  '</div>';
  let gridstackHTML =
  '<div style="width: 800px; height: 600px" id="gs-cont">' + gridHTML + '</div>';
  let gridstackSmallHTML =
  '<div style="width: 400px; height: 600px" id="gs-cont">' + gridHTML + '</div>';
  // empty grid
  let gridstackEmptyHTML =
  '<div style="width: 800px; height: 600px" id="gs-cont">' +
  '  <div class="grid-stack">' +
  '  </div>' +
  '</div>';
  // nested empty grids
  let gridstackNestedHTML =
  '<div style="width: 800px; height: 600px" id="gs-cont">' +
  '  <div class="grid-stack">' +
  '    <div class="grid-stack-item">' +
  '      <div class="grid-stack-item-content">item 1</div>' +
  '      <div class="grid-stack-item-content">' +
  '         <div class="grid-stack sub1"></div>' +
  '      </div>' +
  '    </div>' +
  '  </div>' +
  '</div>';
  // generic widget with no param
  let widgetHTML = '<div id="item3"><div class="grid-stack-item-content"> hello </div></div>';

  describe('grid.init() / initAll() >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('use selector >', () => {
      grid = GridStack.init(undefined, '.grid-stack');
      expect(grid).not.toBe(null);
    });
    it('use selector no dot >', () => {
      grid = GridStack.init(null, 'grid-stack');
      expect(grid).not.toBe(null);
    });
    it('use wrong selector >', () => {
      grid = GridStack.init(null, 'BAD_SELECTOR_TEST');
      expect(grid).toEqual(null);
    });
    it('initAll use selector >', () => {
      grids = GridStack.initAll(undefined, '.grid-stack');
      expect(grids.length).toBe(1);
    });
    it('initAll use selector no dot >', () => {
      grids = GridStack.initAll(undefined, 'grid-stack');
      expect(grids.length).toBe(1);
    });
  });

  describe('grid.setAnimation >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('should add class grid-stack-animate to the container. >', () => {
      grid = GridStack.init({animate: true});
      expect(grid.el.classList.contains('grid-stack-animate')).toBe(true);
      grid.el.classList.remove('grid-stack-animate');
      expect(grid.el.classList.contains('grid-stack-animate')).toBe(false);
      grid.setAnimation(true);
      expect(grid.el.classList.contains('grid-stack-animate')).toBe(true);
    });
    it('should remove class grid-stack-animate from the container. >', () => {
      grid = GridStack.init({animate: true});
      grid.setAnimation(false);
      expect(grid.el.classList.contains('grid-stack-animate')).toBe(false);
    });
  });

  describe('grid._setStaticClass >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('should add class grid-stack-static to the container. >', () => {
      grid = GridStack.init({staticGrid: true});
      expect(grid.el.classList.contains('grid-stack-static')).toBe(true);
      grid.setStatic(false);
      expect(grid.el.classList.contains('grid-stack-static')).toBe(false);
      grid.setStatic(true);
      expect(grid.el.classList.contains('grid-stack-static')).toBe(true);
    });
    it('should remove class grid-stack-static from the container. >', () => {
      grid = GridStack.init({staticGrid: false});
      expect(grid.el.classList.contains('grid-stack-static')).toBe(false);
      grid.setStatic(true);
      expect(grid.el.classList.contains('grid-stack-static')).toBe(true);
    });
  });

  // Note: Pixel-accurate coordinate tests moved to E2E tests
  // where real browser layout engines can provide accurate getBoundingClientRect()
  // describe('grid.getCellFromPixel >', () => {});

  // Note: Exact pixel calculation tests moved to E2E tests
  // where real browser layout engines can provide accurate offsetWidth
  // describe('grid.cellWidth >', () => {});

  describe('grid.cellHeight >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('should set and get cellHeight correctly >', () => {
      let cellHeight = 80;
      let margin = 5;
      let options = {
        cellHeight,
        margin,
        column: 12
      };
      grid = GridStack.init(options);
      
      let rows = parseInt(grid.el.getAttribute('gs-current-row'));
      
      expect(grid.getRow()).toBe(rows);
      expect(grid.getCellHeight()).toBe(cellHeight);
      
      // Note: Exact pixel height calculation tests moved to E2E tests
      // where real browser layout engines can provide accurate getComputedStyle() values

      grid.cellHeight( grid.getCellHeight() ); // should be no-op
      expect(grid.getCellHeight()).toBe(cellHeight);

      cellHeight = 120; // should change
      grid.cellHeight( cellHeight );
      expect(grid.getCellHeight()).toBe(cellHeight);

      cellHeight = 20; // should change
      grid.cellHeight( cellHeight );
      expect(grid.getCellHeight()).toBe(cellHeight);
    });

    it('should be square >', () => {
      grid = GridStack.init({cellHeight: 'auto'});
      expect(grid.cellWidth()).toBe( grid.getCellHeight());
    });

  });

  describe('grid.column >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('should have no changes >', () => {
      grid = GridStack.init();
      expect(grid.getColumn()).toBe(12);
      grid.column(12);
      expect(grid.getColumn()).toBe(12);
    }); 
    it('should set construct CSS class >', () => {
      grid = GridStack.init({column: 1});
      expect(grid.el.classList.contains('gs-1')).toBe(true);
      grid.column(2);
      expect(grid.el.classList.contains('gs-1')).toBe(false);
      expect(grid.el.classList.contains('gs-2')).toBe(true);
    }); 
    it('should set CSS class >', () => {
      grid = GridStack.init();
      expect(grid.el.classList.contains('grid-stack')).toBe(true);
      grid.column(1);
      expect(grid.el.classList.contains('gs-1')).toBe(true);
    }); 
    it('should SMALL change column number, no relayout >', () => {
      let options = {
        column: 12
      };
      grid = GridStack.init(options);
      let items = Utils.getElements('.grid-stack-item');
      grid.column(9);
      expect(grid.getColumn()).toBe(9);
      items.forEach(el => expect(el.getAttribute('gs-y')).toBe('0'));
      grid.column(12);
      expect(grid.getColumn()).toBe(12);
      items.forEach(el => expect(el.getAttribute('gs-y')).toBe('0'));
    });
    it('no sizing, no moving >', () => {
      grid = GridStack.init({column: 12});
      let items = Utils.getElements('.grid-stack-item');
      grid.column(8, 'none');
      expect(grid.getColumn()).toBe(8);
      items.forEach(el => {
        expect(parseInt(el.getAttribute('gs-w'))).toBe(4);
        expect(el.getAttribute('gs-y')).toBe('0');
      });
    });
    it('no sizing, but moving down >', () => {
      grid = GridStack.init({column: 12});
      let items = Utils.getElements('.grid-stack-item');
      grid.column(7, 'move');
      expect(grid.getColumn()).toBe(7);
      items.forEach(el => expect(parseInt(el.getAttribute('gs-w'))).toBe(4));
      expect(items[0].getAttribute('gs-y')).toBe('0');
      expect(parseInt(items[1].getAttribute('gs-y'))).toBe(2);
    });
    it('should change column number and re-layout items >', () => {
      let options = {
        column: 12,
        mode: 'float'
      };
      grid = GridStack.init(options);
      let el1 = document.getElementById('item1')
      let el2 = document.getElementById('item2')

      // items start at 4x2 and 4x4
      expect(el1.getAttribute('gs-x')).toBe('0');
      expect(el1.getAttribute('gs-y')).toBe('0');
      expect(parseInt(el1.getAttribute('gs-w'))).toBe(4);
      expect(parseInt(el1.getAttribute('gs-h'))).toBe(2);

      expect(parseInt(el2.getAttribute('gs-x'))).toBe(4);
      expect(el2.getAttribute('gs-y')).toBe('0');
      expect(parseInt(el2.getAttribute('gs-w'))).toBe(4);
      expect(parseInt(el2.getAttribute('gs-h'))).toBe(4);

      // 1 column will have item1, item2
      grid.column(1);
      expect(grid.getColumn()).toBe(1);
      expect(el1.getAttribute('gs-x')).toBe('0');
      expect(el1.getAttribute('gs-y')).toBe('0');
      expect(el1.getAttribute('gs-w')).toBe(null);
      expect(parseInt(el1.getAttribute('gs-h'))).toBe(2);

      expect(el2.getAttribute('gs-x')).toBe('0');
      expect(parseInt(el2.getAttribute('gs-y'))).toBe(2);
      expect(el2.getAttribute('gs-w')).toBe(null);
      expect(parseInt(el2.getAttribute('gs-h'))).toBe(4);

      // add default 1x1 item to the end (1 column)
      let el3 = grid.addWidget({content:'new'});
      expect(el3).not.toBe(null);
      expect(el3.getAttribute('gs-x')).toBe('0');
      expect(parseInt(el3.getAttribute('gs-y'))).toBe(6);
      expect(el3.getAttribute('gs-w')).toBe(null);
      expect(el3.getAttribute('gs-h')).toBe(null);

      // back to 12 column and initial layout (other than new item3)
      grid.column(12);
      expect(grid.getColumn()).toBe(12);
      expect(el1.getAttribute('gs-x')).toBe('0');
      expect(el1.getAttribute('gs-y')).toBe('0');
      expect(parseInt(el1.getAttribute('gs-w'))).toBe(4);
      expect(parseInt(el1.getAttribute('gs-h'))).toBe(2);

      expect(parseInt(el2.getAttribute('gs-x'))).toBe(4);
      expect(el2.getAttribute('gs-y')).toBe('0');
      expect(parseInt(el2.getAttribute('gs-w'))).toBe(4);
      expect(parseInt(el2.getAttribute('gs-h'))).toBe(4);

      // TODO: we don't remembers autoPlacement (cleared multiple places)
      // expect(parseInt(el3.getAttribute('gs-x'))).toBe(8);
      // expect(el3.getAttribute('gs-y')).toBe(null);
      expect(el3.getAttribute('gs-x')).toBe('0');
      expect(parseInt(el3.getAttribute('gs-y'))).toBe(6);
      expect(el3.getAttribute('gs-w')).toBe(null);
      expect(el3.getAttribute('gs-h')).toBe(null);

      // back to 1 column
      grid.column(1);
      expect(grid.getColumn()).toBe(1);
      expect(el1.getAttribute('gs-x')).toBe('0');
      expect(el1.getAttribute('gs-y')).toBe('0');
      expect(el1.getAttribute('gs-w')).toBe(null);
      expect(parseInt(el1.getAttribute('gs-h'))).toBe(2);

      expect(el2.getAttribute('gs-x')).toBe('0');
      expect(parseInt(el2.getAttribute('gs-y'))).toBe(2);
      expect(el2.getAttribute('gs-w')).toBe(null);
      expect(parseInt(el2.getAttribute('gs-h'))).toBe(4);

      expect(el3.getAttribute('gs-x')).toBe('0');
      expect(parseInt(el3.getAttribute('gs-y'))).toBe(6);
      expect(el3.getAttribute('gs-w')).toBe(null);
      expect(el3.getAttribute('gs-h')).toBe(null);

      // move item2 to beginning to [3][1][2] vertically
      grid.update(el3, {x:0, y:0});
      expect(el3.getAttribute('gs-x')).toBe('0');
      expect(el3.getAttribute('gs-y')).toBe('0');
      expect(el3.getAttribute('gs-w')).toBe(null);
      expect(el3.getAttribute('gs-h')).toBe(null);

      expect(el1.getAttribute('gs-x')).toBe('0');
      expect(parseInt(el1.getAttribute('gs-y'))).toBe(1);
      expect(el1.getAttribute('gs-w')).toBe(null);
      expect(parseInt(el1.getAttribute('gs-h'))).toBe(2);

      expect(el2.getAttribute('gs-x')).toBe('0');
      expect(parseInt(el2.getAttribute('gs-y'))).toBe(3);
      expect(el2.getAttribute('gs-w')).toBe(null);
      expect(parseInt(el2.getAttribute('gs-h'))).toBe(4);

      // back to 12 column, el3 to be beginning still, but [1][2] to be in 1 columns still but wide 4x2 and 4x still
      grid.column(12);
      expect(grid.getColumn()).toBe(12);
      expect(el3.getAttribute('gs-x')).toBe('0'); // 8 TEST WHY
      expect(el3.getAttribute('gs-y')).toBe('0');
      expect(el3.getAttribute('gs-w')).toBe(null);
      expect(el3.getAttribute('gs-h')).toBe(null);

      expect(el1.getAttribute('gs-x')).toBe('0');
      expect(parseInt(el1.getAttribute('gs-y'))).toBe(1);
      expect(parseInt(el1.getAttribute('gs-w'))).toBe(4);
      expect(parseInt(el1.getAttribute('gs-h'))).toBe(2);

      expect(parseInt(el2.getAttribute('gs-x'))).toBe(4);
      expect(parseInt(el2.getAttribute('gs-y'))).toBe(1);
      expect(parseInt(el2.getAttribute('gs-w'))).toBe(4);
      expect(parseInt(el2.getAttribute('gs-h'))).toBe(4);

      // 2 column will have item1, item2, item3 in 1 column still but half the width
      grid.column(1); // test convert from small, should use 12 layout still
      grid.column(2);
      expect(grid.getColumn()).toBe(2);

      expect(el3.getAttribute('gs-x')).toBe('0'); // 1 TEST WHY
      expect(el3.getAttribute('gs-y')).toBe('0');
      expect(el3.getAttribute('gs-w')).toBe(null); // 1 as we scaled from 12 columns
      expect(el3.getAttribute('gs-h')).toBe(null);

      expect(el1.getAttribute('gs-x')).toBe('0');
      expect(parseInt(el1.getAttribute('gs-y'))).toBe(1);
      expect(el1.getAttribute('gs-w')).toBe(null);
      expect(parseInt(el1.getAttribute('gs-h'))).toBe(2);

      expect(parseInt(el2.getAttribute('gs-x'))).toBe(1);
      expect(parseInt(el2.getAttribute('gs-y'))).toBe(1);
      expect(el2.getAttribute('gs-w')).toBe(null);
      expect(parseInt(el2.getAttribute('gs-h'))).toBe(4);
    });
  });

  describe('grid.column larger layout >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackEmptyHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });

    it('24 layout in 12 column to 1 back 12 then 24 >', () => {
      const children: GridStackWidget[] = [{ x: 0, y: 0, w: 12, h: 1, id: 'left' }, { x: 12, y: 0, w: 12, h: 1, id: 'right' }];
      children.forEach(c => c.content = c.id);

      grid = GridStack.init({children});
      const left = find('left');
      const right = find('right');

      // side-by-side components 12+12 = 24 columns but only have 12!
      expect(left).toEqual(expect.objectContaining({x: 0, y: 0, w: 12}));
      expect(right).toEqual(expect.objectContaining({x: 0, y: 1, w: 12}));
      // Resize to 1 column
      grid.column(1);
      expect(left).toEqual(expect.objectContaining({x: 0, y: 0, w: 1}));
      expect(right).toEqual(expect.objectContaining({x: 0, y: 1, w: 1}));
      // Resize back to 12 column
      grid.column(12);
      expect(left).toEqual(expect.objectContaining({x: 0, y: 0, w: 12}));
      expect(right).toEqual(expect.objectContaining({x: 0, y: 1, w: 12}));
      // Resize to 24 column
      grid.column(24);
      expect(left).toEqual(expect.objectContaining({x: 0, y: 0, w: 12}));
      expect(right).toEqual(expect.objectContaining({x: 12, y: 0, w: 12}));
    });
    it('24 column to 12, 1 back 12,24 >', () => {
      const children: GridStackWidget[] = [{ x: 0, y: 0, w: 12, h: 1, id: 'left' }, { x: 12, y: 0, w: 12, h: 1, id: 'right' }];
      children.forEach(c => c.content = c.id);

      grid = GridStack.init({column:24, children});
      const left = find('left');
      const right = find('right');

      // side-by-side components 12+12 = 24 columns
      expect(left).toEqual(expect.objectContaining({x: 0, y: 0, w: 12}));
      expect(right).toEqual(expect.objectContaining({x: 12, y: 0, w: 12}));
      // Resize to 12 column
      grid.column(12);
      expect(left).toEqual(expect.objectContaining({x: 0, y: 0, w: 6}));
      expect(right).toEqual(expect.objectContaining({x: 6, y: 0, w: 6}));
      // Resize to 1 column
      grid.column(1);
      expect(left).toEqual(expect.objectContaining({x: 0, y: 0, w: 1}));
      expect(right).toEqual(expect.objectContaining({x: 0, y: 1, w: 1}));
      // back to 12 column
      grid.column(12);
      expect(left).toEqual(expect.objectContaining({x: 0, y: 0, w: 6}));
      expect(right).toEqual(expect.objectContaining({x: 6, y: 0, w: 6}));
      // back to 24 column
      grid.column(24);
      expect(left).toEqual(expect.objectContaining({x: 0, y: 0, w: 12}));
      expect(right).toEqual(expect.objectContaining({x: 12, y: 0, w: 12}));
    });

  });

  // describe('oneColumnModeDomSort >', () => {
  //   beforeEach(() => {
  //     document.body.insertAdjacentHTML('afterbegin', gridstackEmptyHTML);
  //   });
  //   afterEach(() => {
  //     document.body.removeChild(document.getElementById('gs-cont'));
  //   });
  //   it('should support default going to 1 column >', () => {
  //     let options = {
  //       column: 12,
  //       mode: 'float'
  //     };
  //     grid = GridStack.init(options);
  //     grid.batchUpdate();
  //     grid.batchUpdate();
  //     let el1 = grid.addWidget({w:1, h:1});
  //     let el2 = grid.addWidget({x:2, y:0, w:2, h:1});
  //     let el3 = grid.addWidget({x:1, y:0, w:1, h:2});
  //     grid.batchUpdate(false);
  //     grid.batchUpdate(false);
      
  //     // items are item1[1x1], item3[1x1], item2[2x1]
  //     expect(el1.getAttribute('gs-x')).toBe(null);
  //     expect(el1.getAttribute('gs-y')).toBe(null);
  //     expect(el1.getAttribute('gs-w')).toBe(null);
  //     expect(el1.getAttribute('gs-h')).toBe(null);

  //     expect(parseInt(el3.getAttribute('gs-x'))).toBe(1);
  //     expect(el3.getAttribute('gs-y')).toBe(null);
  //     expect(el3.getAttribute('gs-w')).toBe(null);
  //     expect(parseInt(el3.getAttribute('gs-h'))).toBe(2);

  //     expect(parseInt(el2.getAttribute('gs-x'))).toBe(2);
  //     expect(el2.getAttribute('gs-y')).toBe(null);
  //     expect(parseInt(el2.getAttribute('gs-w'))).toBe(2);
  //     expect(el2.getAttribute('gs-h')).toBe(null);

  //     // items are item1[1x1], item3[1x2], item2[1x1] in 1 column
  //     grid.column(1);
  //     expect(el1.getAttribute('gs-x')).toBe(null);
  //     expect(el1.getAttribute('gs-y')).toBe(null);
  //     expect(el1.getAttribute('gs-w')).toBe(null);
  //     expect(el1.getAttribute('gs-h')).toBe(null);

  //     expect(el3.getAttribute('gs-x')).toBe(null);
  //     expect(parseInt(el3.getAttribute('gs-y'))).toBe(1);
  //     expect(el3.getAttribute('gs-w')).toBe(null);
  //     expect(parseInt(el3.getAttribute('gs-h'))).toBe(2);

  //     expect(el2.getAttribute('gs-x')).toBe(null);
  //     expect(parseInt(el2.getAttribute('gs-y'))).toBe(3);
  //     expect(el2.getAttribute('gs-w')).toBe(null);
  //     expect(el2.getAttribute('gs-h')).toBe(null);
  //   });
  //   it('should support oneColumnModeDomSort ON going to 1 column >', () => {
  //     let options = {
  //       column: 12,
  //       oneColumnModeDomSort: true,
  //       mode: 'float'
  //     };
  //     grid = GridStack.init(options);
  //     let el1 = grid.addWidget({w:1, h:1});
  //     let el2 = grid.addWidget({x:2, y:0, w:2, h:1});
  //     let el3 = grid.addWidget({x:1, y:0, w:1, h:2});

  //     // items are item1[1x1], item3[1x1], item2[2x1]
  //     expect(el1.getAttribute('gs-x')).toBe(null);
  //     expect(el1.getAttribute('gs-y')).toBe(null);
  //     expect(el1.getAttribute('gs-w')).toBe(null);
  //     expect(el1.getAttribute('gs-h')).toBe(null);

  //     expect(parseInt(el3.getAttribute('gs-x'))).toBe(1);
  //     expect(el3.getAttribute('gs-y')).toBe(null);
  //     expect(el3.getAttribute('gs-w')).toBe(null);
  //     expect(parseInt(el3.getAttribute('gs-h'))).toBe(2);

  //     expect(parseInt(el2.getAttribute('gs-x'))).toBe(2);
  //     expect(el2.getAttribute('gs-y')).toBe(null);
  //     expect(parseInt(el2.getAttribute('gs-w'))).toBe(2);
  //     expect(el2.getAttribute('gs-h')).toBe(null);

  //     // items are item1[1x1], item2[1x1], item3[1x2] in 1 column dom ordered
  //     grid.column(1);
  //     expect(el1.getAttribute('gs-x')).toBe(null);
  //     expect(el1.getAttribute('gs-y')).toBe(null);
  //     expect(el1.getAttribute('gs-w')).toBe(null);
  //     expect(el1.getAttribute('gs-h')).toBe(null);

  //     expect(el2.getAttribute('gs-x')).toBe(null);
  //     expect(parseInt(el2.getAttribute('gs-y'))).toBe(1);
  //     expect(el2.getAttribute('gs-w')).toBe(null);
  //     expect(el2.getAttribute('gs-h')).toBe(null);

  //     expect(el3.getAttribute('gs-x')).toBe(null);
  //     expect(parseInt(el3.getAttribute('gs-y'))).toBe(2);
  //     expect(el3.getAttribute('gs-w')).toBe(null);
  //     expect(parseInt(el3.getAttribute('gs-h'))).toBe(2);
  //   });
  // });

  // describe('disableOneColumnMode >', () => {
  //   beforeEach(() => {
  //     document.body.insertAdjacentHTML('afterbegin', gridstackSmallHTML); // smaller default to 1 column
  //   });
  //   afterEach(() => {
  //     document.body.removeChild(document.getElementById('gs-cont'));
  //   });
  //   it('should go to 1 column >', () => {
  //     grid = GridStack.init();
  //     expect(grid.getColumn()).toBe(1);
  //   });
  //   it('should go to 1 column with large minW >', () => {
  //     grid = GridStack.init({oneColumnSize: 1000});
  //     expect(grid.getColumn()).toBe(1);
  //   });
  //   it('should stay at 12 with minW >', () => {
  //     grid = GridStack.init({oneColumnSize: 300});
  //     expect(grid.getColumn()).toBe(12);
  //   });
  //   it('should stay at 12 column >', () => {
  //     grid = GridStack.init({disableOneColumnMode: true});
  //     expect(grid.getColumn()).toBe(12);
  //   });
  // });

  describe('grid.minRow >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('should default to row 0 when empty >', () => {
      let options = {};
      grid = GridStack.init(options);
      expect(grid.getRow()).toBe(4);
      expect(grid.opts.minRow).toBe(0);
      expect(grid.opts.maxRow).toBe(0);
      grid.removeAll();
      expect(grid.getRow()).toBe(0);
    });
    it('should default to row 2 when empty >', () => {
      let options = {minRow: 2};
      grid = GridStack.init(options);
      expect(grid.getRow()).toBe(4);
      expect(grid.opts.minRow).toBe(2);
      expect(grid.opts.maxRow).toBe(0);
      grid.removeAll();
      expect(grid.engine.getRow()).toBe(0);
      expect(grid.getRow()).toBe(2);
    });
    it('should set min = max = 3 rows >', () => {
      let options = {row: 3};
      grid = GridStack.init(options);
      expect(grid.getRow()).toBe(3); // shrink elements to fit maxRow!
      expect(grid.opts.minRow).toBe(3);
      expect(grid.opts.maxRow).toBe(3);
      grid.removeAll();
      expect(grid.engine.getRow()).toBe(0);
      expect(grid.getRow()).toBe(3);
    });
    it('willItFit() >', () => {
      // default 4x2 and 4x4 so anything pushing more than 1 will fail
      grid = GridStack.init({maxRow: 5});
      expect(grid.willItFit({x:0, y:0, w:1, h:1})).toBe(true);
      expect(grid.willItFit({x:0, y:0, w:1, h:3})).toBe(true);
      expect(grid.willItFit({x:0, y:0, w:1, h:4})).toBe(false);
      expect(grid.willItFit({x:0, y:0, w:12, h:1})).toBe(true);
      expect(grid.willItFit({x:0, y:0, w:12, h:2})).toBe(false);
    });
    it('willItFit() not modifying node #1687 >', () => {
      // default 4x2 and 4x4 so anything pushing more than 1 will fail
      grid = GridStack.init({maxRow: 5});
      let node: GridStackNode = {x:0, y:0, w:1, h:1, _id: 1, _temporaryRemoved: true};
      expect(grid.willItFit(node)).toBe(true);
      expect(node._temporaryRemoved).toBe(true);
      expect(node._id).toBe(1);
    });

  });

  describe('grid attributes >', () => {
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('should have row attr >', () => {
      let HTML = 
        '<div style="w: 800px; h: 600px" id="gs-cont">' +
        '  <div class="grid-stack" gs-row="4" gs-current-height="1"></div>' + // old attr current-height
        '</div>';
      document.body.insertAdjacentHTML('afterbegin', HTML);
      grid = GridStack.init();
      expect(grid.getRow()).toBe(4);
      expect(grid.opts.minRow).toBe(4);
      expect(grid.opts.maxRow).toBe(4);
      grid.addWidget({h: 6});
      expect(grid.engine.getRow()).toBe(4);
      expect(grid.getRow()).toBe(4);
    });
  });

  describe('grid.min/max width/height >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('should set gs-min-w to 2. >', () => {
      grid = GridStack.init();
      let items: GridItemHTMLElement[] = Utils.getElements('.grid-stack-item');
      items.forEach(el => grid.update(el, {minW: 2, maxW: 3, minH: 4, maxH: 5}));
      items.forEach(el => {
        expect(el.gridstackNode!.minW).toBe(2);
        expect(el.gridstackNode!.maxW).toBe(3);
        expect(el.gridstackNode!.minH).toBe(4);
        expect(el.gridstackNode!.maxH).toBe(5);
        expect(el.getAttribute('gs-min-w')).toBe(null);
        expect(el.getAttribute('gs-max-w')).toBe(null);
        expect(el.getAttribute('gs-min-h')).toBe(null);
        expect(el.getAttribute('gs-max-h')).toBe(null);
      });
      // remove all constrain
      grid.update('grid-stack-item', {minW: 0, maxW: null, minH: undefined, maxH: 0});
      items.forEach(el => {
        expect(el.gridstackNode!.minW).toBe(undefined);
        expect(el.gridstackNode!.maxW).toBe(undefined);
        expect(el.gridstackNode!.minH).toBe(undefined);
        expect(el.gridstackNode!.maxH).toBe(undefined);
        expect(el.getAttribute('gs-min-w')).toBe(null);
        expect(el.getAttribute('gs-max-w')).toBe(null);
        expect(el.getAttribute('gs-min-h')).toBe(null);
        expect(el.getAttribute('gs-max-h')).toBe(null);
      });
    });
  });

  describe('grid.isAreaEmpty >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('should set return false. >', () => {
      let options = {
        cellHeight: 80,
        margin: 5
      };
      grid = GridStack.init(options);
      let shouldBeFalse = grid.isAreaEmpty(1, 1, 1, 1);
      expect(shouldBeFalse).toBe(false);
    });
    it('should set return true. >', () => {
      let options = {
        cellHeight: 80,
        margin: 5
      };
      grid = GridStack.init(options);
      let shouldBeTrue = grid.isAreaEmpty(5, 5, 1, 1);
      expect(shouldBeTrue).toBe(true);
    });
  });

  describe('grid.removeAll >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('should remove all children by default >', () => {
      grid = GridStack.init();
      grid.removeAll();
      expect(grid.engine.nodes).toEqual([]);
      expect(document.getElementById('item1')).toBe(null);
    });
    it('should remove all children >', () => {
      grid = GridStack.init();
      grid.removeAll(true);
      expect(grid.engine.nodes).toEqual([]);
      expect(document.getElementById('item1')).toBe(null);
    });
    it('should remove all children in batch mode >', () => {
      grid = GridStack.init();
      const removed: GridStackNode[] = [];
      grid.on('removed', (event: Event, nodes: GridStackNode[]) => { removed.push(...nodes); });
      grid.batchUpdate();
      grid.removeAll();
      grid.addWidget({id: 'new', x: 0, y: 0});
      grid.batchUpdate(false);
      expect(grid.engine.nodes.map(n => n.id)).toEqual(['new']);
      expect(grid.getGridItems()).toEqual([grid.engine.nodes[0].el]);
      expect(removed.length).toBe(2);
    });
    it('should leave DOM behind in batch mode when asked to >', () => {
      grid = GridStack.init();
      grid.batchUpdate().removeAll(false).batchUpdate(false);
      expect(grid.engine.nodes).toEqual([]);
      expect(document.getElementById('item1')).not.toBe(null);
    });
    it('should remove gridstack part, leave DOM behind >', () => {
      grid = GridStack.init();
      grid.removeAll(false);
      expect(grid.engine.nodes).toEqual([]);
      expect(document.getElementById('item1')).not.toBe(null);
    });
  });

  describe('grid.removeWidget >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('should remove first item (default), then second (false) >', () => {
      grid = GridStack.init();
      expect(grid.engine.nodes.length).toEqual(2);

      let el1 = document.getElementById('item1');
      expect(el1).not.toBe(null);
      grid.removeWidget(el1);
      expect(grid.engine.nodes.length).toEqual(1);
      expect(document.getElementById('item1')).toBe(null);
      expect(document.getElementById('item2')).not.toBe(null);

      let el2 = document.getElementById('item2');
      grid.removeWidget(el2, false);
      expect(grid.engine.nodes.length).toEqual(0);
      expect(document.getElementById('item2')).not.toBe(null);
    });
  });

  describe('grid method _packNodes with mode float >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('should allow same x, y coordinates for widgets. >', () => {
      let options = {
        cellHeight: 80,
        margin: 5,
        mode: 'float'
      };
      grid = GridStack.init(options);
      let items = Utils.getElements('.grid-stack-item');
      items.forEach(oldEl => {
        let el = grid.makeWidget(oldEl);
        expect(oldEl.getAttribute('gs-x')).toBe(el.getAttribute('gs-x'));
        expect(oldEl.getAttribute('gs-y')).toBe(el.getAttribute('gs-y'));
      })
    });
    it('should not allow same x, y coordinates for widgets. >', () => {
      let options = {
        cellHeight: 80,
        margin: 5
      };
      grid = GridStack.init(options);
      let items = Utils.getElements('.grid-stack-item') as GridItemHTMLElement[];
      items.forEach(oldEl => {
        let el = oldEl.cloneNode(true) as GridItemHTMLElement;
        el = grid.makeWidget(el);
        expect(el.gridstackNode?.x === oldEl.gridstackNode?.x && el.gridstackNode?.y === oldEl.gridstackNode?.y).toBe(false);
      });
    });
  });

  describe('grid method addWidget with all parameters >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('should keep all widget options the same (autoPosition off >', () => {
      grid = GridStack.init({mode: 'float'});;
      let w = grid.addWidget({x: 6, y:7, w:2, h:3, autoPosition:false,
        minW:1, maxW:4, minH:2, maxH:5, id:'coolWidget'});
      
      expect(parseInt(w.getAttribute('gs-x'))).toBe(6);
      expect(parseInt(w.getAttribute('gs-y'))).toBe(7);
      expect(parseInt(w.getAttribute('gs-w'))).toBe(2);
      expect(parseInt(w.getAttribute('gs-h'))).toBe(3);
      expect(w.getAttribute('gs-auto-position')).toBe(null);
      expect(w.getAttribute('gs-id')).toBe('coolWidget');

      // should move widget to top with mode='top'
      expect(grid.getMode()).toBe('float');
      grid.mode('top');
      expect(grid.getMode()).toBe('top');
      expect(parseInt(w.getAttribute('gs-x'))).toBe(6);
      expect(parseInt(w.getAttribute('gs-y'))).toBe(4); // <--- from 7 to 4 below second original widget
      expect(parseInt(w.getAttribute('gs-w'))).toBe(2);
      expect(parseInt(w.getAttribute('gs-h'))).toBe(3);
      expect(w.getAttribute('gs-auto-position')).toBe(null);
      expect(w.getAttribute('gs-id')).toBe('coolWidget');

      // should not move again (no-op)
      grid.mode('float');
      expect(grid.getMode()).toBe('float');
      expect(parseInt(w.getAttribute('gs-x'))).toBe(6);
      expect(parseInt(w.getAttribute('gs-y'))).toBe(4);
      expect(parseInt(w.getAttribute('gs-w'))).toBe(2);
      expect(parseInt(w.getAttribute('gs-h'))).toBe(3);
      expect(w.getAttribute('gs-auto-position')).toBe(null);
      expect(w.getAttribute('gs-id')).toBe('coolWidget');
    });
  });

  describe('grid method addWidget with autoPosition true >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('should change x, y coordinates for widgets. >', () => {
      grid = GridStack.init({mode: 'float'});
      let w = grid.addWidget({x:9, y:7, w:2, h:3, autoPosition:true});
      
      expect(parseInt(w.getAttribute('gs-x'), 10)).not.toBe(9);
      expect(parseInt(w.getAttribute('gs-y'), 10)).not.toBe(7);
    });
  });

  describe('grid method addWidget with widget options >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('should autoPosition (missing X,Y) >', () => {
      grid = GridStack.init();
      let w = grid.addWidget({h: 2, id: 'optionWidget'});
      
      expect(parseInt(w.getAttribute('gs-x'))).toBe(8);
      expect(w.getAttribute('gs-y')).toBe('0');
      expect(w.getAttribute('gs-w')).toBe(null);
      expect(parseInt(w.getAttribute('gs-h'))).toBe(2);
      // expect(w.getAttribute('gs-auto-position')).toBe('true');
      expect(w.getAttribute('gs-id')).toBe('optionWidget');
    });
    it('should autoPosition (missing X) >', () => {
      grid = GridStack.init();
      let w = grid.addWidget({y: 9, h: 2, id: 'optionWidget'});
      
      expect(parseInt(w.getAttribute('gs-x'))).toBe(8);
      expect(w.getAttribute('gs-y')).toBe('0');
      expect(w.getAttribute('gs-w')).toBe(null);
      expect(parseInt(w.getAttribute('gs-h'))).toBe(2);
      // expect(w.getAttribute('gs-auto-position')).toBe('true');
      expect(w.getAttribute('gs-id')).toBe('optionWidget');
    });
    it('should autoPosition (missing Y) >', () => {
      grid = GridStack.init();
      let w = grid.addWidget({x: 9, h: 2, id: 'optionWidget'});
      
      expect(parseInt(w.getAttribute('gs-x'))).toBe(8);
      expect(w.getAttribute('gs-y')).toBe('0');
      expect(w.getAttribute('gs-w')).toBe(null);
      expect(parseInt(w.getAttribute('gs-h'))).toBe(2);
      // expect(w.getAttribute('gs-auto-position')).toBe('true');
      expect(w.getAttribute('gs-id')).toBe('optionWidget');
    });
    it('should autoPosition (correct X, missing Y) >', () => {
      grid = GridStack.init();
      let w = grid.addWidget({x: 8, h: 2, id: 'optionWidget'});
      
      expect(parseInt(w.getAttribute('gs-x'))).toBe(8);
      expect(w.getAttribute('gs-y')).toBe('0');
      expect(w.getAttribute('gs-w')).toBe(null);
      expect(parseInt(w.getAttribute('gs-h'))).toBe(2);
      // expect(w.getAttribute('gs-auto-position')).toBe('true');
      expect(w.getAttribute('gs-id')).toBe('optionWidget');
    });
    it('should autoPosition (empty options) >', () => {
      grid = GridStack.init();
      let w = grid.addWidget({ });
      
      expect(parseInt(w.getAttribute('gs-x'))).toBe(8);
      expect(w.getAttribute('gs-y')).toBe('0');
      expect(w.getAttribute('gs-w')).toBe(null);
      expect(w.getAttribute('gs-h')).toBe(null);
      // expect(w.getAttribute('gs-auto-position')).toBe('true');
    });

  });

  describe('addWidget() >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('bad string options should use default >', () => {
      grid = GridStack.init();
      let w = grid.addWidget({x: 'foo', y: null, w: 'bar', h: ''} as any);
      
      expect(parseInt(w.getAttribute('gs-x'))).toBe(8);
      expect(w.getAttribute('gs-y')).toBe('0');
      expect(w.getAttribute('gs-w')).toBe(null);
      expect(w.getAttribute('gs-h')).toBe(null);
    });
    it('makeWidget attr should be retained >', () => { // #1276
      grid = GridStack.init({mode: 'float'});
      const d = document.createElement('div');
      d.innerHTML = '<div class="grid-stack-item" gs-w="3" gs-max-w="4" gs-id="gsfoo" id="foo"><div class="grid-stack-item-content">foo content</div></div>';
      grid.el.appendChild(d.firstChild);
      let w = grid.makeWidget('foo');
      expect(parseInt(w.getAttribute('gs-x'))).toBe(8);
      expect(w.getAttribute('gs-y')).toBe('0');
      expect(parseInt(w.getAttribute('gs-w'))).toBe(3);
      expect(w.gridstackNode.maxW).toBe(4);
      expect(w.getAttribute('gs-h')).toBe(null);
      expect(w.getAttribute('gs-id')).toBe('gsfoo');
    });
    it('makeWidget width option override >', () => {
      grid = GridStack.init({mode: 'float'});
      const d = document.createElement('div');
      d.innerHTML = '<div class="grid-stack-item" gs-w="3" gs-max-w="4" gs-id="gsfoo" id="foo"><div class="grid-stack-item-content">foo content</div></div>';
      grid.el.appendChild(d.firstChild);
      let w = grid.makeWidget('foo', {x:null, y:null, w:2});
      
      expect(parseInt(w.getAttribute('gs-x'))).toBe(8);
      expect(w.getAttribute('gs-y')).toBe('0');
      expect(parseInt(w.getAttribute('gs-w'))).toBe(2);
      expect(w.getAttribute('gs-h')).toBe(null);
    });
  });

  describe('makeWidget() >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackEmptyHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('passing element >', () => {
      grid = GridStack.init();
      let doc = document.implementation.createHTMLDocument();
      doc.body.innerHTML = '<div><div class="grid-stack-item-content"></div></div>';
      let el = doc.body.children[0] as HTMLElement;
      grid.el.appendChild(el);
      let w = grid.makeWidget(el);
      expect(w.getAttribute('gs-x')).toBe('0');
    });
    it("passing element mode='float' >", () => {
      grid = GridStack.init({mode: 'float'});
      let doc = document.implementation.createHTMLDocument();
      doc.body.innerHTML = '<div><div class="grid-stack-item-content"></div></div>';
      let el = doc.body.children[0] as HTMLElement;
      grid.el.appendChild(el);
      let w = grid.makeWidget(el);
      expect(w.getAttribute('gs-x')).toBe('0');
    });
    it('passing class >', () => {
      grid = GridStack.init();
      let doc = document.implementation.createHTMLDocument();
      doc.body.innerHTML = '<div class="item"><div class="grid-stack-item-content"></div></div>';
      let el = doc.body.children[0] as HTMLElement;
      grid.el.appendChild(el);
      let w = grid.makeWidget('.item');
      expect(w.getAttribute('gs-x')).toBe('0');
    });
    it('passing class no dot >', () => {
      grid = GridStack.init();
      let doc = document.implementation.createHTMLDocument();
      doc.body.innerHTML = '<div class="item"><div class="grid-stack-item-content"></div></div>';
      let el = doc.body.children[0] as HTMLElement;
      grid.el.appendChild(el);
      let w = grid.makeWidget('item');
      expect(w.getAttribute('gs-x')).toBe('0');
    });
    it('passing id >', () => {
      grid = GridStack.init();
      let doc = document.implementation.createHTMLDocument();
      doc.body.innerHTML = '<div id="item"><div class="grid-stack-item-content"></div></div>';
      let el = doc.body.children[0] as HTMLElement;
      grid.el.appendChild(el);
      let w = grid.makeWidget('#item');
      expect(w.getAttribute('gs-x')).toBe('0');
    });
    it('passing id no # >', () => {
      grid = GridStack.init();
      let doc = document.implementation.createHTMLDocument();
      doc.body.innerHTML = '<div id="item"><div class="grid-stack-item-content"></div></div>';
      let el = doc.body.children[0] as HTMLElement;
      grid.el.appendChild(el);
      let w = grid.makeWidget('item');
      expect(w.getAttribute('gs-x')).toBe('0');
    });
    it('passing id as number >', () => {
      grid = GridStack.init();
      let doc = document.implementation.createHTMLDocument();
      doc.body.innerHTML = '<div id="1"><div class="grid-stack-item-content"></div></div>';
      let el = doc.body.children[0] as HTMLElement;
      grid.el.appendChild(el);
      let w = grid.makeWidget('1');
      expect(w.getAttribute('gs-x')).toBe('0');
    });
  });

  describe('method mode() >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackEmptyHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    const reInit = (o: any) => {
      document.body.removeChild(document.getElementById('gs-cont'));
      document.body.insertAdjacentHTML('afterbegin', gridstackEmptyHTML);
      return GridStack.init(o);
    };
    it('should default to top and set/get other modes', () => {
      grid = GridStack.init({});
      expect(grid.getMode()).toBe('top');
      grid.mode('list');
      expect(grid.getMode()).toBe('list');
      grid.mode('compact');
      expect(grid.getMode()).toBe('compact');
      grid.mode('float');
      expect(grid.getMode()).toBe('float');
    });
    it('should migrate the removed float option to mode (old saved JSON / JS callers)', () => {
      grid = GridStack.init({float: true} as any);
      expect(grid.getMode()).toBe('float');
      expect((grid.opts as any).float).toBeUndefined(); // removed after migrating
      grid = reInit({float: false});
      expect(grid.getMode()).toBe('top');
      // explicit mode wins over legacy float
      grid = reInit({float: true, mode: 'list'});
      expect(grid.getMode()).toBe('list');
    });
    it('should migrate legacy float through updateOptions() too', () => {
      grid = GridStack.init({});
      grid.updateOptions({float: true} as any);
      expect(grid.getMode()).toBe('float');
      grid.updateOptions({mode: 'compact'});
      expect(grid.getMode()).toBe('compact');
    });
    it('should keep a mode set during batchUpdate()', () => {
      const pos = () => grid.engine.nodes.map(n => ({id: n.id, x: n.x, y: n.y}));
      grid = GridStack.init({children: [{id: 'a', x: 0, y: 0}]});
      grid.batchUpdate();
      expect(grid.getMode()).toBe('top');
      grid.mode('float').addWidget({id: 'b', x: 3, y: 4});
      expect(grid.getMode()).toBe('float');
      grid.batchUpdate(false);
      expect(grid.getMode()).toBe('float');
      expect(pos()).toEqual([{id: 'a', x: 0, y: 0}, {id: 'b', x: 3, y: 4}]);

      grid.batchUpdate().mode('top');
      expect(grid.getMode()).toBe('top');
      grid.batchUpdate(false);
      expect(grid.getMode()).toBe('top');
      expect(pos()).toEqual([{id: 'a', x: 0, y: 0}, {id: 'b', x: 3, y: 0}]);

      grid.batchUpdate().mode('list').batchUpdate(false);
      expect(grid.getMode()).toBe('list');
      expect(pos()).toEqual([{id: 'a', x: 0, y: 0}, {id: 'b', x: 1, y: 0}]);
    });
    it('sub-grid inherits parent mode unless it sets its own', () => {
      grid = reInit({mode: 'list', children: [
        {x: 0, y: 0, w: 2, h: 2, subGridOpts: {children: [{content: 'a'}, {content: 'b'}]}},
      ]});
      expect(grid.engine.nodes[0].subGrid!.getMode()).toBe('list');
      grid = reInit({mode: 'list', children: [
        {x: 0, y: 0, w: 2, h: 2, subGridOpts: {mode: 'float', children: [{content: 'a'}]}},
      ]});
      expect(grid.engine.nodes[0].subGrid!.getMode()).toBe('float');
    });
  });

  describe('grid.destroy >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.getElementById('gs-cont').remove();
    });
    it('should cleanup gridstack >', () => {
      let options = {
        cellHeight: 80,
        margin: 5
      };
      grid = GridStack.init(options);
      let gridEl = grid.el;
      grid.destroy();
      expect(gridEl.parentElement).toBe(null);
      expect(grid.el).toBe(undefined);
      expect(grid.engine).toBe(undefined);
    });
    it('should cleanup gridstack but leave elements >', () => {
      let options = {
        cellHeight: 80,
        margin: 5
      };
      grid = GridStack.init(options);
      let gridEl = grid.el;
      grid.destroy(false);
      expect(gridEl.parentElement).not.toBe(null);
      expect(Utils.getElements('.grid-stack-item').length).toBe(2);
      expect(grid.el).toBe(undefined);
      expect(grid.engine).toBe(undefined);
      grid.destroy(); // sanity check for call twice!
    });
  });

  describe('grid.resize >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('should resize widget >', () => {
      let options = {
        cellHeight: 80,
        margin: 5
      };
      grid = GridStack.init(options);
      let items = Utils.getElements('.grid-stack-item');
      grid.update(items[0], {w:5, h:5});
      expect(parseInt(items[0].getAttribute('gs-w'))).toBe(5);
      expect(parseInt(items[0].getAttribute('gs-h'))).toBe(5);
    });
  });

  describe('grid.move >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('should move widget >', () => {
      let options = {
        cellHeight: 80,
        margin: 5,
        mode: 'float'
      };
      grid = GridStack.init(options);
      let items = Utils.getElements('.grid-stack-item');
      grid.update(items[0], {x:5, y:5});
      expect(parseInt(items[0].getAttribute('gs-x'))).toBe(5);
      expect(parseInt(items[0].getAttribute('gs-y'))).toBe(5);
    });
  });

  describe('grid.update >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('should move and resize widget >', () => {
      grid = GridStack.init({mode: 'float'});
      let el = Utils.getElements('.grid-stack-item')[1];
      expect(parseInt(el.getAttribute('gs-w'))).toBe(4);
      
      grid.update(el, {x: 5, y: 4, h: 2});
      expect(parseInt(el.getAttribute('gs-x'))).toBe(5);
      expect(parseInt(el.getAttribute('gs-y'))).toBe(4);
      expect(parseInt(el.getAttribute('gs-w'))).toBe(4);
      expect(parseInt(el.getAttribute('gs-h'))).toBe(2);
    });
    it('should change noMove >', () => {
      grid = GridStack.init({mode: 'float'});
      let items = Utils.getElements('.grid-stack-item');
      let el = items[1];
      let dd = GridStack.getDD();
      
      grid.update(el, {noMove: true, noResize: false});
      expect(el.getAttribute('gs-no-move')).toBe('true');
      expect(el.getAttribute('gs-no-resize')).toBe(null); // false is no-op
      expect(dd.isResizable(el)).toBe(true);
      expect(dd.isDraggable(el)).toBe(false);
      expect(dd.isResizable(items[0])).toBe(true);
      expect(dd.isDraggable(items[0])).toBe(true);

      expect(parseInt(el.getAttribute('gs-x'))).toBe(4);
      expect(el.getAttribute('gs-y')).toBe('0');
      expect(parseInt(el.getAttribute('gs-w'))).toBe(4);
      expect(parseInt(el.getAttribute('gs-h'))).toBe(4);
    });
    it('should change content and id, and move >', () => {
      grid = GridStack.init({mode: 'float'});
      let el = findEl('gsItem2');
      let sub = el.querySelector('.grid-stack-item-content');

      grid.update(el, {id: 'newID', y: 1, content: 'new content'});
      expect(el.gridstackNode.id).toBe('newID');
      expect(el.getAttribute('gs-id')).toBe('newID');
      expect(sub.innerHTML).toBe('new content');
      expect(parseInt(el.getAttribute('gs-x'))).toBe(4);
      expect(parseInt(el.getAttribute('gs-y'))).toBe(1);
      expect(parseInt(el.getAttribute('gs-w'))).toBe(4);
      expect(parseInt(el.getAttribute('gs-h'))).toBe(4);
    });
    it('should change max and constrain a wanted resize >', () => {
      grid = GridStack.init({mode: 'float'});
      let el = findEl('gsItem2');
      expect(el.getAttribute('gs-max-w')).toBe(null);

      grid.update(el, {maxW: 2, w: 5});
      expect(parseInt(el.getAttribute('gs-x'))).toBe(4);
      expect(el.getAttribute('gs-y')).toBe('0');
      expect(parseInt(el.getAttribute('gs-w'))).toBe(2);
      expect(parseInt(el.getAttribute('gs-h'))).toBe(4);
      expect(el.gridstackNode.maxW).toBe(2);
    });
    it('should change max and constrain existing >', () => {
      grid = GridStack.init({mode: 'float'});
      let el = findEl('gsItem2');
      expect(el.getAttribute('gs-max-w')).toBe(null);

      grid.update(el, {maxW: 2});
      expect(parseInt(el.getAttribute('gs-x'))).toBe(4);
      expect(el.getAttribute('gs-y')).toBe('0');
      expect(parseInt(el.getAttribute('gs-w'))).toBe(2);
      expect(parseInt(el.getAttribute('gs-h'))).toBe(4);
      expect(el.gridstackNode.maxW).toBe(2);
    });
    it('should change all max and move, no inf loop! >', () => {
      grid = GridStack.init({mode: 'float'});
      let items = Utils.getElements('.grid-stack-item');

      items.forEach(item => {
        expect(item.getAttribute('gs-max-w')).toBe(null);
        expect(item.getAttribute('gs-max-h')).toBe(null);
      });

      grid.update('.grid-stack-item', {maxW: 2, maxH: 2});
      expect(items[0].getAttribute('gs-x')).toBe('0');
      expect(parseInt(items[1].getAttribute('gs-x'))).toBe(4);
      items.forEach((item: GridItemHTMLElement) => {
        expect(item.getAttribute('gs-y')).toBe('0');
        expect(parseInt(item.getAttribute('gs-h'))).toBe(2);
        expect(parseInt(item.getAttribute('gs-w'))).toBe(2);
        expect(item.gridstackNode.maxW).toBe(2);
        expect(item.gridstackNode.maxH).toBe(2);
      });
    });
  });

  describe('grid.margin >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('should return margin >', () => {
      let options = {
        cellHeight: 80,
        margin: 12
      };
      grid = GridStack.init(options);
      expect(grid.getMargin()).toBe(12);
    });
    it('should return update margin >', () => {
      let options = {
        cellHeight: 80,
        margin: 5
      };
      grid = GridStack.init(options);
      grid.margin('11rem');
      expect(grid.getMargin()).toBe(11);
    });
    it('should change unit >', () => {
      let options = {
        cellHeight: 80,
        margin: 10,
      };
      grid = GridStack.init(options);
      expect(grid.getMargin()).toBe(10);
      grid.margin('10rem');
      expect(grid.getMargin()).toBe(10);
    });
    it('should not update css vars, with same value >', () => {
      let options = {
        cellHeight: 80,
        margin: 5
      };
      let grid: any = GridStack.init(options);
      expect(grid.getMargin()).toBe(5);
      vi.spyOn(grid, '_initMargin');
      grid.margin('5px');
      expect(grid._initMargin).not.toHaveBeenCalled();
      expect(grid.getMargin()).toBe(5);
    });
    it('should set top/bot/left value directly >', () => {
      let options = {
        cellHeight: 80,
        marginTop: 5,
        marginBottom: 0,
        marginLeft: 1,
      };
      let grid: any = GridStack.init(options);
      expect(grid.getMargin()).toBe(undefined);
      expect(grid.opts.marginTop).toBe(5);
      expect(grid.opts.marginBottom).toBe(0);
      expect(grid.opts.marginLeft).toBe(1);
      expect(grid.opts.marginRight).toBe(10); // default value
    });
    it('should set all 4 sides, and overall margin >', () => {
      let options = {
        cellHeight: 80,
        marginTop: 5,
        marginBottom: 5,
        marginLeft: 5,
        marginRight: 5,
      };
      let grid: any = GridStack.init(options);
      expect(grid.getMargin()).toBe(5);
      expect(grid.opts.marginTop).toBe(5);
      expect(grid.opts.marginBottom).toBe(5);
      expect(grid.opts.marginLeft).toBe(5);
      expect(grid.opts.marginRight).toBe(5);
    });
    it('init 2 values >', () => {
      let options = {
        cellHeight: 80,
        margin: '5px 10'
      };
      let grid: any = GridStack.init(options);
      expect(grid.getMargin()).toBe(undefined);
      expect(grid.opts.marginTop).toBe(5);
      expect(grid.opts.marginBottom).toBe(5);
      expect(grid.opts.marginLeft).toBe(10);
      expect(grid.opts.marginRight).toBe(10);
    });
    it('init 4 values >', () => {
      let options = {
        cellHeight: 80,
        margin: '1 2 0em 3'
      };
      let grid = GridStack.init(options);
      expect(grid.getMargin()).toBe(undefined);
      expect(grid.opts.marginTop).toBe(1);
      expect(grid.opts.marginRight).toBe(2);
      expect(grid.opts.marginBottom).toBe(0);
      expect(grid.opts.marginLeft).toBe(3);
    });
    it('set 2 values, should update css vars >', () => {
      let options = {
        cellHeight: 80,
        margin: 5
      };
      let grid = GridStack.init(options); 
      expect(grid.getMargin()).toBe(5);
      grid.margin('1px 0');
      expect(grid.getMargin()).toBe(undefined);
      expect(grid.opts.marginTop).toBe(1);
      expect(grid.opts.marginBottom).toBe(1);
      expect(grid.opts.marginLeft).toBe(0);
      expect(grid.opts.marginRight).toBe(0);
    });
  });

  describe('grid.opts.rtl >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('should add grid-stack-rtl class >', () => {
      let options = {
        cellHeight: 80,
        margin: 5,
        rtl: true
      };
      grid = GridStack.init(options);
      expect(grid.el.classList.contains('grid-stack-rtl')).toBe(true);
    });
    it('should not add grid-stack-rtl class >', () => {
      let options = {
        cellHeight: 80,
        margin: 5
      };
      grid = GridStack.init(options);
      expect(grid.el.classList.contains('grid-stack-rtl')).toBe(false);
    });
    it('should count the columns of getCellFromPixel() from the right >', () => {
      const cells = (rtl: boolean) => {
        grid = GridStack.init({column: 12, row: 2, rtl});
        grid.el.getBoundingClientRect = () => ({left: 100, right: 1300, width: 1200, top: 0, bottom: 200, height: 200, x: 100, y: 0}) as DOMRect;
        const res = [100, 250, 1250].map(left => grid.getCellFromPixel({left, top: 150}, true));
        grid.destroy(false);
        return res;
      };
      expect(cells(false)).toEqual([{x: 0, y: 1}, {x: 1, y: 1}, {x: 11, y: 1}]);
      expect(cells(true)).toEqual([{x: 11, y: 1}, {x: 10, y: 1}, {x: 0, y: 1}]);
    });
  }); 

  describe('grid.enableMove', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('should enable move for future also', () => {
      let options = {
        cellHeight: 80,
        margin: 5,
        disableDrag: true
      };
      grid = GridStack.init(options);
      let items = Utils.getElements('.grid-stack-item');
      items.forEach(el => expect(el.classList.contains('ui-draggable-disabled')).toBe(true));
      expect(grid.opts.disableDrag).toBe(true);

      grid.enableMove(true);
      items.forEach(el => expect(el.classList.contains('ui-draggable-disabled')).toBe(false));
      expect(grid.opts.disableDrag).not.toBe(true);
    });
    it('should disable move for existing only >', () => {
      let options = {
        cellHeight: 80,
        margin: 5
      };
      grid = GridStack.init(options);
      let items = Utils.getElements('.grid-stack-item');
      items.forEach(el => expect(el.classList.contains('ui-draggable-disabled')).toBe(false));
      expect(grid.opts.disableDrag).toBeFalsy();

      grid.enableMove(false);
      items.forEach(el => expect(el.classList.contains('ui-draggable-disabled')).toBe(true));
      expect(grid.opts.disableDrag).toBe(true);
    });
    it('should move/resize a single item only >', () => {
      grid = GridStack.init({cellHeight: 80});
      const el = findEl('gsItem1');

      grid.movable(el, false);
      grid.resizable(el, false);
      expect(el.classList.contains('ui-draggable-disabled')).toBe(true);
      expect(el.classList.contains('ui-resizable-disabled')).toBe(true);
      expect(findEl('gsItem2').classList.contains('ui-draggable-disabled')).toBe(false);
      expect(grid.opts.disableDrag).toBeFalsy(); // grid wide setting untouched

      grid.movable(el, true);
      grid.resizable(el, true);
      expect(el.classList.contains('ui-draggable-disabled')).toBe(false);
      expect(el.classList.contains('ui-resizable-disabled')).toBe(false);
    });
    it('should not move/resize items of a static grid >', () => {
      grid = GridStack.init({staticGrid: true});
      const el = findEl('gsItem1');
      grid.movable(el, true);
      grid.resizable(el, true);
      expect(el.classList.contains('ui-draggable')).toBe(false);
    });
  });

  describe('mouse drag/resize on a grid item >', () => {
    const mouse = (type: string, x: number, y: number, target: EventTarget = document) => {
      target.dispatchEvent(new MouseEvent(type, {bubbles: true, cancelable: true, button: 0, clientX: x, clientY: y}));
    };
    const origRect = Element.prototype.getBoundingClientRect;

    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
      // jsdom has no layout and returns 0x0 for everything, which makes the drag scale math
      // divide by zero - give every element a real box so the gesture math stays finite
      Element.prototype.getBoundingClientRect = function(this: Element) {
        const w = this.classList?.contains('grid-stack') ? 960 : 320;
        return {x: 0, y: 0, left: 0, top: 0, right: w, bottom: 160, width: w, height: 160, toJSON: () => ({})} as DOMRect;
      };
    });
    afterEach(() => {
      Element.prototype.getBoundingClientRect = origRect;
      delete (document as unknown as {elementFromPoint?: unknown}).elementFromPoint;
      document.body.removeChild(document.getElementById('gs-cont'));
    });

    it('should fire the grid dragstart/dragstop events >', () => {
      grid = GridStack.init({cellHeight: 80});
      const dragstart = vi.fn(), dragstop = vi.fn();
      grid.on('dragstart', dragstart).on('dragstop', dragstop);
      const el = findEl('gsItem1');

      mouse('mousedown', 10, 10, el.querySelector('.grid-stack-item-content')!);
      mouse('mousemove', 60, 60);
      expect(dragstart).toHaveBeenCalled();
      expect(grid.el.classList.contains('grid-stack-dragging')).toBe(true);

      mouse('mouseup', 60, 60);
      expect(dragstop).toHaveBeenCalled();
      expect(find('gsItem1')).toBeDefined(); // item still in the grid
    });

    it('should accept a widget dragged in from outside (acceptWidgets) >', () => {
      grid = GridStack.init({acceptWidgets: true, cellHeight: 80});
      // sidebar item as documented: .grid-stack-item for acceptWidgets:true, size via data-gs-widget JSON
      document.body.insertAdjacentHTML('afterbegin',
        '<div class="sidebar"><div class="grid-stack-item" data-gs-widget=\'{"w":2,"h":2,"content":"new item"}\'>drag me</div></div>');
      GridStack.setupDragIn('.sidebar > .grid-stack-item');
      const sb = document.querySelector('.sidebar > .grid-stack-item') as HTMLElement;
      expect(grid.engine.nodes.length).toBe(2);

      mouse('mousedown', 5, 5, sb);
      mouse('mousemove', 40, 40); // drag starts outside the grid
      (document as unknown as {elementFromPoint: () => Element}).elementFromPoint = () => grid.el; // then it's over it (jsdom has no layout)
      mouse('mousemove', 300, 100);
      mouse('mouseup', 300, 100); // drop it

      expect(grid.engine.nodes.length).toBe(3);
      const added = grid.engine.nodes.find(n => n.w === 2 && n.h === 2)!;
      expect(added).toBeDefined();
      expect(added.grid).toBe(grid);
      document.querySelector('.sidebar')!.remove();
    });

    it('should fire the grid resizestart/resizestop events >', () => {
      grid = GridStack.init({cellHeight: 80});
      const resizestart = vi.fn(), resizestop = vi.fn();
      grid.on('resizestart', resizestart).on('resizestop', resizestop);
      const handle = findEl('gsItem1').querySelector('.ui-resizable-se')!;

      mouse('mousedown', 100, 100, handle);
      mouse('mousemove', 160, 170);
      expect(resizestart).toHaveBeenCalled();

      mouse('mouseup', 160, 170);
      expect(resizestop).toHaveBeenCalled();
      expect(find('gsItem1')).toBeDefined();
    });
  });

  describe('GridStack.setupDragIn() >', () => {
    let side: HTMLElement;
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', '<div class="sidebar"><div class="sb-item">a</div><div class="sb-item">b</div></div>');
      side = document.querySelector('.sidebar')!;
    });
    afterEach(() => side.remove());

    it('should make outside items draggable and carry their widget definition >', () => {
      GridStack.setupDragIn('.sb-item', undefined, [{w: 2, h: 3}, {w: 1, h: 1}]);

      const items = Array.from(side.children) as GridItemHTMLElement[];
      items.forEach(el => expect(GridStack.getDD().isDraggable(el)).toBe(true));
      expect(items[0].gridstackNode).toEqual({w: 2, h: 3});
      expect(items[1].gridstackNode).toEqual({w: 1, h: 1});
    });

    it('should be safe to call again on the same items >', () => {
      GridStack.setupDragIn('.sb-item', undefined, [{w: 2, h: 3}]);
      GridStack.setupDragIn('.sb-item', undefined, [{w: 5, h: 5}]);

      const el = side.firstElementChild as GridItemHTMLElement;
      expect(GridStack.getDD().isDraggable(el)).toBe(true);
      expect(el.gridstackNode).toEqual({w: 5, h: 5});
    });
  });

  describe('grid.columnOpts responsive >', () => {
    const savedWidth = window.innerWidth;
    const setWindowWidth = (w: number) => Object.defineProperty(window, 'innerWidth', {value: w, writable: true, configurable: true});
    /** window resize the grid reacts to */
    const resizeTo = (w: number) => { setWindowWidth(w); grid.onResize(w); };

    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
      setWindowWidth(savedWidth);
    });

    it('should pick the column count of the matching breakpoint >', () => {
      // passed out of order on purpose - the order shouldn't matter
      grid = GridStack.init({columnOpts: {breakpointForWindow: true, breakpoints: [{w: 500, c: 3}, {w: 700, c: 6}]}});
      expect(grid.getColumn()).toBe(12);

      resizeTo(600);
      expect(grid.getColumn()).toBe(6);
      resizeTo(400);
      expect(grid.getColumn()).toBe(3);
      resizeTo(1000); // wider than any breakpoint -> back to the max
      expect(grid.getColumn()).toBe(12);
    });

    it('should derive the column count from columnWidth >', () => {
      grid = GridStack.init({columnOpts: {breakpointForWindow: true, columnWidth: 100}});
      resizeTo(350);
      expect(grid.getColumn()).toBe(4);
      resizeTo(2000); // capped by columnMax
      expect(grid.getColumn()).toBe(12);
    });

    it('should handle columnOpts set later like the ones passed to init() >', () => {
      setWindowWidth(1000);
      grid = GridStack.init();
      // passed out of order on purpose - the order shouldn't matter
      const columnOpts = {breakpointForWindow: true, breakpoints: [{w: 500, c: 3}, {w: 700, c: 6}]};
      grid.updateOptions({columnOpts});
      expect(grid.getColumn()).toBe(12);
      resizeTo(600);
      expect(grid.getColumn()).toBe(6);
      resizeTo(400);
      expect(grid.getColumn()).toBe(3);
      resizeTo(1000); // wider than any breakpoint -> back to the max
      expect(grid.getColumn()).toBe(12);
      expect(columnOpts.breakpoints[0].w).toBe(500); // caller's object isn't changed

      grid.updateOptions({columnOpts: {breakpointForWindow: true, columnWidth: 100}});
      expect(grid.getColumn()).toBe(10);
      resizeTo(350);
      expect(grid.getColumn()).toBe(4);
      resizeTo(2000); // capped by columnMax
      expect(grid.getColumn()).toBe(12);
    });

    it('should stop responding once columnOpts is removed >', () => {
      grid = GridStack.init({columnOpts: {breakpointForWindow: true, columnWidth: 100}});
      grid.updateOptions({columnOpts: null});
      const column = grid.getColumn();
      resizeTo(350);
      expect(grid.getColumn()).toBe(column);
    });
  });

  describe('grid.rotate() >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('should swap w/h and the min/max constrains >', () => {
      grid = GridStack.init({cellHeight: 80});
      grid.update(findEl('gsItem1'), {minW: 1, maxW: 6, minH: 2, maxH: 3});

      grid.rotate(findEl('gsItem1'));

      const n = find('gsItem1');
      expect(n.w).toBe(2); // was 4x2
      expect(n.h).toBe(4);
      expect(n.minW).toBe(2); expect(n.maxW).toBe(3);
      expect(n.minH).toBe(1); expect(n.maxH).toBe(6);
    });
    it('should move a constrain set on one side only to the other side >', () => {
      grid = GridStack.init({cellHeight: 80});
      grid.update(findEl('gsItem1'), {minW: 3}); // 4x2
      const size = () => { const {w, h, minW, minH, maxW, maxH} = find('gsItem1'); return {w, h, minW, minH, maxW, maxH}; };
      const before = size();

      grid.rotate(findEl('gsItem1'));
      expect(size()).toEqual({w: 2, h: 4, minW: undefined, minH: 3, maxW: undefined, maxH: undefined});
      grid.rotate(findEl('gsItem1'));
      expect(size()).toEqual(before);

      grid.update(findEl('gsItem1'), {minW: 0, maxH: 3});
      grid.rotate(findEl('gsItem1'));
      expect(size()).toEqual({w: 2, h: 4, minW: undefined, minH: undefined, maxW: 3, maxH: undefined});
    });
    it('should not rotate a locked/no-resize item >', () => {
      grid = GridStack.init({cellHeight: 80});
      grid.update(findEl('gsItem1'), {noResize: true});

      grid.rotate(findEl('gsItem1'));

      expect(find('gsItem1').w).toBe(4); // unchanged
      expect(find('gsItem1').h).toBe(2);
    });
  });

  describe('grid.enableResize >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('should enable resize >', () => {
      let options = {
        cellHeight: 80,
        margin: 5,
        disableResize: true
      };
      grid = GridStack.init(options);
      expect(grid.opts.disableResize).toBe(true);
      let items = Utils.getElements('.grid-stack-item');
      let dd = GridStack.getDD();
      expect(dd).not.toBe(null); // sanity test to verify type
      items.forEach(el => {
        expect(dd.isResizable(el)).toBe(false);
        expect(dd.isDraggable(el)).toBe(true);
      });
      grid.enableResize(true);
      expect(grid.opts.disableResize).not.toBe(true);
      items.forEach(el => {
        expect(dd.isResizable(el)).toBe(true);
        expect(dd.isDraggable(el)).toBe(true);
      });
    });
    it('should disable resize >', () => {
      let options = {
        cellHeight: 80,
        margin: 5
      };
      grid = GridStack.init(options);
      expect(grid.opts.disableResize).toBeFalsy();
      let items = Utils.getElements('.grid-stack-item');
      let dd = GridStack.getDD();
      items.forEach(el => expect(dd.isResizable(el)).toBe(true));
      grid.enableResize(false);
      expect(grid.opts.disableResize).toBe(true);
      items.forEach(el => {
        expect(dd.isResizable(el)).toBe(false);
        expect(dd.isDraggable(el)).toBe(true);
      });
    });
  });

  describe('grid.enable >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('should enable movable and resizable >', () => {
      let options = {
        cellHeight: 80,
        margin: 5
      };
      grid = GridStack.init(options);
      let items = Utils.getElements('.grid-stack-item');
      let dd = GridStack.getDD();
      grid.enableResize(false);
      grid.enableMove(false);
      items.forEach(el => {
        expect(el.classList.contains('ui-draggable-disabled')).toBe(true);
        expect(dd.isResizable(el)).toBe(false);
        expect(dd.isDraggable(el)).toBe(false);
      });
      grid.enable();
      items.forEach(el => {
        expect(el.classList.contains('ui-draggable-disabled')).toBe(false);
        expect(dd.isResizable(el)).toBe(true);
        expect(dd.isDraggable(el)).toBe(true);
      });
    });
  });

  describe('grid.enable >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('should lock widgets >', () => {
      let options = {
        cellHeight: 80,
        margin: 5
      };
      grid = GridStack.init(options);
      grid.update('.grid-stack-item', {locked: true});
      Utils.getElements('.grid-stack-item').forEach(item => {
        expect(item.getAttribute('gs-locked')).toBe('true');
      })
    });
    it('should unlock widgets >', () => {
      let options = {
        cellHeight: 80,
        margin: 5
      };
      grid = GridStack.init(options);
      grid.update('.grid-stack-item', {locked: false});
      Utils.getElements('.grid-stack-item').forEach(item => {
        expect(item.getAttribute('gs-locked')).toBe(null);
      })
    });
  });

  describe('custom grid placement #1054 >', () => {
    let HTML = 
    '<div style="w: 800px; h: 600px" id="gs-cont">' +
    '  <div class="grid-stack">' +
    '    <div class="grid-stack-item" gs-x="0" gs-y="0" gs-w="12" gs-h="9">' +
    '      <div class="grid-stack-item-content"></div>' +
    '    </div>' +
    '    <div class="grid-stack-item" gs-x="0" gs-y="9" gs-w="12" gs-h="5">' +
    '      <div class="grid-stack-item-content"></div>' +
    '    </div>' +
    '    <div class="grid-stack-item" gs-x="0" gs-y="14" gs-w="7" gs-h="6">' +
    '      <div class="grid-stack-item-content"></div>' +
    '    </div>' +
    '    <div class="grid-stack-item" gs-x="7" gs-y="14" gs-w="5" gs-h="6">' +
    '      <div class="grid-stack-item-content"></div>' +
    '    </div>' +
    '  </div>' +
    '</div>';
    let pos = [{x:0, y:0, w:12, h:9}, {x:0, y:9, w:12, h:5}, {x:0, y:14, w:7, h:6}, {x:7, y:14, w:5, h:6}];
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', HTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('should have correct position >', () => {
      let items = Utils.getElements('.grid-stack-item');
      items.forEach((el, i) => {
        expect(parseInt(el.getAttribute('gs-x'))).toBe(pos[i].x);
        expect(parseInt(el.getAttribute('gs-y'))).toBe(pos[i].y);
        expect(parseInt(el.getAttribute('gs-w'))).toBe(pos[i].w);
        expect(parseInt(el.getAttribute('gs-h'))).toBe(pos[i].h);
      });
    });
  });

  describe('grid.compact >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('should move all 3 items to top-left with no space >', () => {
      grid = GridStack.init({mode: 'float'});

      let el3 = grid.addWidget({x: 3, y: 5});
      expect(parseInt(el3.getAttribute('gs-x'))).toBe(3);
      expect(parseInt(el3.getAttribute('gs-y'))).toBe(5);

      grid.compact();
      expect(parseInt(el3.getAttribute('gs-x'))).toBe(8);
      expect(el3.getAttribute('gs-y')).toBe('0');
    });
    it('not move locked item >', () => {
      grid = GridStack.init({mode: 'float'});

      let el3 = grid.addWidget({x: 3, y: 5, locked: true, noMove: true});
      expect(parseInt(el3.getAttribute('gs-x'))).toBe(3);
      expect(parseInt(el3.getAttribute('gs-y'))).toBe(5);

      grid.compact();
      expect(parseInt(el3.getAttribute('gs-x'))).toBe(3);
      expect(parseInt(el3.getAttribute('gs-y'))).toBe(5);
    });
  });

  describe('gridOption locked #1181 >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackEmptyHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('not move locked item, size down added one >', () => {
      grid = GridStack.init();
      let el1 = grid.addWidget({x: 0, y: 1, w: 12,  locked: true});
      expect(el1.getAttribute('gs-x')).toBe('0');
      expect(parseInt(el1.getAttribute('gs-y'))).toBe(1);

      let el2 = grid.addWidget({x: 2, y: 0, h: 3});
      expect(el1.getAttribute('gs-x')).toBe('0');
      expect(parseInt(el1.getAttribute('gs-y'))).toBe(1);
      expect(parseInt(el2.getAttribute('gs-x'))).toBe(2);
      expect(parseInt(el2.getAttribute('gs-y'))).toBe(2);
      expect(parseInt(el2.getAttribute('gs-h'))).toBe(3);
    });

  });

  describe('nested grids >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackNestedHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('should both init, second with nested class >', () => {
      grids = GridStack.initAll();
      expect(grids.length).toBe(2);
      expect(grids[0].el.classList.contains('grid-stack-nested')).toBe(false);
      expect(grids[1].el.classList.contains('grid-stack-nested')).toBe(true);
    });
  });

  describe('GridStack.addGrid() >', () => {
    let parent: HTMLElement;
    beforeEach(() => {
      parent = document.createElement('div');
      document.body.appendChild(parent);
    });
    afterEach(() => {
      grid?.destroy();
      grid = undefined!;
      parent.remove();
    });

    it('should create the grid and its children under the given parent >', () => {
      grid = GridStack.addGrid(parent, {children: [{id: 'a', x: 0, y: 0, w: 2}, {id: 'b', x: 4, y: 0}]})!;
      expect(grid).not.toBeNull();
      expect(parent.querySelector('.grid-stack')).toBe(grid.el);
      expect(grid.engine.nodes.length).toBe(2);
      expect(find('a').w).toBe(2);
      expect(find('b').x).toBe(4);
    });

    it('should re-use the parent when it is already a grid element >', () => {
      parent.classList.add('grid-stack');
      grid = GridStack.addGrid(parent, {children: [{id: 'a'}]})!;
      expect(grid.el).toBe(parent);
    });

    it('should load into the existing grid when called twice >', () => {
      grid = GridStack.addGrid(parent, {children: [{id: 'a'}]})!;
      const again = GridStack.addGrid(grid.el, {children: [{id: 'b'}, {id: 'c'}]})!;
      expect(again).toBe(grid);
      expect(grid.engine.nodes.map(n => n.id)).toEqual(['b', 'c']);
    });

    it('should create the nested grid when loading it over a regular item >', () => {
      const layout = [{id: 'a', x: 0, y: 0, w: 4, h: 4, subGridOpts: {children: [{id: 'kid', x: 1, y: 0, w: 2}]}}];
      grid = GridStack.addGrid(parent, {children: [{id: 'a', x: 0, y: 0, w: 4, h: 4}]})!;
      const el = findEl('a');
      grid.load(Utils.cloneDeep(layout));

      expect(findEl('a')).toBe(el); // updated, not re-created
      const sub = find('a').subGrid!;
      expect(sub.el.parentElement!.parentElement).toBe(el);
      expect(sub.parentGridNode).toBe(find('a'));
      expect(sub.getColumn()).toBe(4);
      expect(sub.getGridItems().length).toBe(1);
      expect(grid.save(false)).toEqual(layout);

      layout[0].subGridOpts.children[0].x = 0;
      grid.load(Utils.cloneDeep(layout));
      expect(find('a').subGrid).toBe(sub); // still the same one
      expect(grid.save(false)).toEqual(layout);
    });

    it('should create a nested grid from subGridOpts and save it back >', () => {
      grid = GridStack.addGrid(parent, {children: [
        {id: 'sub', w: 4, h: 4, subGridOpts: {children: [{id: 'kid', w: 2}]}}
      ]})!;
      const sub = find('sub').subGrid!;
      expect(sub).toBeDefined();
      expect(sub.el.classList.contains('grid-stack-nested')).toBe(true);
      expect(sub.engine.nodes.length).toBe(1);

      const saved = grid.save() as GridStackWidget[];
      expect(saved[0].subGridOpts!.children!.length).toBe(1);
      expect(saved[0].subGridOpts!.children![0].id).toBe('kid');
    });

    const margins = (g: GridStack) => ['top', 'right', 'bottom', 'left'].map(side => g.el.style.getPropertyValue('--gs-item-margin-' + side));
    it('should keep the margin unit when saved and loaded back >', () => {
      const all: [string, GridStackOptions][] = [
        ['1rem', {margin: '1rem'}],
        ['10rem', {margin: '10rem'}],
        ['5px', {margin: 5}],
        ['1rem 2rem', {marginTop: '1rem', marginRight: '2rem', marginBottom: '1rem', marginLeft: '2rem'}],
        ['1px 1rem', {marginTop: 1, marginRight: '1rem', marginBottom: 1, marginLeft: '1rem'}],
      ];
      all.forEach(([margin, opts]) => {
        grid = GridStack.addGrid(parent, {margin})!;
        const before = margins(grid);
        expect(before[0]).toBe(margin.split(' ')[0]);
        const saved = grid.save(true, true) as GridStackOptions;
        expect(saved).toEqual({...opts, children: []});
        grid.destroy();
        grid = GridStack.addGrid(parent, saved)!;
        expect(margins(grid)).toEqual(before);
        grid.destroy();
      });
    });

    it('should inherit the parent margin with its unit in a nested grid >', () => {
      grid = GridStack.addGrid(parent, {margin: '1rem', children: [
        {id: 'sub', w: 4, h: 4, subGridOpts: {children: [{id: 'kid', w: 2}]}}
      ]})!;
      const sub = find('sub').subGrid!;
      expect(margins(sub)).toEqual(['1rem', '1rem', '1rem', '1rem']);
      sub.margin(5); // a plain number is still px when changed later
      expect(margins(sub)).toEqual(['5px', '5px', '5px', '5px']);
    });

    it('should keep a plain number side as px when the parent margin has another unit >', () => {
      grid = GridStack.addGrid(parent, {margin: '1rem', children: [{id: 'sub', w: 4, h: 4, subGridOpts: {marginTop: 5, children: [{}]}}]})!;
      expect(margins(find('sub').subGrid!)).toEqual(['5px', '1rem', '1rem', '1rem']);
      const saved = grid.save(true, true) as GridStackOptions;
      expect(saved.children![0].subGridOpts).toMatchObject({marginTop: 5, marginRight: '1rem', marginBottom: '1rem', marginLeft: '1rem'});
      grid.destroy();
      grid = GridStack.addGrid(parent, saved)!;
      expect(margins(find('sub').subGrid!)).toEqual(['5px', '1rem', '1rem', '1rem']);
    });

    it('should use the margin and cellHeight set in subGridOpts rather than the parent ones >', () => {
      grid = GridStack.addGrid(parent, {margin: '1rem', cellHeight: '5rem', children: [
        {id: 'own', w: 4, h: 4, subGridOpts: {margin: 5, cellHeight: 50, children: [{id: 'a'}]}},
        {id: 'side', w: 4, h: 4, subGridOpts: {margin: '2px 4px', children: [{id: 'b'}]}},
        {id: 'inherit', w: 4, h: 4, subGridOpts: {children: [{id: 'c'}]}}
      ]})!;
      const css = (id: string, name: string) => find(id).subGrid!.el.style.getPropertyValue(name);
      expect(css('own', '--gs-item-margin-top')).toBe('5px');
      expect(css('own', '--gs-item-margin-left')).toBe('5px');
      expect(css('own', '--gs-cell-height')).toBe('50px');
      expect(css('side', '--gs-item-margin-top')).toBe('2px');
      expect(css('side', '--gs-item-margin-left')).toBe('4px');
      expect(css('inherit', '--gs-cell-height')).toBe('5rem');
    });

    it('should use the margin of the parent subGridOpts template >', () => {
      grid = GridStack.addGrid(parent, {margin: 20, subGridOpts: {margin: 5}, children: [
        {id: 'sub', w: 4, h: 4, subGridOpts: {children: [{id: 'a'}]}}
      ]})!;
      expect(grid.getMargin()).toBe(20);
      expect(find('sub').subGrid!.getMargin()).toBe(5);
    });

    it('should keep a Date in the widget data >', () => {
      const widget = (time: number) => ({id: 'a', props: {due: new Date(time)}}) as GridStackWidget;
      const due = () => (grid.save(false) as any)[0].props.due;
      grid = GridStack.addGrid(parent, {children: [widget(1)]})!;
      expect(due()).toEqual(new Date(1));
      grid.update(findEl('a'), widget(2));
      expect(due()).toEqual(new Date(2));
      grid.load([widget(3)]);
      expect(due()).toEqual(new Date(3));
    });

    it('should turn an item into a sub grid and back >', () => {
      grid = GridStack.addGrid(parent, {children: [{id: 'a'}, {id: 'b'}]})!;
      grid.makeSubGrid(findEl('a'));
      const sub = find('a').subGrid!;
      expect(sub).toBeDefined();
      expect(sub.engine.nodes.length).toBe(1); // 'a' content moved inside

      sub.removeAsSubGrid();
      expect(grid.engine.nodes.find(n => n.subGrid)).toBeUndefined();
    });
  });

  describe('two grids >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridHTML);
      document.body.insertAdjacentHTML('afterbegin', gridHTML);
    });
    afterEach(() => {
      let els = document.body.querySelectorAll('.grid-stack');
      expect(els.length).toBe(2);
      els.forEach(g => g.remove());
    });
    it('should not remove incorrect child >', () => {
      grids = GridStack.initAll();
      expect(grids.length).toBe(2);
      expect(grids[0].engine.nodes.length).toBe(2);
      expect(grids[1].engine.nodes.length).toBe(2);
      // should do nothing
      grids[0].removeWidget( grids[1].engine.nodes[0].el );
      expect(grids[0].engine.nodes.length).toBe(2);
      expect(grids[0].el.children.length).toBe(2);
      expect(grids[1].engine.nodes.length).toBe(2);
      expect(grids[1].el.children.length).toBe(2);
      // should empty with no errors
      grids[1].removeAll();
      expect(grids[0].engine.nodes.length).toBe(2);
      expect(grids[0].el.children.length).toBe(2);
      expect(grids[1].engine.nodes.length).toBe(0);
      expect(grids[1].el.children.length).toBe(0);
    });
    it('should remove 1 child >', () => {
      grids = GridStack.initAll();
      grids[1].removeWidget( grids[1].engine.nodes[0].el );
      expect(grids[0].engine.nodes.length).toBe(2);
      expect(grids[0].el.children.length).toBe(2);
      expect(grids[1].engine.nodes.length).toBe(1);
      expect(grids[1].el.children.length).toBe(1);
    });
  });

  describe('grid.on events >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('add 3 single events >', () => {
      grid = GridStack.init();
      let fcn = (event: Event) => {};
      grid.on('added', fcn).on('enable', fcn).on('dragstart', fcn);
      expect((grid as any)._gsEventHandler.enable).not.toBe(undefined);
      grid.off('added').off('enable').off('dragstart');
      expect((grid as any)._gsEventHandler.enable).toBe(undefined);
    });
    it('add 3 events >', () => {
      let grid: any = GridStack.init(); // prevent TS check for string combine...
      let fcn = (event: CustomEvent) => {};
      grid.on('added enable dragstart', fcn);
      expect((grid as any)._gsEventHandler.enable).not.toBe(undefined);
      grid.off('added enable dragstart');
      expect((grid as any)._gsEventHandler.enable).toBe(undefined);
    });

  });

  describe('save & load >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('should round trip print options through DOM and save >', () => {
      grid = GridStack.init();
      const el = findEl('gsItem1');
      grid.update(el, {print: {pageBreak: true, hide: true, orientation: 'landscape', breakInside: true}});
      expect(el.getAttribute('gs-page-break')).toBe('true');
      expect(el.classList.contains('gs-print-hide')).toBe(true);
      expect(el.getAttribute('gs-print-orientation')).toBe('landscape');
      expect(el.getAttribute('gs-break-inside')).toBe('true');

      // a grid re-created from that same DOM reads them back...
      grid.destroy(false);
      grid = GridStack.init();
      expect(find('gsItem1').print).toEqual({pageBreak: true, hide: true, orientation: 'landscape', breakInside: true});

      // ...and they survive save()
      const saved = grid.save() as GridStackWidget[];
      expect(saved[0].print).toEqual({pageBreak: true, hide: true, orientation: 'landscape', breakInside: true});
    });
    it('save layout >', () => {
      grid = GridStack.init({maxRow: 10});
      let layout = grid.save(false);
      expect(layout).toEqual([{x:0, y:0, w:4, h:2, id:'gsItem1'}, {x:4, y:0, w:4, h:4, id:'gsItem2'}]);
      layout = grid.save();
      expect(layout).toEqual([{x:0, y:0, w:4, h:2, id:'gsItem1', content:'item 1 text'}, {x:4, y:0, w:4, h:4, id:'gsItem2', content:'item 2 text'}]);
      layout = grid.save(true);
      expect(layout).toEqual([{x:0, y:0, w:4, h:2, id:'gsItem1', content:'item 1 text'}, {x:4, y:0, w:4, h:4, id:'gsItem2', content:'item 2 text'}]);
    });
    it('save layout full >', () => {
      grid = GridStack.init({maxRow: 10, _foo: 'bar'} as any); // using bogus 'internal' field (stripped)
      let layout = grid.save(false, true);
      expect(layout).toEqual({maxRow: 10, children: [{x:0, y:0, w:4, h:2, id:'gsItem1'}, {x:4, y:0, w:4, h:4, id:'gsItem2'}]});
      layout = grid.save(true, true);
      expect(layout).toEqual({maxRow: 10, children: [{x:0, y:0, w:4, h:2, id:'gsItem1', content:'item 1 text'}, {x:4, y:0, w:4, h:4, id:'gsItem2', content:'item 2 text'}]});
    });
    it('should save the content of a lazy widget not shown yet >', () => {
      grid = GridStack.init({lazyLoad: true});
      const item = grid.addWidget({id: 'lazy', content: 'hello'});
      const text = () => item.querySelector('.grid-stack-item-content').textContent;
      expect(text()).toBe(''); // waits until it is scrolled into view

      const lazy = () => grid.save().find((n: GridStackNode) => n.id === 'lazy');
      expect(lazy().content).toBe('hello');
      expect('visibleObservable' in lazy()).toBe(false); // or it would never render once loaded back
      expect(grid.save(false).find((n: GridStackNode) => n.id === 'lazy')).toEqual({id: 'lazy', x: 8, y: 0});

      // same as before once rendered
      const calls = (IntersectionObserver as any).mock.calls;
      calls[calls.length - 1][0]([{isIntersecting: true}]);
      expect(text()).toBe('hello');
      expect(lazy().content).toBe('hello');
      item.querySelector('.grid-stack-item-content').innerHTML = '<b>changed</b>';
      expect(lazy().content).toBe('<b>changed</b>');
    });
    it('should not escape plain text content when saving >', () => {
      grid = GridStack.init();
      const item = grid.addWidget({id: 'text', content: 'Q&A <1>'});
      const content = () => item.querySelector('.grid-stack-item-content');
      const save = () => grid.save().find((n: GridStackNode) => n.id === 'text').content;
      expect(content().textContent).toBe('Q&A <1>');
      expect(save()).toBe('Q&A <1>');
      grid.load(grid.save());
      expect(content().textContent).toBe('Q&A <1>');

      // html is still saved as such, even if it reads the same
      content().innerHTML = '<b>Q&amp;A &lt;1&gt;</b>';
      expect(save()).toBe('<b>Q&amp;A &lt;1&gt;</b>');
    });
    it('load move 1 item, delete others >', () => {
      grid = GridStack.init();
      grid.load([{x:2, h:1, id:'gsItem2'}]);
      let layout = grid.save(false);
      expect(layout).toEqual([{x:0, y:0, id:'gsItem2'}]);
    });
    it('load add new, delete others >', () => {
      grid = GridStack.init();
      grid.load([{w:2, y:0, h:1, id:'gsItem3'}], true);
      let layout = grid.save(false);
      expect(layout).toEqual([{x:0, y:0, w:2, id:'gsItem3'}]);
    });
    it('load 1 item only, no remove >', () => {
      grid = GridStack.init();
      grid.load([{h:3, id:'gsItem1'}], false);
      let layout = grid.save(false);
      expect(layout).toEqual([{x:0, y:0, h:3, id:'gsItem1'}, {x:4, y:0, w:4, h:4, id:'gsItem2'}]);
    });
    it('load 1 item only with callback >', () => {
      grid = GridStack.init();
      grid.load([{h:3, id:'gsItem1'}], () => null);
      let layout = grid.save(false);
      expect(layout).toEqual([{x:0, y:0, h:3, id:'gsItem1'}]);
    });
  });

  describe('load >', () => {
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('after init #1693 >', () => {
      grid = GridStack.init();
      grid.load([{id:'gsItem1',x:0,y:0,w:5,h:1},{id:'gsItem2',x:6,y:0,w:2,h:2}]);

      let el1 = document.getElementById('item1')
      expect(el1.getAttribute('gs-x')).toBe('0');
      expect(el1.getAttribute('gs-y')).toBe('0');
      expect(parseInt(el1.getAttribute('gs-w'))).toBe(5);
      expect(el1.getAttribute('gs-h')).toBe(null);

      let el2 = document.getElementById('item2')
      expect(parseInt(el2.getAttribute('gs-x'))).toBe(6);
      expect(el2.getAttribute('gs-y')).toBe('0');
      expect(parseInt(el2.getAttribute('gs-w'))).toBe(2);
      expect(parseInt(el2.getAttribute('gs-h'))).toBe(2);
    });
    it('after init replace nodes >', () => {
      grid = GridStack.init();
      expect(document.getElementById('item1')).not.toBe(null);
      expect(document.getElementById('item2')).not.toBe(null);

      // this will replace with 2 new nodes
      grid.load([{id:'new1',x:0,y:0,w:5,h:1},{id:'new2',x:6,y:0,w:2,h:2}]);
      expect(grid.engine.nodes.length).toBe(2);

      expect(document.getElementById('item1')).toBe(null);
      let el1 = grid.engine.nodes.find(n => n.id === 'new1').el;
      expect(el1.getAttribute('gs-x')).toBe('0');
      expect(el1.getAttribute('gs-y')).toBe('0');
      expect(parseInt(el1.getAttribute('gs-w'))).toBe(5);
      expect(el1.getAttribute('gs-h')).toBe(null);

      expect(document.getElementById('item2')).toBe(null);
      let el2 = grid.engine.nodes.find(n => n.id === 'new2').el;
      expect(parseInt(el2.getAttribute('gs-x'))).toBe(6);
      expect(el2.getAttribute('gs-y')).toBe('0');
      expect(parseInt(el2.getAttribute('gs-w'))).toBe(2);
      expect(parseInt(el2.getAttribute('gs-h'))).toBe(2);
    });
  });

  describe('load empty >', () => {
    let items: GridStackWidget[];
    let grid: GridStack;
    const test = () => {
      items.forEach(item => {
        const n = grid.engine.nodes.find(n => n.id === item.id);
        if (item.y) expect(parseInt(n.el.getAttribute('gs-y'))).toBe(item.y!);
        else expect(n.el.getAttribute('gs-y')).toBe('0');
      });
    }
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackEmptyHTML);
      items = [
        {id: '0', x: 0, y: 0},
        {id: '1', x: 0, y: 1},
        {id: '2', x: 0, y: 2},
        {id: '3', x: 0, y: 3},
      ];
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('update collision >', () => {
      grid = GridStack.init({children: items});
      const n = grid.engine.nodes[0];
      test();

      grid.update(n.el!, {h:5});
      items[1].y = 5; items[2].y = 6; items[3].y = 7;
      test();

      grid.update(n.el!, {h:1});
      items[1].y = 1; items[2].y = 2; items[3].y = 3;
      test();
    });
    it('load collision 2208 >', () => {
      grid = GridStack.init({children: items});
      test();

      items[0].h = 5;
      grid.load(items);
      items[1].y = 5; items[2].y = 6; items[3].y = 7;
      test();

      items[0].h = 1;
      grid.load(items);
      items[1].y = 1; items[2].y = 2; items[3].y = 3;
      test();
    });
    it('load full collision 2208 >', () => {
      grid = GridStack.init({children: items});
      test();

      items[0].h = 5;
      grid.load(grid.engine.nodes.map((n, index) => {
        if (index === 0) return {...n, h: 5}
        return n;
      }));
      items[1].y = 5; items[2].y = 6; items[3].y = 7;
      test();

      items[0].h = 1;
      grid.load(grid.engine.nodes.map((n, index) => {
        if (index === 0) return {...n, h: 1}
        return n;
      }));
      items[1].y = 1; items[2].y = 2; items[3].y = 3;
      test();
    });
  });

  // Note: Stylesheet tests moved to E2E tests
  // where real browser CSS engines can provide accurate getComputedStyle() values
  // describe('stylesheet', () => {});

  
  describe('sizeToContent >', () => {
    let sized: (string | undefined)[];
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackEmptyHTML);
      sized = [];
      GridStack.resizeToContentCB = el => sized.push(el.gridstackNode!.id);
    });
    afterEach(() => {
      delete GridStack.resizeToContentCB;
      document.body.removeChild(document.getElementById('gs-cont')!);
    });
    it('should follow update() >', () => {
      grid = GridStack.init({cellHeight: 50, children: [{id: 'a', content: 'one'}, {id: 'b'}]});
      const el = findEl('a');
      expect(sized).toEqual([]);

      grid.update(el, {sizeToContent: true});
      expect(sized).toEqual(['a']);
      expect(el.classList.contains('size-to-content')).toBe(true);

      grid.update(el, {content: 'two'});
      expect(sized).toEqual(['a', 'a']);

      grid.update(el, {noMove: true}); // nothing to do with the content
      expect(sized).toEqual(['a', 'a']);

      grid.update(el, {sizeToContent: false});
      grid.update(el, {content: 'three'});
      expect(sized).toEqual(['a', 'a']);
      expect(el.classList.contains('size-to-content')).toBe(false);
    });
    it('should resize once when the width and content change together >', () => {
      vi.useFakeTimers();
      try {
        grid = GridStack.init({cellHeight: 50, animate: true, children: [{id: 'a', content: 'one', sizeToContent: true}, {id: 'b', content: 'one'}]});
        vi.runAllTimers();
        sized = [];
        vi.spyOn(grid as any, 'hasAnimationCSS').mockReturnValue(true);

        grid.update(findEl('a'), {w: 3, content: 'two'});
        expect(sized).toEqual([]); // waits for the animation
        vi.runAllTimers();
        expect(sized).toEqual(['a']);

        grid.update(findEl('a'), {content: 'three'}); // same width, nothing to wait for
        expect(sized).toEqual(['a', 'a']);

        grid.update(findEl('b'), {w: 3, content: 'two'});
        vi.runAllTimers();
        expect(sized).toEqual(['a', 'a']);
      } finally {
        vi.useRealTimers();
      }
    });
    it('should follow the grid width for a widget added or updated after init >', () => {
      vi.useFakeTimers();
      const observers: (() => void)[] = [];
      vi.stubGlobal('ResizeObserver', function(onResize: () => void) {
        observers.push(onResize);
        return {observe: vi.fn(), disconnect: vi.fn()};
      });
      try {
        grid = GridStack.init({cellHeight: 50, children: [{id: 'a'}]});
        expect(observers.length).toBe(0); // nothing depends on our size yet
        grid.addWidget({id: 'b', sizeToContent: true});
        grid.addWidget({id: 'c', sizeToContent: true});
        expect(observers.length).toBe(1);

        const resizeTo = (width: number) => {
          Object.defineProperty(grid.el, 'clientWidth', {value: width, configurable: true});
          observers[0]();
          vi.runAllTimers();
        };
        resizeTo(800); // browser calls it once on start
        sized = [];
        resizeTo(400);
        expect(sized).toEqual(['b', 'c']);
        grid.update(findEl('a'), {sizeToContent: true});
        sized = [];
        resizeTo(600);
        expect(sized).toEqual(['a', 'b', 'c']);
      } finally {
        vi.unstubAllGlobals();
        vi.useRealTimers();
      }
    });
    it('should not resize when content changes in the same update() that turns sizeToContent off >', () => {
      grid = GridStack.init({cellHeight: 50, children: [{id: 'a', content: 'one', sizeToContent: true}]});
      sized = [];
      grid.update(findEl('a'), {content: 'two', sizeToContent: false});
      expect(sized).toEqual([]);
      expect(findEl('a').classList.contains('size-to-content')).toBe(false);
    });
    describe('width tracking >', () => {
      let observers: {onResize: () => void, disconnect: ReturnType<typeof vi.fn>}[];
      const live = () => observers.filter(o => !o.disconnect.mock.calls.length);
      const resizeTo = (width: number) => {
        Object.defineProperty(grid.el, 'clientWidth', {value: width, configurable: true});
        live().forEach(o => o.onResize());
        vi.runAllTimers();
      };
      beforeEach(() => {
        vi.useFakeTimers();
        observers = [];
        vi.stubGlobal('ResizeObserver', function(onResize: () => void) {
          const o = {onResize, disconnect: vi.fn()};
          observers.push(o);
          return {observe: vi.fn(), disconnect: o.disconnect};
        });
      });
      afterEach(() => {
        vi.unstubAllGlobals();
        vi.useRealTimers();
      });
      it('should stop when update() turns off the last sizeToContent, and resume when on again >', () => {
        grid = GridStack.init({cellHeight: 50, children: [{id: 'a', sizeToContent: true}, {id: 'b', sizeToContent: true}]});
        expect(live().length).toBe(1);
        resizeTo(800); // the width we'll have when it's re-attached
        grid.update(findEl('a'), {sizeToContent: false});
        expect(live().length).toBe(1); // 'b' still needs it
        grid.update(findEl('b'), {sizeToContent: false});
        expect(live().length).toBe(0);

        grid.update(findEl('a'), {sizeToContent: true});
        expect(live().length).toBe(1);
        resizeTo(800); // browser calls it once on start: nothing changed, but must not eat the next real resize
        sized = [];
        resizeTo(400);
        expect(sized).toEqual(['a']);
      });
      it('should stop when the last sizeToContent widget is removed >', () => {
        grid = GridStack.init({cellHeight: 50, children: [{id: 'a'}, {id: 'b', sizeToContent: true}]});
        expect(live().length).toBe(1);
        grid.removeWidget(findEl('a'));
        expect(live().length).toBe(1);
        grid.removeWidget(findEl('b'));
        expect(live().length).toBe(0);
      });
      it('should stop on removeAll() >', () => {
        grid = GridStack.init({cellHeight: 50, children: [{id: 'a', sizeToContent: true}]});
        expect(live().length).toBe(1);
        grid.removeAll();
        expect(live().length).toBe(0);
      });
      it('should keep tracking when something else needs it >', () => {
        grid = GridStack.init({cellHeight: 'auto', children: [{id: 'a', sizeToContent: true}]});
        grid.update(findEl('a'), {sizeToContent: false});
        expect(live().length).toBe(1);
      });
    });
  });

  describe('updateOptions()', () => {
    let grid: GridStack;
    beforeEach(() => {
      document.body.insertAdjacentHTML('afterbegin', gridstackHTML);
      grid = GridStack.init({ cellHeight: 30 });
    });
    afterEach(() => {
      document.body.removeChild(document.getElementById('gs-cont'));
    });
    it('should not move widgets when removing the row limit (0)', () => {
      grid.removeAll().mode('float');
      grid.load([{id: 'a', x: 0, y: 5}, {id: 'b', x: 3, y: 3}]);
      const pos = () => ['a', 'b'].map(id => { const n = grid.engine.nodes.find(n => n.id === id)!; return [n.x, n.y]; });

      grid.updateOptions({maxRow: 10});
      grid.updateOptions({maxRow: 0});
      expect(grid.engine.maxRow).toBe(0);
      expect(pos()).toEqual([[0, 5], [3, 3]]);

      grid.updateOptions({row: 10});
      grid.updateOptions({row: 0});
      expect(grid.engine.maxRow).toBe(0);
      expect(pos()).toEqual([[0, 5], [3, 3]]);

      grid.updateOptions({maxRow: 4}); // but an actual limit still does
      expect(grid.engine.getRow()).toBeLessThanOrEqual(4);
    });
    it('update all values supported', () => {
      grid.updateOptions({
        cellHeight: '40px',
        margin: 8,
        column: 11,
        mode: 'float', 
        row: 10,
      });
      expect(grid.getCellHeight(true)).toBe(40);
      expect(grid.getMargin()).toBe(8);
      expect(grid.opts.marginTop).toBe(8);
      expect(grid.getColumn()).toBe(11);
      expect(grid.getMode()).toBe('float');
      expect(grid.opts.row).toBe(10);
      expect(grid.opts.minRow).toBe(10);
      expect(grid.opts.maxRow).toBe(10);
    });
  });

});
