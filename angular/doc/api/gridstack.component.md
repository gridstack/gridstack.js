# gridstack.component

## Classes

### GridstackComponent

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:86](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L86)

Angular component wrapper for GridStack.

This component provides Angular integration for GridStack grids, handling:
- Grid initialization and lifecycle
- Dynamic component creation and management
- Event binding and emission
- Integration with Angular change detection

Use in combination with GridstackItemComponent for individual grid items.

#### Example

```html
<gridstack [options]="gridOptions" (change)="onGridChange($event)">
  <div empty-content>Drag widgets here</div>
</gridstack>
```

#### Implements

- `OnInit`
- `AfterContentInit`
- `OnDestroy`

#### Accessors

##### options

###### Get Signature

```ts
get options(): GridStackOptions;
```

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:121](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L121)

Get the current running grid options

###### Returns

[`GridStackOptions`](../../../doc/API.md#gridstackoptions)

###### Set Signature

```ts
set options(o): void;
```

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:113](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L113)

Grid configuration options.
Can be set before grid initialization or updated after grid is created.

###### Example

```typescript
gridOptions: GridStackOptions = {
  column: 12,
  cellHeight: 'auto',
  animate: true
};
```

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `o` | [`GridStackOptions`](../../../doc/API.md#gridstackoptions) |

###### Returns

`void`

##### el

###### Get Signature

```ts
get el(): GridCompHTMLElement;
```

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:191](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L191)

Get the native DOM element that contains grid-specific fields.
This element has GridStack properties attached to it.

###### Returns

[`GridCompHTMLElement`](#gridcomphtmlelement)

##### grid

###### Get Signature

```ts
get grid(): undefined | GridStack;
```

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:202](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L202)

Get the underlying GridStack instance.
Use this to access GridStack API methods directly.

###### Example

```typescript
this.gridComponent.grid.addWidget({x: 0, y: 0, w: 2, h: 1});
```

###### Returns

`undefined` \| `GridStack`

#### Constructors

##### Constructor

```ts
new GridstackComponent(elementRef): GridstackComponent;
```

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:247](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L247)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `elementRef` | `ElementRef`\<[`GridCompHTMLElement`](#gridcomphtmlelement)\> |

###### Returns

[`GridstackComponent`](#gridstackcomponent)

#### Methods

##### registerComponents()

```ts
static registerComponents(typeList): void;
```

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:230](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L230)

Register Angular components for dynamic creation.

Each component is keyed by its `@Component.selector` string, which becomes
the `component` field value in widget JSON (same role as `component` in React/Vue).

###### Parameters

| Parameter | Type | Description |
| ------ | ------ | ------ |
| `typeList` | `Type`\<`object`\>[] | Array of component types to register |

###### Returns

`void`

###### Example

```typescript
GridstackComponent.registerComponents([MyWidgetComponent, AnotherWidgetComponent]);
```

##### getSelector()

```ts
static getSelector(type): string;
```

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:238](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L238)

Extract the Angular selector string from a component type.
This is used as the default `component` key in widget JSON.

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `type` | `Type`\<`object`\> |

###### Returns

`string`

##### ngOnInit()

```ts
ngOnInit(): void;
```

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:261](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L261)

A callback method that is invoked immediately after the
default change detector has checked the directive's
data-bound properties for the first time,
and before any of the view or content children have been checked.
It is invoked only once when the directive is instantiated.

###### Returns

`void`

###### Implementation of

```ts
OnInit.ngOnInit
```

##### ngAfterContentInit()

```ts
ngAfterContentInit(): void;
```

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:272](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L272)

wait until after all DOM is ready to init gridstack children (after angular ngFor and sub-components run first)

###### Returns

`void`

###### Implementation of

```ts
AfterContentInit.ngAfterContentInit
```

##### ngOnDestroy()

```ts
ngOnDestroy(): void;
```

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:280](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L280)

A callback method that performs custom clean-up, invoked immediately
before a directive, pipe, or service instance is destroyed.

###### Returns

`void`

###### Implementation of

```ts
OnDestroy.ngOnDestroy
```

##### updateAll()

```ts
updateAll(): void;
```

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:294](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L294)

called when the TEMPLATE (not recommended) list of items changes - get a list of nodes and
update the layout accordingly (which will take care of adding/removing items changed by Angular)

###### Returns

`void`

##### checkEmpty()

```ts
checkEmpty(): void;
```

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:305](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L305)

check if the grid is empty, if so show alternative content

###### Returns

`void`

##### hookEvents()

```ts
protected hookEvents(grid?): void;
```

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:311](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L311)

get all known events as easy to use Outputs for convenience

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `grid?` | `GridStack` |

###### Returns

`void`

##### unhookEvents()

```ts
protected unhookEvents(grid?): void;
```

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:338](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L338)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `grid?` | `GridStack` |

###### Returns

`void`

#### Properties

| Property | Modifier | Type | Default value | Description | Defined in |
| ------ | ------ | ------ | ------ | ------ | ------ |
| <a id="gridstackitems"></a> `gridstackItems?` | `public` | `QueryList`\<[`GridstackItemComponent`](gridstack-item.component.md#gridstackitemcomponent)\> | `undefined` | List of template-based grid items (not recommended approach). Used to sync between DOM and GridStack internals when items are defined in templates. Prefer dynamic component creation instead. | [angular/projects/lib/src/lib/gridstack.component.ts:93](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L93) |
| <a id="container"></a> `container?` | `public` | `ViewContainerRef` | `undefined` | Container for dynamic component creation (recommended approach). Used to append grid items programmatically at runtime. | [angular/projects/lib/src/lib/gridstack.component.ts:98](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L98) |
| <a id="isempty"></a> `isEmpty?` | `public` | `boolean` | `undefined` | Controls whether empty content should be displayed. Set to true to show ng-content with 'empty-content' selector when grid has no items. **Example** `<gridstack [isEmpty]="gridItems.length === 0"> <div empty-content>Drag widgets here to get started</div> </gridstack>` | [angular/projects/lib/src/lib/gridstack.component.ts:134](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L134) |
| <a id="addedcb"></a> `addedCB` | `public` | `EventEmitter`\<[`nodesCB`](#nodescb)\> | `undefined` | Emitted when widgets are added to the grid | [angular/projects/lib/src/lib/gridstack.component.ts:152](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L152) |
| <a id="changecb"></a> `changeCB` | `public` | `EventEmitter`\<[`nodesCB`](#nodescb)\> | `undefined` | Emitted when grid layout changes | [angular/projects/lib/src/lib/gridstack.component.ts:155](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L155) |
| <a id="disablecb"></a> `disableCB` | `public` | `EventEmitter`\<[`eventCB`](#eventcb)\> | `undefined` | Emitted when grid is disabled | [angular/projects/lib/src/lib/gridstack.component.ts:158](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L158) |
| <a id="dragcb"></a> `dragCB` | `public` | `EventEmitter`\<[`elementCB`](#elementcb)\> | `undefined` | Emitted during widget drag operations | [angular/projects/lib/src/lib/gridstack.component.ts:161](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L161) |
| <a id="dragstartcb"></a> `dragStartCB` | `public` | `EventEmitter`\<[`elementCB`](#elementcb)\> | `undefined` | Emitted when widget drag starts | [angular/projects/lib/src/lib/gridstack.component.ts:164](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L164) |
| <a id="dragstopcb"></a> `dragStopCB` | `public` | `EventEmitter`\<[`elementCB`](#elementcb)\> | `undefined` | Emitted when widget drag stops | [angular/projects/lib/src/lib/gridstack.component.ts:167](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L167) |
| <a id="droppedcb-1"></a> `droppedCB` | `public` | `EventEmitter`\<[`droppedCB`](#droppedcb)\> | `undefined` | Emitted when widget is dropped | [angular/projects/lib/src/lib/gridstack.component.ts:170](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L170) |
| <a id="enablecb"></a> `enableCB` | `public` | `EventEmitter`\<[`eventCB`](#eventcb)\> | `undefined` | Emitted when grid is enabled | [angular/projects/lib/src/lib/gridstack.component.ts:173](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L173) |
| <a id="removedcb"></a> `removedCB` | `public` | `EventEmitter`\<[`nodesCB`](#nodescb)\> | `undefined` | Emitted when widgets are removed from the grid | [angular/projects/lib/src/lib/gridstack.component.ts:176](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L176) |
| <a id="resizecb"></a> `resizeCB` | `public` | `EventEmitter`\<[`elementCB`](#elementcb)\> | `undefined` | Emitted during widget resize operations | [angular/projects/lib/src/lib/gridstack.component.ts:179](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L179) |
| <a id="resizestartcb"></a> `resizeStartCB` | `public` | `EventEmitter`\<[`elementCB`](#elementcb)\> | `undefined` | Emitted when widget resize starts | [angular/projects/lib/src/lib/gridstack.component.ts:182](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L182) |
| <a id="resizestopcb"></a> `resizeStopCB` | `public` | `EventEmitter`\<[`elementCB`](#elementcb)\> | `undefined` | Emitted when widget resize stops | [angular/projects/lib/src/lib/gridstack.component.ts:185](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L185) |
| <a id="ref"></a> `ref` | `public` | \| `undefined` \| `ComponentRef`\<[`GridstackComponent`](#gridstackcomponent)\> | `undefined` | Component reference for dynamic component removal. Used internally when this component is created dynamically. | [angular/projects/lib/src/lib/gridstack.component.ts:208](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L208) |
| <a id="componentmap-1"></a> `componentMap` | `static` | [`ComponentMap`](#componentmap) | `{}` | Map of component keys to Angular component types used for dynamic creation. Keys default to the component's `@Component.selector` string when registered via `registerComponents()`. | [angular/projects/lib/src/lib/gridstack.component.ts:215](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L215) |
| <a id="_options"></a> `_options?` | `protected` | [`GridStackOptions`](../../../doc/API.md#gridstackoptions) | `undefined` | - | [angular/projects/lib/src/lib/gridstack.component.ts:242](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L242) |
| <a id="_grid"></a> `_grid?` | `protected` | `GridStack` | `undefined` | - | [angular/projects/lib/src/lib/gridstack.component.ts:243](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L243) |
| <a id="_sub"></a> `_sub` | `protected` | `undefined` \| `Subscription` | `undefined` | - | [angular/projects/lib/src/lib/gridstack.component.ts:244](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L244) |
| <a id="loaded"></a> `loaded?` | `protected` | `boolean` | `undefined` | - | [angular/projects/lib/src/lib/gridstack.component.ts:245](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L245) |
| <a id="elementref"></a> `elementRef` | `readonly` | `ElementRef`\<[`GridCompHTMLElement`](#gridcomphtmlelement)\> | `undefined` | - | [angular/projects/lib/src/lib/gridstack.component.ts:247](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L247) |

## Interfaces

### GridCompHTMLElement

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:39](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L39)

Extended HTMLElement interface for the grid container.
Stores a back-reference to the Angular component for integration purposes.

#### Extends

- [`GridHTMLElement`](../../../doc/API.md#gridhtmlelement)

#### Accessors

##### classList

###### Get Signature

```ts
get classList(): DOMTokenList;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10713

The **`Element.classList`** is a read-only property that returns a live DOMTokenList collection of the `class` attributes of the element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/classList)

###### Returns

`DOMTokenList`

###### Set Signature

```ts
set classList(value): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10714

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `value` | `string` |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.classList
```

##### part

###### Get Signature

```ts
get part(): DOMTokenList;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10791

The **`part`** property of the Element interface represents the part identifier(s) of the element (i.e., set using the `part` attribute), returned as a DOMTokenList.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/part)

###### Returns

`DOMTokenList`

###### Set Signature

```ts
set part(value): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10792

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `value` | `string` |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.part
```

##### textContent

###### Get Signature

```ts
get textContent(): string;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11102

[MDN Reference](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent)

###### Returns

`string`

###### Set Signature

```ts
set textContent(value): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11103

The **`textContent`** property of the Node interface represents the text content of the node and its descendants.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/textContent)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `value` | `null` \| `string` |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.textContent
```

##### style

###### Get Signature

```ts
get style(): CSSStyleDeclaration;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11119

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/style)

###### Returns

`CSSStyleDeclaration`

###### Set Signature

```ts
set style(cssText): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11120

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `cssText` | `string` |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.style
```

#### Methods

##### animate()

```ts
animate(keyframes, options?): Animation;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2921

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animate)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `keyframes` | `null` \| `Keyframe`[] \| `PropertyIndexedKeyframes` |
| `options?` | `number` \| `KeyframeAnimationOptions` |

###### Returns

`Animation`

###### Inherited from

```ts
GridHTMLElement.animate
```

##### getAnimations()

```ts
getAnimations(options?): Animation[];
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:2923

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getAnimations)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `options?` | `GetAnimationsOptions` |

###### Returns

`Animation`[]

###### Inherited from

```ts
GridHTMLElement.getAnimations
```

##### after()

```ts
after(...nodes): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:7953

Inserts nodes just after node, while replacing strings in nodes with equivalent Text nodes.

Throws a "HierarchyRequestError" DOMException if the constraints of the node tree are violated.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/CharacterData/after)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| ...`nodes` | (`string` \| `Node`)[] |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.after
```

##### before()

```ts
before(...nodes): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:7961

Inserts nodes just before node, while replacing strings in nodes with equivalent Text nodes.

Throws a "HierarchyRequestError" DOMException if the constraints of the node tree are violated.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/CharacterData/before)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| ...`nodes` | (`string` \| `Node`)[] |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.before
```

##### remove()

```ts
remove(): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:7967

Removes node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/CharacterData/remove)

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.remove
```

##### replaceWith()

```ts
replaceWith(...nodes): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:7975

Replaces node with nodes, while replacing strings in nodes with equivalent Text nodes.

Throws a "HierarchyRequestError" DOMException if the constraints of the node tree are violated.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/CharacterData/replaceWith)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| ...`nodes` | (`string` \| `Node`)[] |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.replaceWith
```

##### attachShadow()

```ts
attachShadow(init): ShadowRoot;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10846

The **`Element.attachShadow()`** method attaches a shadow DOM tree to the specified element and returns a reference to its ShadowRoot.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/attachShadow)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `init` | `ShadowRootInit` |

###### Returns

`ShadowRoot`

###### Inherited from

```ts
GridHTMLElement.attachShadow
```

##### checkVisibility()

```ts
checkVisibility(options?): boolean;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10852

The **`checkVisibility()`** method of the Element interface checks whether the element is visible.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/checkVisibility)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `options?` | `CheckVisibilityOptions` |

###### Returns

`boolean`

###### Inherited from

```ts
GridHTMLElement.checkVisibility
```

##### closest()

###### Call Signature

```ts
closest<K>(selector): null | HTMLElementTagNameMap[K];
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10858

The **`closest()`** method of the Element interface traverses the element and its parents (heading toward the document root) until it finds a node that matches the specified CSS selector.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/closest)

###### Type Parameters

| Type Parameter |
| ------ |
| `K` *extends* keyof `HTMLElementTagNameMap` |

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `selector` | `K` |

###### Returns

`null` \| `HTMLElementTagNameMap`\[`K`\]

###### Inherited from

```ts
GridHTMLElement.closest
```

###### Call Signature

```ts
closest<K>(selector): null | SVGElementTagNameMap[K];
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10859

###### Type Parameters

| Type Parameter |
| ------ |
| `K` *extends* keyof `SVGElementTagNameMap` |

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `selector` | `K` |

###### Returns

`null` \| `SVGElementTagNameMap`\[`K`\]

###### Inherited from

```ts
GridHTMLElement.closest
```

###### Call Signature

```ts
closest<K>(selector): null | MathMLElementTagNameMap[K];
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10860

###### Type Parameters

| Type Parameter |
| ------ |
| `K` *extends* keyof `MathMLElementTagNameMap` |

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `selector` | `K` |

###### Returns

`null` \| `MathMLElementTagNameMap`\[`K`\]

###### Inherited from

```ts
GridHTMLElement.closest
```

###### Call Signature

```ts
closest<E>(selectors): null | E;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10861

###### Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| `E` *extends* `Element` | `Element` |

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `selectors` | `string` |

###### Returns

`null` \| `E`

###### Inherited from

```ts
GridHTMLElement.closest
```

##### computedStyleMap()

```ts
computedStyleMap(): StylePropertyMapReadOnly;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10867

The **`computedStyleMap()`** method of the Element interface returns a StylePropertyMapReadOnly interface which provides a read-only representation of a CSS declaration block that is an alternative to CSSStyleDeclaration.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/computedStyleMap)

###### Returns

`StylePropertyMapReadOnly`

###### Inherited from

```ts
GridHTMLElement.computedStyleMap
```

##### getAttribute()

```ts
getAttribute(qualifiedName): null | string;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10873

The **`getAttribute()`** method of the element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getAttribute)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `qualifiedName` | `string` |

###### Returns

`null` \| `string`

###### Inherited from

```ts
GridHTMLElement.getAttribute
```

##### getAttributeNS()

```ts
getAttributeNS(namespace, localName): null | string;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10879

The **`getAttributeNS()`** method of the Element interface returns the string value of the attribute with the specified namespace and name.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getAttributeNS)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `namespace` | `null` \| `string` |
| `localName` | `string` |

###### Returns

`null` \| `string`

###### Inherited from

```ts
GridHTMLElement.getAttributeNS
```

##### getAttributeNames()

```ts
getAttributeNames(): string[];
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10885

The **`getAttributeNames()`** method of the array.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getAttributeNames)

###### Returns

`string`[]

###### Inherited from

```ts
GridHTMLElement.getAttributeNames
```

##### getAttributeNode()

```ts
getAttributeNode(qualifiedName): null | Attr;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10891

Returns the specified attribute of the specified element, as an Attr node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getAttributeNode)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `qualifiedName` | `string` |

###### Returns

`null` \| `Attr`

###### Inherited from

```ts
GridHTMLElement.getAttributeNode
```

##### getAttributeNodeNS()

```ts
getAttributeNodeNS(namespace, localName): null | Attr;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10897

The **`getAttributeNodeNS()`** method of the Element interface returns the namespaced Attr node of an element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getAttributeNodeNS)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `namespace` | `null` \| `string` |
| `localName` | `string` |

###### Returns

`null` \| `Attr`

###### Inherited from

```ts
GridHTMLElement.getAttributeNodeNS
```

##### getBoundingClientRect()

```ts
getBoundingClientRect(): DOMRect;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10903

The **`Element.getBoundingClientRect()`** method returns a position relative to the viewport.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getBoundingClientRect)

###### Returns

`DOMRect`

###### Inherited from

```ts
GridHTMLElement.getBoundingClientRect
```

##### getClientRects()

```ts
getClientRects(): DOMRectList;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10909

The **`getClientRects()`** method of the Element interface returns a collection of DOMRect objects that indicate the bounding rectangles for each CSS border box in a client.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getClientRects)

###### Returns

`DOMRectList`

###### Inherited from

```ts
GridHTMLElement.getClientRects
```

##### getElementsByClassName()

```ts
getElementsByClassName(classNames): HTMLCollectionOf<Element>;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10915

The Element method **`getElementsByClassName()`** returns a live specified class name or names.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getElementsByClassName)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `classNames` | `string` |

###### Returns

`HTMLCollectionOf`\<`Element`\>

###### Inherited from

```ts
GridHTMLElement.getElementsByClassName
```

##### getElementsByTagName()

###### Call Signature

```ts
getElementsByTagName<K>(qualifiedName): HTMLCollectionOf<HTMLElementTagNameMap[K]>;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10921

The **`Element.getElementsByTagName()`** method returns a live All descendants of the specified element are searched, but not the element itself.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getElementsByTagName)

###### Type Parameters

| Type Parameter |
| ------ |
| `K` *extends* keyof `HTMLElementTagNameMap` |

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `qualifiedName` | `K` |

###### Returns

`HTMLCollectionOf`\<`HTMLElementTagNameMap`\[`K`\]\>

###### Inherited from

```ts
GridHTMLElement.getElementsByTagName
```

###### Call Signature

```ts
getElementsByTagName<K>(qualifiedName): HTMLCollectionOf<SVGElementTagNameMap[K]>;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10922

###### Type Parameters

| Type Parameter |
| ------ |
| `K` *extends* keyof `SVGElementTagNameMap` |

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `qualifiedName` | `K` |

###### Returns

`HTMLCollectionOf`\<`SVGElementTagNameMap`\[`K`\]\>

###### Inherited from

```ts
GridHTMLElement.getElementsByTagName
```

###### Call Signature

```ts
getElementsByTagName<K>(qualifiedName): HTMLCollectionOf<MathMLElementTagNameMap[K]>;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10923

###### Type Parameters

| Type Parameter |
| ------ |
| `K` *extends* keyof `MathMLElementTagNameMap` |

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `qualifiedName` | `K` |

###### Returns

`HTMLCollectionOf`\<`MathMLElementTagNameMap`\[`K`\]\>

###### Inherited from

```ts
GridHTMLElement.getElementsByTagName
```

###### Call Signature

```ts
getElementsByTagName<K>(qualifiedName): HTMLCollectionOf<HTMLElementDeprecatedTagNameMap[K]>;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10925

###### Type Parameters

| Type Parameter |
| ------ |
| `K` *extends* keyof `HTMLElementDeprecatedTagNameMap` |

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `qualifiedName` | `K` |

###### Returns

`HTMLCollectionOf`\<`HTMLElementDeprecatedTagNameMap`\[`K`\]\>

###### Deprecated

###### Inherited from

```ts
GridHTMLElement.getElementsByTagName
```

###### Call Signature

```ts
getElementsByTagName(qualifiedName): HTMLCollectionOf<Element>;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10926

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `qualifiedName` | `string` |

###### Returns

`HTMLCollectionOf`\<`Element`\>

###### Inherited from

```ts
GridHTMLElement.getElementsByTagName
```

##### getElementsByTagNameNS()

###### Call Signature

```ts
getElementsByTagNameNS(namespaceURI, localName): HTMLCollectionOf<HTMLElement>;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10932

The **`Element.getElementsByTagNameNS()`** method returns a live HTMLCollection of elements with the given tag name belonging to the given namespace.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getElementsByTagNameNS)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `namespaceURI` | `"http://www.w3.org/1999/xhtml"` |
| `localName` | `string` |

###### Returns

`HTMLCollectionOf`\<`HTMLElement`\>

###### Inherited from

```ts
GridHTMLElement.getElementsByTagNameNS
```

###### Call Signature

```ts
getElementsByTagNameNS(namespaceURI, localName): HTMLCollectionOf<SVGElement>;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10933

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `namespaceURI` | `"http://www.w3.org/2000/svg"` |
| `localName` | `string` |

###### Returns

`HTMLCollectionOf`\<`SVGElement`\>

###### Inherited from

```ts
GridHTMLElement.getElementsByTagNameNS
```

###### Call Signature

```ts
getElementsByTagNameNS(namespaceURI, localName): HTMLCollectionOf<MathMLElement>;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10934

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `namespaceURI` | `"http://www.w3.org/1998/Math/MathML"` |
| `localName` | `string` |

###### Returns

`HTMLCollectionOf`\<`MathMLElement`\>

###### Inherited from

```ts
GridHTMLElement.getElementsByTagNameNS
```

###### Call Signature

```ts
getElementsByTagNameNS(namespace, localName): HTMLCollectionOf<Element>;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10935

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `namespace` | `null` \| `string` |
| `localName` | `string` |

###### Returns

`HTMLCollectionOf`\<`Element`\>

###### Inherited from

```ts
GridHTMLElement.getElementsByTagNameNS
```

##### getHTML()

```ts
getHTML(options?): string;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10941

The **`getHTML()`** method of the Element interface is used to serialize an element's DOM to an HTML string.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/getHTML)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `options?` | `GetHTMLOptions` |

###### Returns

`string`

###### Inherited from

```ts
GridHTMLElement.getHTML
```

##### hasAttribute()

```ts
hasAttribute(qualifiedName): boolean;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10947

The **`Element.hasAttribute()`** method returns a **Boolean** value indicating whether the specified element has the specified attribute or not.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/hasAttribute)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `qualifiedName` | `string` |

###### Returns

`boolean`

###### Inherited from

```ts
GridHTMLElement.hasAttribute
```

##### hasAttributeNS()

```ts
hasAttributeNS(namespace, localName): boolean;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10953

The **`hasAttributeNS()`** method of the Element interface returns a boolean value indicating whether the current element has the specified attribute with the specified namespace.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/hasAttributeNS)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `namespace` | `null` \| `string` |
| `localName` | `string` |

###### Returns

`boolean`

###### Inherited from

```ts
GridHTMLElement.hasAttributeNS
```

##### hasAttributes()

```ts
hasAttributes(): boolean;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10959

The **`hasAttributes()`** method of the Element interface returns a boolean value indicating whether the current element has any attributes or not.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/hasAttributes)

###### Returns

`boolean`

###### Inherited from

```ts
GridHTMLElement.hasAttributes
```

##### hasPointerCapture()

```ts
hasPointerCapture(pointerId): boolean;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10965

The **`hasPointerCapture()`** method of the pointer capture for the pointer identified by the given pointer ID.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/hasPointerCapture)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `pointerId` | `number` |

###### Returns

`boolean`

###### Inherited from

```ts
GridHTMLElement.hasPointerCapture
```

##### insertAdjacentElement()

```ts
insertAdjacentElement(where, element): null | Element;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10971

The **`insertAdjacentElement()`** method of the relative to the element it is invoked upon.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/insertAdjacentElement)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `where` | `InsertPosition` |
| `element` | `Element` |

###### Returns

`null` \| `Element`

###### Inherited from

```ts
GridHTMLElement.insertAdjacentElement
```

##### insertAdjacentHTML()

```ts
insertAdjacentHTML(position, string): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10977

The **`insertAdjacentHTML()`** method of the the resulting nodes into the DOM tree at a specified position.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/insertAdjacentHTML)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `position` | `InsertPosition` |
| `string` | `string` |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.insertAdjacentHTML
```

##### insertAdjacentText()

```ts
insertAdjacentText(where, data): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10983

The **`insertAdjacentText()`** method of the Element interface, given a relative position and a string, inserts a new text node at the given position relative to the element it is called from.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/insertAdjacentText)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `where` | `InsertPosition` |
| `data` | `string` |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.insertAdjacentText
```

##### matches()

```ts
matches(selectors): boolean;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10989

The **`matches()`** method of the Element interface tests whether the element would be selected by the specified CSS selector.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/matches)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `selectors` | `string` |

###### Returns

`boolean`

###### Inherited from

```ts
GridHTMLElement.matches
```

##### releasePointerCapture()

```ts
releasePointerCapture(pointerId): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:10995

The **`releasePointerCapture()`** method of the previously set for a specific (PointerEvent) _pointer_.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/releasePointerCapture)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `pointerId` | `number` |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.releasePointerCapture
```

##### removeAttribute()

```ts
removeAttribute(qualifiedName): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11001

The Element method **`removeAttribute()`** removes the attribute with the specified name from the element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/removeAttribute)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `qualifiedName` | `string` |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.removeAttribute
```

##### removeAttributeNS()

```ts
removeAttributeNS(namespace, localName): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11007

The **`removeAttributeNS()`** method of the If you are working with HTML and you don't need to specify the requested attribute as being part of a specific namespace, use the Element.removeAttribute() method instead.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/removeAttributeNS)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `namespace` | `null` \| `string` |
| `localName` | `string` |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.removeAttributeNS
```

##### removeAttributeNode()

```ts
removeAttributeNode(attr): Attr;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11013

The **`removeAttributeNode()`** method of the Element interface removes the specified Attr node from the element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/removeAttributeNode)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `attr` | `Attr` |

###### Returns

`Attr`

###### Inherited from

```ts
GridHTMLElement.removeAttributeNode
```

##### requestFullscreen()

```ts
requestFullscreen(options?): Promise<void>;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11019

The **`Element.requestFullscreen()`** method issues an asynchronous request to make the element be displayed in fullscreen mode.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/requestFullscreen)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `options?` | `FullscreenOptions` |

###### Returns

`Promise`\<`void`\>

###### Inherited from

```ts
GridHTMLElement.requestFullscreen
```

##### requestPointerLock()

```ts
requestPointerLock(options?): Promise<void>;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11025

The **`requestPointerLock()`** method of the Element interface lets you asynchronously ask for the pointer to be locked on the given element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/requestPointerLock)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `options?` | `PointerLockOptions` |

###### Returns

`Promise`\<`void`\>

###### Inherited from

```ts
GridHTMLElement.requestPointerLock
```

##### scroll()

###### Call Signature

```ts
scroll(options?): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11031

The **`scroll()`** method of the Element interface scrolls the element to a particular set of coordinates inside a given element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scroll)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `options?` | `ScrollToOptions` |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.scroll
```

###### Call Signature

```ts
scroll(x, y): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11032

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `x` | `number` |
| `y` | `number` |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.scroll
```

##### scrollBy()

###### Call Signature

```ts
scrollBy(options?): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11038

The **`scrollBy()`** method of the Element interface scrolls an element by the given amount.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollBy)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `options?` | `ScrollToOptions` |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.scrollBy
```

###### Call Signature

```ts
scrollBy(x, y): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11039

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `x` | `number` |
| `y` | `number` |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.scrollBy
```

##### scrollIntoView()

```ts
scrollIntoView(arg?): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11045

The Element interface's **`scrollIntoView()`** method scrolls the element's ancestor containers such that the element on which `scrollIntoView()` is called is visible to the user.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollIntoView)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `arg?` | `boolean` \| `ScrollIntoViewOptions` |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.scrollIntoView
```

##### scrollTo()

###### Call Signature

```ts
scrollTo(options?): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11051

The **`scrollTo()`** method of the Element interface scrolls to a particular set of coordinates inside a given element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollTo)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `options?` | `ScrollToOptions` |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.scrollTo
```

###### Call Signature

```ts
scrollTo(x, y): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11052

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `x` | `number` |
| `y` | `number` |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.scrollTo
```

##### setAttribute()

```ts
setAttribute(qualifiedName, value): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11058

The **`setAttribute()`** method of the Element interface sets the value of an attribute on the specified element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/setAttribute)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `qualifiedName` | `string` |
| `value` | `string` |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.setAttribute
```

##### setAttributeNS()

```ts
setAttributeNS(
   namespace, 
   qualifiedName, 
   value): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11064

`setAttributeNS` adds a new attribute or changes the value of an attribute with the given namespace and name.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/setAttributeNS)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `namespace` | `null` \| `string` |
| `qualifiedName` | `string` |
| `value` | `string` |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.setAttributeNS
```

##### setAttributeNode()

```ts
setAttributeNode(attr): null | Attr;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11070

The **`setAttributeNode()`** method of the Element interface adds a new Attr node to the specified element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/setAttributeNode)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `attr` | `Attr` |

###### Returns

`null` \| `Attr`

###### Inherited from

```ts
GridHTMLElement.setAttributeNode
```

##### setAttributeNodeNS()

```ts
setAttributeNodeNS(attr): null | Attr;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11076

The **`setAttributeNodeNS()`** method of the Element interface adds a new namespaced Attr node to an element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/setAttributeNodeNS)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `attr` | `Attr` |

###### Returns

`null` \| `Attr`

###### Inherited from

```ts
GridHTMLElement.setAttributeNodeNS
```

##### setHTMLUnsafe()

```ts
setHTMLUnsafe(html): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11082

The **`setHTMLUnsafe()`** method of the Element interface is used to parse a string of HTML into a DocumentFragment, optionally filtering out unwanted elements and attributes, and those that don't belong in the context, and then using it to replace the element's subtree in the DOM.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/setHTMLUnsafe)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `html` | `string` |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.setHTMLUnsafe
```

##### setPointerCapture()

```ts
setPointerCapture(pointerId): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11088

The **`setPointerCapture()`** method of the _capture target_ of future pointer events.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/setPointerCapture)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `pointerId` | `number` |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.setPointerCapture
```

##### toggleAttribute()

```ts
toggleAttribute(qualifiedName, force?): boolean;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11094

The **`toggleAttribute()`** method of the present and adding it if it is not present) on the given element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/toggleAttribute)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `qualifiedName` | `string` |
| `force?` | `boolean` |

###### Returns

`boolean`

###### Inherited from

```ts
GridHTMLElement.toggleAttribute
```

##### ~~webkitMatchesSelector()~~

```ts
webkitMatchesSelector(selectors): boolean;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11100

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `selectors` | `string` |

###### Returns

`boolean`

###### Deprecated

This is a legacy alias of `matches`.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/matches)

###### Inherited from

```ts
GridHTMLElement.webkitMatchesSelector
```

##### dispatchEvent()

```ts
dispatchEvent(event): boolean;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:11575

The **`dispatchEvent()`** method of the EventTarget sends an Event to the object, (synchronously) invoking the affected event listeners in the appropriate order.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/EventTarget/dispatchEvent)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `event` | `Event` |

###### Returns

`boolean`

###### Inherited from

```ts
GridHTMLElement.dispatchEvent
```

##### attachInternals()

```ts
attachInternals(): ElementInternals;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13814

The **`HTMLElement.attachInternals()`** method returns an ElementInternals object.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/attachInternals)

###### Returns

`ElementInternals`

###### Inherited from

```ts
GridHTMLElement.attachInternals
```

##### click()

```ts
click(): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13820

The **`HTMLElement.click()`** method simulates a mouse click on an element.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/click)

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.click
```

##### hidePopover()

```ts
hidePopover(): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13826

The **`hidePopover()`** method of the HTMLElement interface hides a popover element (i.e., one that has a valid `popover` attribute) by removing it from the top layer and styling it with `display: none`.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/hidePopover)

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.hidePopover
```

##### showPopover()

```ts
showPopover(): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13832

The **`showPopover()`** method of the HTMLElement interface shows a Popover_API element (i.e., one that has a valid `popover` attribute) by adding it to the top layer.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/showPopover)

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.showPopover
```

##### togglePopover()

```ts
togglePopover(options?): boolean;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13838

The **`togglePopover()`** method of the HTMLElement interface toggles a Popover_API element (i.e., one that has a valid `popover` attribute) between the hidden and showing states.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/togglePopover)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `options?` | `boolean` |

###### Returns

`boolean`

###### Inherited from

```ts
GridHTMLElement.togglePopover
```

##### addEventListener()

###### Call Signature

```ts
addEventListener<K>(
   type, 
   listener, 
   options?): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13839

###### Type Parameters

| Type Parameter |
| ------ |
| `K` *extends* keyof `HTMLElementEventMap` |

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `type` | `K` |
| `listener` | (`this`, `ev`) => `any` |
| `options?` | `boolean` \| `AddEventListenerOptions` |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.addEventListener
```

###### Call Signature

```ts
addEventListener(
   type, 
   listener, 
   options?): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13840

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `type` | `string` |
| `listener` | `EventListenerOrEventListenerObject` |
| `options?` | `boolean` \| `AddEventListenerOptions` |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.addEventListener
```

##### removeEventListener()

###### Call Signature

```ts
removeEventListener<K>(
   type, 
   listener, 
   options?): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13841

###### Type Parameters

| Type Parameter |
| ------ |
| `K` *extends* keyof `HTMLElementEventMap` |

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `type` | `K` |
| `listener` | (`this`, `ev`) => `any` |
| `options?` | `boolean` \| `EventListenerOptions` |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.removeEventListener
```

###### Call Signature

```ts
removeEventListener(
   type, 
   listener, 
   options?): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:13842

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `type` | `string` |
| `listener` | `EventListenerOrEventListenerObject` |
| `options?` | `boolean` \| `EventListenerOptions` |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.removeEventListener
```

##### blur()

```ts
blur(): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:16073

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/blur)

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.blur
```

##### focus()

```ts
focus(options?): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:16075

[MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/focus)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `options?` | `FocusOptions` |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.focus
```

##### appendChild()

```ts
appendChild<T>(node): T;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21748

The **`appendChild()`** method of the Node interface adds a node to the end of the list of children of a specified parent node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/appendChild)

###### Type Parameters

| Type Parameter |
| ------ |
| `T` *extends* `Node` |

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `node` | `T` |

###### Returns

`T`

###### Inherited from

```ts
GridHTMLElement.appendChild
```

##### cloneNode()

```ts
cloneNode(subtree?): Node;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21754

The **`cloneNode()`** method of the Node interface returns a duplicate of the node on which this method was called.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/cloneNode)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `subtree?` | `boolean` |

###### Returns

`Node`

###### Inherited from

```ts
GridHTMLElement.cloneNode
```

##### compareDocumentPosition()

```ts
compareDocumentPosition(other): number;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21760

The **`compareDocumentPosition()`** method of the Node interface reports the position of its argument node relative to the node on which it is called.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/compareDocumentPosition)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `other` | `Node` |

###### Returns

`number`

###### Inherited from

```ts
GridHTMLElement.compareDocumentPosition
```

##### contains()

```ts
contains(other): boolean;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21766

The **`contains()`** method of the Node interface returns a boolean value indicating whether a node is a descendant of a given node, that is the node itself, one of its direct children (Node.childNodes), one of the children's direct children, and so on.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/contains)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `other` | `null` \| `Node` |

###### Returns

`boolean`

###### Inherited from

```ts
GridHTMLElement.contains
```

##### getRootNode()

```ts
getRootNode(options?): Node;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21772

The **`getRootNode()`** method of the Node interface returns the context object's root, which optionally includes the shadow root if it is available.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/getRootNode)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `options?` | `GetRootNodeOptions` |

###### Returns

`Node`

###### Inherited from

```ts
GridHTMLElement.getRootNode
```

##### hasChildNodes()

```ts
hasChildNodes(): boolean;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21778

The **`hasChildNodes()`** method of the Node interface returns a boolean value indicating whether the given Node has child nodes or not.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/hasChildNodes)

###### Returns

`boolean`

###### Inherited from

```ts
GridHTMLElement.hasChildNodes
```

##### insertBefore()

```ts
insertBefore<T>(node, child): T;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21784

The **`insertBefore()`** method of the Node interface inserts a node before a _reference node_ as a child of a specified _parent node_.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/insertBefore)

###### Type Parameters

| Type Parameter |
| ------ |
| `T` *extends* `Node` |

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `node` | `T` |
| `child` | `null` \| `Node` |

###### Returns

`T`

###### Inherited from

```ts
GridHTMLElement.insertBefore
```

##### isDefaultNamespace()

```ts
isDefaultNamespace(namespace): boolean;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21790

The **`isDefaultNamespace()`** method of the Node interface accepts a namespace URI as an argument.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/isDefaultNamespace)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `namespace` | `null` \| `string` |

###### Returns

`boolean`

###### Inherited from

```ts
GridHTMLElement.isDefaultNamespace
```

##### isEqualNode()

```ts
isEqualNode(otherNode): boolean;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21796

The **`isEqualNode()`** method of the Node interface tests whether two nodes are equal.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/isEqualNode)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `otherNode` | `null` \| `Node` |

###### Returns

`boolean`

###### Inherited from

```ts
GridHTMLElement.isEqualNode
```

##### isSameNode()

```ts
isSameNode(otherNode): boolean;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21802

The **`isSameNode()`** method of the Node interface is a legacy alias the for the `===` strict equality operator.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/isSameNode)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `otherNode` | `null` \| `Node` |

###### Returns

`boolean`

###### Inherited from

```ts
GridHTMLElement.isSameNode
```

##### lookupNamespaceURI()

```ts
lookupNamespaceURI(prefix): null | string;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21808

The **`lookupNamespaceURI()`** method of the Node interface takes a prefix as parameter and returns the namespace URI associated with it on the given node if found (and `null` if not).

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/lookupNamespaceURI)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `prefix` | `null` \| `string` |

###### Returns

`null` \| `string`

###### Inherited from

```ts
GridHTMLElement.lookupNamespaceURI
```

##### lookupPrefix()

```ts
lookupPrefix(namespace): null | string;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21814

The **`lookupPrefix()`** method of the Node interface returns a string containing the prefix for a given namespace URI, if present, and `null` if not.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/lookupPrefix)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `namespace` | `null` \| `string` |

###### Returns

`null` \| `string`

###### Inherited from

```ts
GridHTMLElement.lookupPrefix
```

##### normalize()

```ts
normalize(): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21820

The **`normalize()`** method of the Node interface puts the specified node and all of its sub-tree into a _normalized_ form.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/normalize)

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.normalize
```

##### removeChild()

```ts
removeChild<T>(child): T;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21826

The **`removeChild()`** method of the Node interface removes a child node from the DOM and returns the removed node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/removeChild)

###### Type Parameters

| Type Parameter |
| ------ |
| `T` *extends* `Node` |

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `child` | `T` |

###### Returns

`T`

###### Inherited from

```ts
GridHTMLElement.removeChild
```

##### replaceChild()

```ts
replaceChild<T>(node, child): T;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:21832

The **`replaceChild()`** method of the Node interface replaces a child node within the given (parent) node.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/replaceChild)

###### Type Parameters

| Type Parameter |
| ------ |
| `T` *extends* `Node` |

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `node` | `Node` |
| `child` | `T` |

###### Returns

`T`

###### Inherited from

```ts
GridHTMLElement.replaceChild
```

##### append()

```ts
append(...nodes): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22694

Inserts nodes after the last child of node, while replacing strings in nodes with equivalent Text nodes.

Throws a "HierarchyRequestError" DOMException if the constraints of the node tree are violated.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/append)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| ...`nodes` | (`string` \| `Node`)[] |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.append
```

##### prepend()

```ts
prepend(...nodes): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22702

Inserts nodes before the first child of node, while replacing strings in nodes with equivalent Text nodes.

Throws a "HierarchyRequestError" DOMException if the constraints of the node tree are violated.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/prepend)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| ...`nodes` | (`string` \| `Node`)[] |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.prepend
```

##### querySelector()

###### Call Signature

```ts
querySelector<K>(selectors): null | HTMLElementTagNameMap[K];
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22708

Returns the first element that is a descendant of node that matches selectors.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/querySelector)

###### Type Parameters

| Type Parameter |
| ------ |
| `K` *extends* keyof `HTMLElementTagNameMap` |

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `selectors` | `K` |

###### Returns

`null` \| `HTMLElementTagNameMap`\[`K`\]

###### Inherited from

```ts
GridHTMLElement.querySelector
```

###### Call Signature

```ts
querySelector<K>(selectors): null | SVGElementTagNameMap[K];
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22709

###### Type Parameters

| Type Parameter |
| ------ |
| `K` *extends* keyof `SVGElementTagNameMap` |

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `selectors` | `K` |

###### Returns

`null` \| `SVGElementTagNameMap`\[`K`\]

###### Inherited from

```ts
GridHTMLElement.querySelector
```

###### Call Signature

```ts
querySelector<K>(selectors): null | MathMLElementTagNameMap[K];
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22710

###### Type Parameters

| Type Parameter |
| ------ |
| `K` *extends* keyof `MathMLElementTagNameMap` |

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `selectors` | `K` |

###### Returns

`null` \| `MathMLElementTagNameMap`\[`K`\]

###### Inherited from

```ts
GridHTMLElement.querySelector
```

###### Call Signature

```ts
querySelector<K>(selectors): null | HTMLElementDeprecatedTagNameMap[K];
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22712

###### Type Parameters

| Type Parameter |
| ------ |
| `K` *extends* keyof `HTMLElementDeprecatedTagNameMap` |

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `selectors` | `K` |

###### Returns

`null` \| `HTMLElementDeprecatedTagNameMap`\[`K`\]

###### Deprecated

###### Inherited from

```ts
GridHTMLElement.querySelector
```

###### Call Signature

```ts
querySelector<E>(selectors): null | E;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22713

###### Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| `E` *extends* `Element` | `Element` |

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `selectors` | `string` |

###### Returns

`null` \| `E`

###### Inherited from

```ts
GridHTMLElement.querySelector
```

##### querySelectorAll()

###### Call Signature

```ts
querySelectorAll<K>(selectors): NodeListOf<HTMLElementTagNameMap[K]>;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22719

Returns all element descendants of node that match selectors.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/querySelectorAll)

###### Type Parameters

| Type Parameter |
| ------ |
| `K` *extends* keyof `HTMLElementTagNameMap` |

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `selectors` | `K` |

###### Returns

`NodeListOf`\<`HTMLElementTagNameMap`\[`K`\]\>

###### Inherited from

```ts
GridHTMLElement.querySelectorAll
```

###### Call Signature

```ts
querySelectorAll<K>(selectors): NodeListOf<SVGElementTagNameMap[K]>;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22720

###### Type Parameters

| Type Parameter |
| ------ |
| `K` *extends* keyof `SVGElementTagNameMap` |

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `selectors` | `K` |

###### Returns

`NodeListOf`\<`SVGElementTagNameMap`\[`K`\]\>

###### Inherited from

```ts
GridHTMLElement.querySelectorAll
```

###### Call Signature

```ts
querySelectorAll<K>(selectors): NodeListOf<MathMLElementTagNameMap[K]>;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22721

###### Type Parameters

| Type Parameter |
| ------ |
| `K` *extends* keyof `MathMLElementTagNameMap` |

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `selectors` | `K` |

###### Returns

`NodeListOf`\<`MathMLElementTagNameMap`\[`K`\]\>

###### Inherited from

```ts
GridHTMLElement.querySelectorAll
```

###### Call Signature

```ts
querySelectorAll<K>(selectors): NodeListOf<HTMLElementDeprecatedTagNameMap[K]>;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22723

###### Type Parameters

| Type Parameter |
| ------ |
| `K` *extends* keyof `HTMLElementDeprecatedTagNameMap` |

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `selectors` | `K` |

###### Returns

`NodeListOf`\<`HTMLElementDeprecatedTagNameMap`\[`K`\]\>

###### Deprecated

###### Inherited from

```ts
GridHTMLElement.querySelectorAll
```

###### Call Signature

```ts
querySelectorAll<E>(selectors): NodeListOf<E>;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22724

###### Type Parameters

| Type Parameter | Default type |
| ------ | ------ |
| `E` *extends* `Element` | `Element` |

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `selectors` | `string` |

###### Returns

`NodeListOf`\<`E`\>

###### Inherited from

```ts
GridHTMLElement.querySelectorAll
```

##### replaceChildren()

```ts
replaceChildren(...nodes): void;
```

Defined in: node\_modules/typescript/lib/lib.dom.d.ts:22732

Replace all children of node with nodes, while replacing strings in nodes with equivalent Text nodes.

Throws a "HierarchyRequestError" DOMException if the constraints of the node tree are violated.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/replaceChildren)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| ...`nodes` | (`string` \| `Node`)[] |

###### Returns

`void`

###### Inherited from

```ts
GridHTMLElement.replaceChildren
```

#### Properties

| Property | Modifier | Type | Description | Inherited from | Defined in |
| ------ | ------ | ------ | ------ | ------ | ------ |
| <a id="_gridcomp"></a> `_gridComp?` | `public` | [`GridstackComponent`](#gridstackcomponent) | Back-reference to the Angular GridStack component | - | [angular/projects/lib/src/lib/gridstack.component.ts:41](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L41) |
| <a id="ariaactivedescendantelement"></a> `ariaActiveDescendantElement` | `public` | `null` \| `Element` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaActiveDescendantElement) | `GridHTMLElement.ariaActiveDescendantElement` | node\_modules/typescript/lib/lib.dom.d.ts:2607 |
| <a id="ariaatomic"></a> `ariaAtomic` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaAtomic) | `GridHTMLElement.ariaAtomic` | node\_modules/typescript/lib/lib.dom.d.ts:2609 |
| <a id="ariaautocomplete"></a> `ariaAutoComplete` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaAutoComplete) | `GridHTMLElement.ariaAutoComplete` | node\_modules/typescript/lib/lib.dom.d.ts:2611 |
| <a id="ariabraillelabel"></a> `ariaBrailleLabel` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaBrailleLabel) | `GridHTMLElement.ariaBrailleLabel` | node\_modules/typescript/lib/lib.dom.d.ts:2613 |
| <a id="ariabrailleroledescription"></a> `ariaBrailleRoleDescription` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaBrailleRoleDescription) | `GridHTMLElement.ariaBrailleRoleDescription` | node\_modules/typescript/lib/lib.dom.d.ts:2615 |
| <a id="ariabusy"></a> `ariaBusy` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaBusy) | `GridHTMLElement.ariaBusy` | node\_modules/typescript/lib/lib.dom.d.ts:2617 |
| <a id="ariachecked"></a> `ariaChecked` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaChecked) | `GridHTMLElement.ariaChecked` | node\_modules/typescript/lib/lib.dom.d.ts:2619 |
| <a id="ariacolcount"></a> `ariaColCount` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaColCount) | `GridHTMLElement.ariaColCount` | node\_modules/typescript/lib/lib.dom.d.ts:2621 |
| <a id="ariacolindex"></a> `ariaColIndex` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaColIndex) | `GridHTMLElement.ariaColIndex` | node\_modules/typescript/lib/lib.dom.d.ts:2623 |
| <a id="ariacolindextext"></a> `ariaColIndexText` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaColIndexText) | `GridHTMLElement.ariaColIndexText` | node\_modules/typescript/lib/lib.dom.d.ts:2625 |
| <a id="ariacolspan"></a> `ariaColSpan` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaColSpan) | `GridHTMLElement.ariaColSpan` | node\_modules/typescript/lib/lib.dom.d.ts:2627 |
| <a id="ariacontrolselements"></a> `ariaControlsElements` | `public` | `null` \| readonly `Element`[] | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaControlsElements) | `GridHTMLElement.ariaControlsElements` | node\_modules/typescript/lib/lib.dom.d.ts:2629 |
| <a id="ariacurrent"></a> `ariaCurrent` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaCurrent) | `GridHTMLElement.ariaCurrent` | node\_modules/typescript/lib/lib.dom.d.ts:2631 |
| <a id="ariadescribedbyelements"></a> `ariaDescribedByElements` | `public` | `null` \| readonly `Element`[] | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaDescribedByElements) | `GridHTMLElement.ariaDescribedByElements` | node\_modules/typescript/lib/lib.dom.d.ts:2633 |
| <a id="ariadescription"></a> `ariaDescription` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaDescription) | `GridHTMLElement.ariaDescription` | node\_modules/typescript/lib/lib.dom.d.ts:2635 |
| <a id="ariadetailselements"></a> `ariaDetailsElements` | `public` | `null` \| readonly `Element`[] | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaDetailsElements) | `GridHTMLElement.ariaDetailsElements` | node\_modules/typescript/lib/lib.dom.d.ts:2637 |
| <a id="ariadisabled"></a> `ariaDisabled` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaDisabled) | `GridHTMLElement.ariaDisabled` | node\_modules/typescript/lib/lib.dom.d.ts:2639 |
| <a id="ariaerrormessageelements"></a> `ariaErrorMessageElements` | `public` | `null` \| readonly `Element`[] | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaErrorMessageElements) | `GridHTMLElement.ariaErrorMessageElements` | node\_modules/typescript/lib/lib.dom.d.ts:2641 |
| <a id="ariaexpanded"></a> `ariaExpanded` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaExpanded) | `GridHTMLElement.ariaExpanded` | node\_modules/typescript/lib/lib.dom.d.ts:2643 |
| <a id="ariaflowtoelements"></a> `ariaFlowToElements` | `public` | `null` \| readonly `Element`[] | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaFlowToElements) | `GridHTMLElement.ariaFlowToElements` | node\_modules/typescript/lib/lib.dom.d.ts:2645 |
| <a id="ariahaspopup"></a> `ariaHasPopup` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaHasPopup) | `GridHTMLElement.ariaHasPopup` | node\_modules/typescript/lib/lib.dom.d.ts:2647 |
| <a id="ariahidden"></a> `ariaHidden` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaHidden) | `GridHTMLElement.ariaHidden` | node\_modules/typescript/lib/lib.dom.d.ts:2649 |
| <a id="ariainvalid"></a> `ariaInvalid` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaInvalid) | `GridHTMLElement.ariaInvalid` | node\_modules/typescript/lib/lib.dom.d.ts:2651 |
| <a id="ariakeyshortcuts"></a> `ariaKeyShortcuts` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaKeyShortcuts) | `GridHTMLElement.ariaKeyShortcuts` | node\_modules/typescript/lib/lib.dom.d.ts:2653 |
| <a id="arialabel"></a> `ariaLabel` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaLabel) | `GridHTMLElement.ariaLabel` | node\_modules/typescript/lib/lib.dom.d.ts:2655 |
| <a id="arialabelledbyelements"></a> `ariaLabelledByElements` | `public` | `null` \| readonly `Element`[] | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaLabelledByElements) | `GridHTMLElement.ariaLabelledByElements` | node\_modules/typescript/lib/lib.dom.d.ts:2657 |
| <a id="arialevel"></a> `ariaLevel` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaLevel) | `GridHTMLElement.ariaLevel` | node\_modules/typescript/lib/lib.dom.d.ts:2659 |
| <a id="arialive"></a> `ariaLive` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaLive) | `GridHTMLElement.ariaLive` | node\_modules/typescript/lib/lib.dom.d.ts:2661 |
| <a id="ariamodal"></a> `ariaModal` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaModal) | `GridHTMLElement.ariaModal` | node\_modules/typescript/lib/lib.dom.d.ts:2663 |
| <a id="ariamultiline"></a> `ariaMultiLine` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaMultiLine) | `GridHTMLElement.ariaMultiLine` | node\_modules/typescript/lib/lib.dom.d.ts:2665 |
| <a id="ariamultiselectable"></a> `ariaMultiSelectable` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaMultiSelectable) | `GridHTMLElement.ariaMultiSelectable` | node\_modules/typescript/lib/lib.dom.d.ts:2667 |
| <a id="ariaorientation"></a> `ariaOrientation` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaOrientation) | `GridHTMLElement.ariaOrientation` | node\_modules/typescript/lib/lib.dom.d.ts:2669 |
| <a id="ariaownselements"></a> `ariaOwnsElements` | `public` | `null` \| readonly `Element`[] | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaOwnsElements) | `GridHTMLElement.ariaOwnsElements` | node\_modules/typescript/lib/lib.dom.d.ts:2671 |
| <a id="ariaplaceholder"></a> `ariaPlaceholder` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaPlaceholder) | `GridHTMLElement.ariaPlaceholder` | node\_modules/typescript/lib/lib.dom.d.ts:2673 |
| <a id="ariaposinset"></a> `ariaPosInSet` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaPosInSet) | `GridHTMLElement.ariaPosInSet` | node\_modules/typescript/lib/lib.dom.d.ts:2675 |
| <a id="ariapressed"></a> `ariaPressed` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaPressed) | `GridHTMLElement.ariaPressed` | node\_modules/typescript/lib/lib.dom.d.ts:2677 |
| <a id="ariareadonly"></a> `ariaReadOnly` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaReadOnly) | `GridHTMLElement.ariaReadOnly` | node\_modules/typescript/lib/lib.dom.d.ts:2679 |
| <a id="ariarelevant"></a> `ariaRelevant` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRelevant) | `GridHTMLElement.ariaRelevant` | node\_modules/typescript/lib/lib.dom.d.ts:2681 |
| <a id="ariarequired"></a> `ariaRequired` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRequired) | `GridHTMLElement.ariaRequired` | node\_modules/typescript/lib/lib.dom.d.ts:2683 |
| <a id="ariaroledescription"></a> `ariaRoleDescription` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRoleDescription) | `GridHTMLElement.ariaRoleDescription` | node\_modules/typescript/lib/lib.dom.d.ts:2685 |
| <a id="ariarowcount"></a> `ariaRowCount` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRowCount) | `GridHTMLElement.ariaRowCount` | node\_modules/typescript/lib/lib.dom.d.ts:2687 |
| <a id="ariarowindex"></a> `ariaRowIndex` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRowIndex) | `GridHTMLElement.ariaRowIndex` | node\_modules/typescript/lib/lib.dom.d.ts:2689 |
| <a id="ariarowindextext"></a> `ariaRowIndexText` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRowIndexText) | `GridHTMLElement.ariaRowIndexText` | node\_modules/typescript/lib/lib.dom.d.ts:2691 |
| <a id="ariarowspan"></a> `ariaRowSpan` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRowSpan) | `GridHTMLElement.ariaRowSpan` | node\_modules/typescript/lib/lib.dom.d.ts:2693 |
| <a id="ariaselected"></a> `ariaSelected` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaSelected) | `GridHTMLElement.ariaSelected` | node\_modules/typescript/lib/lib.dom.d.ts:2695 |
| <a id="ariasetsize"></a> `ariaSetSize` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaSetSize) | `GridHTMLElement.ariaSetSize` | node\_modules/typescript/lib/lib.dom.d.ts:2697 |
| <a id="ariasort"></a> `ariaSort` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaSort) | `GridHTMLElement.ariaSort` | node\_modules/typescript/lib/lib.dom.d.ts:2699 |
| <a id="ariavaluemax"></a> `ariaValueMax` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaValueMax) | `GridHTMLElement.ariaValueMax` | node\_modules/typescript/lib/lib.dom.d.ts:2701 |
| <a id="ariavaluemin"></a> `ariaValueMin` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaValueMin) | `GridHTMLElement.ariaValueMin` | node\_modules/typescript/lib/lib.dom.d.ts:2703 |
| <a id="ariavaluenow"></a> `ariaValueNow` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaValueNow) | `GridHTMLElement.ariaValueNow` | node\_modules/typescript/lib/lib.dom.d.ts:2705 |
| <a id="ariavaluetext"></a> `ariaValueText` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaValueText) | `GridHTMLElement.ariaValueText` | node\_modules/typescript/lib/lib.dom.d.ts:2707 |
| <a id="role"></a> `role` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/role) | `GridHTMLElement.role` | node\_modules/typescript/lib/lib.dom.d.ts:2709 |
| <a id="attributes"></a> `attributes` | `readonly` | `NamedNodeMap` | The **`Element.attributes`** property returns a live collection of all attribute nodes registered to the specified node. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/attributes) | `GridHTMLElement.attributes` | node\_modules/typescript/lib/lib.dom.d.ts:10707 |
| <a id="classname"></a> `className` | `public` | `string` | The **`className`** property of the of the specified element. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/className) | `GridHTMLElement.className` | node\_modules/typescript/lib/lib.dom.d.ts:10720 |
| <a id="clientheight"></a> `clientHeight` | `readonly` | `number` | The **`clientHeight`** read-only property of the Element interface is zero for elements with no CSS or inline layout boxes; otherwise, it's the inner height of an element in pixels. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/clientHeight) | `GridHTMLElement.clientHeight` | node\_modules/typescript/lib/lib.dom.d.ts:10726 |
| <a id="clientleft"></a> `clientLeft` | `readonly` | `number` | The **`clientLeft`** read-only property of the Element interface returns the width of the left border of an element in pixels. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/clientLeft) | `GridHTMLElement.clientLeft` | node\_modules/typescript/lib/lib.dom.d.ts:10732 |
| <a id="clienttop"></a> `clientTop` | `readonly` | `number` | The **`clientTop`** read-only property of the Element interface returns the width of the top border of an element in pixels. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/clientTop) | `GridHTMLElement.clientTop` | node\_modules/typescript/lib/lib.dom.d.ts:10738 |
| <a id="clientwidth"></a> `clientWidth` | `readonly` | `number` | The **`clientWidth`** read-only property of the Element interface is zero for inline elements and elements with no CSS; otherwise, it's the inner width of an element in pixels. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/clientWidth) | `GridHTMLElement.clientWidth` | node\_modules/typescript/lib/lib.dom.d.ts:10744 |
| <a id="currentcsszoom"></a> `currentCSSZoom` | `readonly` | `number` | The **`currentCSSZoom`** read-only property of the Element interface provides the 'effective' CSS `zoom` of an element, taking into account the zoom applied to the element and all its parent elements. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/currentCSSZoom) | `GridHTMLElement.currentCSSZoom` | node\_modules/typescript/lib/lib.dom.d.ts:10750 |
| <a id="id"></a> `id` | `public` | `string` | The **`id`** property of the Element interface represents the element's identifier, reflecting the **`id`** global attribute. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/id) | `GridHTMLElement.id` | node\_modules/typescript/lib/lib.dom.d.ts:10756 |
| <a id="innerhtml"></a> `innerHTML` | `public` | `string` | The **`innerHTML`** property of the Element interface gets or sets the HTML or XML markup contained within the element. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/innerHTML) | `GridHTMLElement.innerHTML` | node\_modules/typescript/lib/lib.dom.d.ts:10762 |
| <a id="localname"></a> `localName` | `readonly` | `string` | The **`Element.localName`** read-only property returns the local part of the qualified name of an element. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/localName) | `GridHTMLElement.localName` | node\_modules/typescript/lib/lib.dom.d.ts:10768 |
| <a id="namespaceuri"></a> `namespaceURI` | `readonly` | `null` \| `string` | The **`Element.namespaceURI`** read-only property returns the namespace URI of the element, or `null` if the element is not in a namespace. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/namespaceURI) | `GridHTMLElement.namespaceURI` | node\_modules/typescript/lib/lib.dom.d.ts:10774 |
| <a id="onfullscreenchange"></a> `onfullscreenchange` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/fullscreenchange_event) | `GridHTMLElement.onfullscreenchange` | node\_modules/typescript/lib/lib.dom.d.ts:10776 |
| <a id="onfullscreenerror"></a> `onfullscreenerror` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/fullscreenerror_event) | `GridHTMLElement.onfullscreenerror` | node\_modules/typescript/lib/lib.dom.d.ts:10778 |
| <a id="outerhtml"></a> `outerHTML` | `public` | `string` | The **`outerHTML`** attribute of the Element DOM interface gets the serialized HTML fragment describing the element including its descendants. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/outerHTML) | `GridHTMLElement.outerHTML` | node\_modules/typescript/lib/lib.dom.d.ts:10784 |
| <a id="ownerdocument"></a> `ownerDocument` | `readonly` | `Document` | The read-only **`ownerDocument`** property of the Node interface returns the top-level document object of the node. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/ownerDocument) | `GridHTMLElement.ownerDocument` | node\_modules/typescript/lib/lib.dom.d.ts:10785 |
| <a id="prefix"></a> `prefix` | `readonly` | `null` \| `string` | The **`Element.prefix`** read-only property returns the namespace prefix of the specified element, or `null` if no prefix is specified. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/prefix) | `GridHTMLElement.prefix` | node\_modules/typescript/lib/lib.dom.d.ts:10798 |
| <a id="scrollheight"></a> `scrollHeight` | `readonly` | `number` | The **`scrollHeight`** read-only property of the Element interface is a measurement of the height of an element's content, including content not visible on the screen due to overflow. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollHeight) | `GridHTMLElement.scrollHeight` | node\_modules/typescript/lib/lib.dom.d.ts:10804 |
| <a id="scrollleft"></a> `scrollLeft` | `public` | `number` | The **`scrollLeft`** property of the Element interface gets or sets the number of pixels by which an element's content is scrolled from its left edge. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollLeft) | `GridHTMLElement.scrollLeft` | node\_modules/typescript/lib/lib.dom.d.ts:10810 |
| <a id="scrolltop"></a> `scrollTop` | `public` | `number` | The **`scrollTop`** property of the Element interface gets or sets the number of pixels by which an element's content is scrolled from its top edge. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollTop) | `GridHTMLElement.scrollTop` | node\_modules/typescript/lib/lib.dom.d.ts:10816 |
| <a id="scrollwidth"></a> `scrollWidth` | `readonly` | `number` | The **`scrollWidth`** read-only property of the Element interface is a measurement of the width of an element's content, including content not visible on the screen due to overflow. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollWidth) | `GridHTMLElement.scrollWidth` | node\_modules/typescript/lib/lib.dom.d.ts:10822 |
| <a id="shadowroot"></a> `shadowRoot` | `readonly` | `null` \| `ShadowRoot` | The `Element.shadowRoot` read-only property represents the shadow root hosted by the element. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/shadowRoot) | `GridHTMLElement.shadowRoot` | node\_modules/typescript/lib/lib.dom.d.ts:10828 |
| <a id="slot"></a> `slot` | `public` | `string` | The **`slot`** property of the Element interface returns the name of the shadow DOM slot the element is inserted in. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/slot) | `GridHTMLElement.slot` | node\_modules/typescript/lib/lib.dom.d.ts:10834 |
| <a id="tagname"></a> `tagName` | `readonly` | `string` | The **`tagName`** read-only property of the Element interface returns the tag name of the element on which it's called. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/tagName) | `GridHTMLElement.tagName` | node\_modules/typescript/lib/lib.dom.d.ts:10840 |
| <a id="attributestylemap"></a> `attributeStyleMap` | `readonly` | `StylePropertyMap` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/attributeStyleMap) | `GridHTMLElement.attributeStyleMap` | node\_modules/typescript/lib/lib.dom.d.ts:11117 |
| <a id="contenteditable"></a> `contentEditable` | `public` | `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/contentEditable) | `GridHTMLElement.contentEditable` | node\_modules/typescript/lib/lib.dom.d.ts:11125 |
| <a id="enterkeyhint"></a> `enterKeyHint` | `public` | `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/enterKeyHint) | `GridHTMLElement.enterKeyHint` | node\_modules/typescript/lib/lib.dom.d.ts:11127 |
| <a id="inputmode"></a> `inputMode` | `public` | `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/inputMode) | `GridHTMLElement.inputMode` | node\_modules/typescript/lib/lib.dom.d.ts:11129 |
| <a id="iscontenteditable"></a> `isContentEditable` | `readonly` | `boolean` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/isContentEditable) | `GridHTMLElement.isContentEditable` | node\_modules/typescript/lib/lib.dom.d.ts:11131 |
| <a id="onabort"></a> `onabort` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/abort_event) | `GridHTMLElement.onabort` | node\_modules/typescript/lib/lib.dom.d.ts:12743 |
| <a id="onanimationcancel"></a> `onanimationcancel` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationcancel_event) | `GridHTMLElement.onanimationcancel` | node\_modules/typescript/lib/lib.dom.d.ts:12745 |
| <a id="onanimationend"></a> `onanimationend` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationend_event) | `GridHTMLElement.onanimationend` | node\_modules/typescript/lib/lib.dom.d.ts:12747 |
| <a id="onanimationiteration"></a> `onanimationiteration` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationiteration_event) | `GridHTMLElement.onanimationiteration` | node\_modules/typescript/lib/lib.dom.d.ts:12749 |
| <a id="onanimationstart"></a> `onanimationstart` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationstart_event) | `GridHTMLElement.onanimationstart` | node\_modules/typescript/lib/lib.dom.d.ts:12751 |
| <a id="onauxclick"></a> `onauxclick` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/auxclick_event) | `GridHTMLElement.onauxclick` | node\_modules/typescript/lib/lib.dom.d.ts:12753 |
| <a id="onbeforeinput"></a> `onbeforeinput` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/beforeinput_event) | `GridHTMLElement.onbeforeinput` | node\_modules/typescript/lib/lib.dom.d.ts:12755 |
| <a id="onbeforematch"></a> `onbeforematch` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/beforematch_event) | `GridHTMLElement.onbeforematch` | node\_modules/typescript/lib/lib.dom.d.ts:12757 |
| <a id="onbeforetoggle"></a> `onbeforetoggle` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/beforetoggle_event) | `GridHTMLElement.onbeforetoggle` | node\_modules/typescript/lib/lib.dom.d.ts:12759 |
| <a id="onblur"></a> `onblur` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/blur_event) | `GridHTMLElement.onblur` | node\_modules/typescript/lib/lib.dom.d.ts:12761 |
| <a id="oncancel"></a> `oncancel` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLDialogElement/cancel_event) | `GridHTMLElement.oncancel` | node\_modules/typescript/lib/lib.dom.d.ts:12763 |
| <a id="oncanplay"></a> `oncanplay` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/canplay_event) | `GridHTMLElement.oncanplay` | node\_modules/typescript/lib/lib.dom.d.ts:12765 |
| <a id="oncanplaythrough"></a> `oncanplaythrough` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/canplaythrough_event) | `GridHTMLElement.oncanplaythrough` | node\_modules/typescript/lib/lib.dom.d.ts:12767 |
| <a id="onchange"></a> `onchange` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/change_event) | `GridHTMLElement.onchange` | node\_modules/typescript/lib/lib.dom.d.ts:12769 |
| <a id="onclick"></a> `onclick` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/click_event) | `GridHTMLElement.onclick` | node\_modules/typescript/lib/lib.dom.d.ts:12771 |
| <a id="onclose"></a> `onclose` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLDialogElement/close_event) | `GridHTMLElement.onclose` | node\_modules/typescript/lib/lib.dom.d.ts:12773 |
| <a id="oncontextlost"></a> `oncontextlost` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLCanvasElement/contextlost_event) | `GridHTMLElement.oncontextlost` | node\_modules/typescript/lib/lib.dom.d.ts:12775 |
| <a id="oncontextmenu"></a> `oncontextmenu` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/contextmenu_event) | `GridHTMLElement.oncontextmenu` | node\_modules/typescript/lib/lib.dom.d.ts:12777 |
| <a id="oncontextrestored"></a> `oncontextrestored` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLCanvasElement/contextrestored_event) | `GridHTMLElement.oncontextrestored` | node\_modules/typescript/lib/lib.dom.d.ts:12779 |
| <a id="oncopy"></a> `oncopy` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/copy_event) | `GridHTMLElement.oncopy` | node\_modules/typescript/lib/lib.dom.d.ts:12781 |
| <a id="oncuechange"></a> `oncuechange` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLTrackElement/cuechange_event) | `GridHTMLElement.oncuechange` | node\_modules/typescript/lib/lib.dom.d.ts:12783 |
| <a id="oncut"></a> `oncut` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/cut_event) | `GridHTMLElement.oncut` | node\_modules/typescript/lib/lib.dom.d.ts:12785 |
| <a id="ondblclick"></a> `ondblclick` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/dblclick_event) | `GridHTMLElement.ondblclick` | node\_modules/typescript/lib/lib.dom.d.ts:12787 |
| <a id="ondrag"></a> `ondrag` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/drag_event) | `GridHTMLElement.ondrag` | node\_modules/typescript/lib/lib.dom.d.ts:12789 |
| <a id="ondragend"></a> `ondragend` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dragend_event) | `GridHTMLElement.ondragend` | node\_modules/typescript/lib/lib.dom.d.ts:12791 |
| <a id="ondragenter"></a> `ondragenter` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dragenter_event) | `GridHTMLElement.ondragenter` | node\_modules/typescript/lib/lib.dom.d.ts:12793 |
| <a id="ondragleave"></a> `ondragleave` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dragleave_event) | `GridHTMLElement.ondragleave` | node\_modules/typescript/lib/lib.dom.d.ts:12795 |
| <a id="ondragover"></a> `ondragover` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dragover_event) | `GridHTMLElement.ondragover` | node\_modules/typescript/lib/lib.dom.d.ts:12797 |
| <a id="ondragstart"></a> `ondragstart` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dragstart_event) | `GridHTMLElement.ondragstart` | node\_modules/typescript/lib/lib.dom.d.ts:12799 |
| <a id="ondrop"></a> `ondrop` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/drop_event) | `GridHTMLElement.ondrop` | node\_modules/typescript/lib/lib.dom.d.ts:12801 |
| <a id="ondurationchange"></a> `ondurationchange` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/durationchange_event) | `GridHTMLElement.ondurationchange` | node\_modules/typescript/lib/lib.dom.d.ts:12803 |
| <a id="onemptied"></a> `onemptied` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/emptied_event) | `GridHTMLElement.onemptied` | node\_modules/typescript/lib/lib.dom.d.ts:12805 |
| <a id="onended"></a> `onended` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/ended_event) | `GridHTMLElement.onended` | node\_modules/typescript/lib/lib.dom.d.ts:12807 |
| <a id="onerror"></a> `onerror` | `public` | `OnErrorEventHandler` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/error_event) | `GridHTMLElement.onerror` | node\_modules/typescript/lib/lib.dom.d.ts:12809 |
| <a id="onfocus"></a> `onfocus` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/focus_event) | `GridHTMLElement.onfocus` | node\_modules/typescript/lib/lib.dom.d.ts:12811 |
| <a id="onformdata"></a> `onformdata` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLFormElement/formdata_event) | `GridHTMLElement.onformdata` | node\_modules/typescript/lib/lib.dom.d.ts:12813 |
| <a id="ongotpointercapture"></a> `ongotpointercapture` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/gotpointercapture_event) | `GridHTMLElement.ongotpointercapture` | node\_modules/typescript/lib/lib.dom.d.ts:12815 |
| <a id="oninput"></a> `oninput` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/input_event) | `GridHTMLElement.oninput` | node\_modules/typescript/lib/lib.dom.d.ts:12817 |
| <a id="oninvalid"></a> `oninvalid` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLInputElement/invalid_event) | `GridHTMLElement.oninvalid` | node\_modules/typescript/lib/lib.dom.d.ts:12819 |
| <a id="onkeydown"></a> `onkeydown` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/keydown_event) | `GridHTMLElement.onkeydown` | node\_modules/typescript/lib/lib.dom.d.ts:12821 |
| <a id="onkeypress"></a> ~~`onkeypress`~~ | `public` | `null` \| (`this`, `ev`) => `any` | **Deprecated** [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/keypress_event) | `GridHTMLElement.onkeypress` | node\_modules/typescript/lib/lib.dom.d.ts:12827 |
| <a id="onkeyup"></a> `onkeyup` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/keyup_event) | `GridHTMLElement.onkeyup` | node\_modules/typescript/lib/lib.dom.d.ts:12829 |
| <a id="onload"></a> `onload` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/load_event) | `GridHTMLElement.onload` | node\_modules/typescript/lib/lib.dom.d.ts:12831 |
| <a id="onloadeddata"></a> `onloadeddata` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/loadeddata_event) | `GridHTMLElement.onloadeddata` | node\_modules/typescript/lib/lib.dom.d.ts:12833 |
| <a id="onloadedmetadata"></a> `onloadedmetadata` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/loadedmetadata_event) | `GridHTMLElement.onloadedmetadata` | node\_modules/typescript/lib/lib.dom.d.ts:12835 |
| <a id="onloadstart"></a> `onloadstart` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/loadstart_event) | `GridHTMLElement.onloadstart` | node\_modules/typescript/lib/lib.dom.d.ts:12837 |
| <a id="onlostpointercapture"></a> `onlostpointercapture` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/lostpointercapture_event) | `GridHTMLElement.onlostpointercapture` | node\_modules/typescript/lib/lib.dom.d.ts:12839 |
| <a id="onmousedown"></a> `onmousedown` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mousedown_event) | `GridHTMLElement.onmousedown` | node\_modules/typescript/lib/lib.dom.d.ts:12841 |
| <a id="onmouseenter"></a> `onmouseenter` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mouseenter_event) | `GridHTMLElement.onmouseenter` | node\_modules/typescript/lib/lib.dom.d.ts:12843 |
| <a id="onmouseleave"></a> `onmouseleave` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mouseleave_event) | `GridHTMLElement.onmouseleave` | node\_modules/typescript/lib/lib.dom.d.ts:12845 |
| <a id="onmousemove"></a> `onmousemove` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mousemove_event) | `GridHTMLElement.onmousemove` | node\_modules/typescript/lib/lib.dom.d.ts:12847 |
| <a id="onmouseout"></a> `onmouseout` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mouseout_event) | `GridHTMLElement.onmouseout` | node\_modules/typescript/lib/lib.dom.d.ts:12849 |
| <a id="onmouseover"></a> `onmouseover` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mouseover_event) | `GridHTMLElement.onmouseover` | node\_modules/typescript/lib/lib.dom.d.ts:12851 |
| <a id="onmouseup"></a> `onmouseup` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mouseup_event) | `GridHTMLElement.onmouseup` | node\_modules/typescript/lib/lib.dom.d.ts:12853 |
| <a id="onpaste"></a> `onpaste` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/paste_event) | `GridHTMLElement.onpaste` | node\_modules/typescript/lib/lib.dom.d.ts:12855 |
| <a id="onpause"></a> `onpause` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/pause_event) | `GridHTMLElement.onpause` | node\_modules/typescript/lib/lib.dom.d.ts:12857 |
| <a id="onplay"></a> `onplay` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/play_event) | `GridHTMLElement.onplay` | node\_modules/typescript/lib/lib.dom.d.ts:12859 |
| <a id="onplaying"></a> `onplaying` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/playing_event) | `GridHTMLElement.onplaying` | node\_modules/typescript/lib/lib.dom.d.ts:12861 |
| <a id="onpointercancel"></a> `onpointercancel` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointercancel_event) | `GridHTMLElement.onpointercancel` | node\_modules/typescript/lib/lib.dom.d.ts:12863 |
| <a id="onpointerdown"></a> `onpointerdown` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerdown_event) | `GridHTMLElement.onpointerdown` | node\_modules/typescript/lib/lib.dom.d.ts:12865 |
| <a id="onpointerenter"></a> `onpointerenter` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerenter_event) | `GridHTMLElement.onpointerenter` | node\_modules/typescript/lib/lib.dom.d.ts:12867 |
| <a id="onpointerleave"></a> `onpointerleave` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerleave_event) | `GridHTMLElement.onpointerleave` | node\_modules/typescript/lib/lib.dom.d.ts:12869 |
| <a id="onpointermove"></a> `onpointermove` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointermove_event) | `GridHTMLElement.onpointermove` | node\_modules/typescript/lib/lib.dom.d.ts:12871 |
| <a id="onpointerout"></a> `onpointerout` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerout_event) | `GridHTMLElement.onpointerout` | node\_modules/typescript/lib/lib.dom.d.ts:12873 |
| <a id="onpointerover"></a> `onpointerover` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerover_event) | `GridHTMLElement.onpointerover` | node\_modules/typescript/lib/lib.dom.d.ts:12875 |
| <a id="onpointerrawupdate"></a> `onpointerrawupdate` | `public` | `null` \| (`this`, `ev`) => `any` | Available only in secure contexts. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerrawupdate_event) | `GridHTMLElement.onpointerrawupdate` | node\_modules/typescript/lib/lib.dom.d.ts:12881 |
| <a id="onpointerup"></a> `onpointerup` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerup_event) | `GridHTMLElement.onpointerup` | node\_modules/typescript/lib/lib.dom.d.ts:12883 |
| <a id="onprogress"></a> `onprogress` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/progress_event) | `GridHTMLElement.onprogress` | node\_modules/typescript/lib/lib.dom.d.ts:12885 |
| <a id="onratechange"></a> `onratechange` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/ratechange_event) | `GridHTMLElement.onratechange` | node\_modules/typescript/lib/lib.dom.d.ts:12887 |
| <a id="onreset"></a> `onreset` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLFormElement/reset_event) | `GridHTMLElement.onreset` | node\_modules/typescript/lib/lib.dom.d.ts:12889 |
| <a id="onresize"></a> `onresize` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLVideoElement/resize_event) | `GridHTMLElement.onresize` | node\_modules/typescript/lib/lib.dom.d.ts:12891 |
| <a id="onscroll"></a> `onscroll` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/scroll_event) | `GridHTMLElement.onscroll` | node\_modules/typescript/lib/lib.dom.d.ts:12893 |
| <a id="onscrollend"></a> `onscrollend` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/scrollend_event) | `GridHTMLElement.onscrollend` | node\_modules/typescript/lib/lib.dom.d.ts:12895 |
| <a id="onsecuritypolicyviolation"></a> `onsecuritypolicyviolation` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/securitypolicyviolation_event) | `GridHTMLElement.onsecuritypolicyviolation` | node\_modules/typescript/lib/lib.dom.d.ts:12897 |
| <a id="onseeked"></a> `onseeked` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/seeked_event) | `GridHTMLElement.onseeked` | node\_modules/typescript/lib/lib.dom.d.ts:12899 |
| <a id="onseeking"></a> `onseeking` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/seeking_event) | `GridHTMLElement.onseeking` | node\_modules/typescript/lib/lib.dom.d.ts:12901 |
| <a id="onselect"></a> `onselect` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLInputElement/select_event) | `GridHTMLElement.onselect` | node\_modules/typescript/lib/lib.dom.d.ts:12903 |
| <a id="onselectionchange"></a> `onselectionchange` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/selectionchange_event) | `GridHTMLElement.onselectionchange` | node\_modules/typescript/lib/lib.dom.d.ts:12905 |
| <a id="onselectstart"></a> `onselectstart` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/selectstart_event) | `GridHTMLElement.onselectstart` | node\_modules/typescript/lib/lib.dom.d.ts:12907 |
| <a id="onslotchange"></a> `onslotchange` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLSlotElement/slotchange_event) | `GridHTMLElement.onslotchange` | node\_modules/typescript/lib/lib.dom.d.ts:12909 |
| <a id="onstalled"></a> `onstalled` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/stalled_event) | `GridHTMLElement.onstalled` | node\_modules/typescript/lib/lib.dom.d.ts:12911 |
| <a id="onsubmit"></a> `onsubmit` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLFormElement/submit_event) | `GridHTMLElement.onsubmit` | node\_modules/typescript/lib/lib.dom.d.ts:12913 |
| <a id="onsuspend"></a> `onsuspend` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/suspend_event) | `GridHTMLElement.onsuspend` | node\_modules/typescript/lib/lib.dom.d.ts:12915 |
| <a id="ontimeupdate"></a> `ontimeupdate` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/timeupdate_event) | `GridHTMLElement.ontimeupdate` | node\_modules/typescript/lib/lib.dom.d.ts:12917 |
| <a id="ontoggle"></a> `ontoggle` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/toggle_event) | `GridHTMLElement.ontoggle` | node\_modules/typescript/lib/lib.dom.d.ts:12919 |
| <a id="ontouchcancel"></a> `ontouchcancel?` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/touchcancel_event) | `GridHTMLElement.ontouchcancel` | node\_modules/typescript/lib/lib.dom.d.ts:12921 |
| <a id="ontouchend"></a> `ontouchend?` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/touchend_event) | `GridHTMLElement.ontouchend` | node\_modules/typescript/lib/lib.dom.d.ts:12923 |
| <a id="ontouchmove"></a> `ontouchmove?` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/touchmove_event) | `GridHTMLElement.ontouchmove` | node\_modules/typescript/lib/lib.dom.d.ts:12925 |
| <a id="ontouchstart"></a> `ontouchstart?` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/touchstart_event) | `GridHTMLElement.ontouchstart` | node\_modules/typescript/lib/lib.dom.d.ts:12927 |
| <a id="ontransitioncancel"></a> `ontransitioncancel` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/transitioncancel_event) | `GridHTMLElement.ontransitioncancel` | node\_modules/typescript/lib/lib.dom.d.ts:12929 |
| <a id="ontransitionend"></a> `ontransitionend` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/transitionend_event) | `GridHTMLElement.ontransitionend` | node\_modules/typescript/lib/lib.dom.d.ts:12931 |
| <a id="ontransitionrun"></a> `ontransitionrun` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/transitionrun_event) | `GridHTMLElement.ontransitionrun` | node\_modules/typescript/lib/lib.dom.d.ts:12933 |
| <a id="ontransitionstart"></a> `ontransitionstart` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/transitionstart_event) | `GridHTMLElement.ontransitionstart` | node\_modules/typescript/lib/lib.dom.d.ts:12935 |
| <a id="onvolumechange"></a> `onvolumechange` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/volumechange_event) | `GridHTMLElement.onvolumechange` | node\_modules/typescript/lib/lib.dom.d.ts:12937 |
| <a id="onwaiting"></a> `onwaiting` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/waiting_event) | `GridHTMLElement.onwaiting` | node\_modules/typescript/lib/lib.dom.d.ts:12939 |
| <a id="onwebkitanimationend"></a> ~~`onwebkitanimationend`~~ | `public` | `null` \| (`this`, `ev`) => `any` | **Deprecated** This is a legacy alias of `onanimationend`. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationend_event) | `GridHTMLElement.onwebkitanimationend` | node\_modules/typescript/lib/lib.dom.d.ts:12945 |
| <a id="onwebkitanimationiteration"></a> ~~`onwebkitanimationiteration`~~ | `public` | `null` \| (`this`, `ev`) => `any` | **Deprecated** This is a legacy alias of `onanimationiteration`. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationiteration_event) | `GridHTMLElement.onwebkitanimationiteration` | node\_modules/typescript/lib/lib.dom.d.ts:12951 |
| <a id="onwebkitanimationstart"></a> ~~`onwebkitanimationstart`~~ | `public` | `null` \| (`this`, `ev`) => `any` | **Deprecated** This is a legacy alias of `onanimationstart`. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationstart_event) | `GridHTMLElement.onwebkitanimationstart` | node\_modules/typescript/lib/lib.dom.d.ts:12957 |
| <a id="onwebkittransitionend"></a> ~~`onwebkittransitionend`~~ | `public` | `null` \| (`this`, `ev`) => `any` | **Deprecated** This is a legacy alias of `ontransitionend`. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/transitionend_event) | `GridHTMLElement.onwebkittransitionend` | node\_modules/typescript/lib/lib.dom.d.ts:12963 |
| <a id="onwheel"></a> `onwheel` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/wheel_event) | `GridHTMLElement.onwheel` | node\_modules/typescript/lib/lib.dom.d.ts:12965 |
| <a id="accesskey"></a> `accessKey` | `public` | `string` | The **`HTMLElement.accessKey`** property sets the keystroke which a user can press to jump to a given element. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/accessKey) | `GridHTMLElement.accessKey` | node\_modules/typescript/lib/lib.dom.d.ts:13688 |
| <a id="accesskeylabel"></a> `accessKeyLabel` | `readonly` | `string` | The **`HTMLElement.accessKeyLabel`** read-only property returns a string containing the element's browser-assigned access key (if any); otherwise it returns an empty string. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/accessKeyLabel) | `GridHTMLElement.accessKeyLabel` | node\_modules/typescript/lib/lib.dom.d.ts:13694 |
| <a id="autocapitalize"></a> `autocapitalize` | `public` | `string` | The **`autocapitalize`** property of the HTMLElement interface represents the element's capitalization behavior for user input. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/autocapitalize) | `GridHTMLElement.autocapitalize` | node\_modules/typescript/lib/lib.dom.d.ts:13700 |
| <a id="autocorrect"></a> `autocorrect` | `public` | `boolean` | The **`autocorrect`** property of the HTMLElement interface controls whether or not autocorrection of editable text is enabled for spelling and/or punctuation errors. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/autocorrect) | `GridHTMLElement.autocorrect` | node\_modules/typescript/lib/lib.dom.d.ts:13706 |
| <a id="dir"></a> `dir` | `public` | `string` | The **`HTMLElement.dir`** property indicates the text writing directionality of the content of the current element. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dir) | `GridHTMLElement.dir` | node\_modules/typescript/lib/lib.dom.d.ts:13712 |
| <a id="draggable"></a> `draggable` | `public` | `boolean` | The **`draggable`** property of the HTMLElement interface gets and sets a Boolean primitive indicating if the element is draggable. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/draggable) | `GridHTMLElement.draggable` | node\_modules/typescript/lib/lib.dom.d.ts:13718 |
| <a id="hidden"></a> `hidden` | `public` | `boolean` | The HTMLElement property **`hidden`** reflects the value of the element's `hidden` attribute. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/hidden) | `GridHTMLElement.hidden` | node\_modules/typescript/lib/lib.dom.d.ts:13724 |
| <a id="inert"></a> `inert` | `public` | `boolean` | The HTMLElement property **`inert`** reflects the value of the element's `inert` attribute. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/inert) | `GridHTMLElement.inert` | node\_modules/typescript/lib/lib.dom.d.ts:13730 |
| <a id="innertext"></a> `innerText` | `public` | `string` | The **`innerText`** property of the HTMLElement interface represents the rendered text content of a node and its descendants. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/innerText) | `GridHTMLElement.innerText` | node\_modules/typescript/lib/lib.dom.d.ts:13736 |
| <a id="lang"></a> `lang` | `public` | `string` | The **`lang`** property of the HTMLElement interface indicates the base language of an element's attribute values and text content, in the form of a MISSING: RFC(5646, 'BCP 47 language identifier tag')]. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/lang) | `GridHTMLElement.lang` | node\_modules/typescript/lib/lib.dom.d.ts:13742 |
| <a id="offsetheight"></a> `offsetHeight` | `readonly` | `number` | The **`offsetHeight`** read-only property of the HTMLElement interface returns the height of an element, including vertical padding and borders, as an integer. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/offsetHeight) | `GridHTMLElement.offsetHeight` | node\_modules/typescript/lib/lib.dom.d.ts:13748 |
| <a id="offsetleft"></a> `offsetLeft` | `readonly` | `number` | The **`offsetLeft`** read-only property of the HTMLElement interface returns the number of pixels that the _upper left corner_ of the current element is offset to the left within the HTMLElement.offsetParent node. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/offsetLeft) | `GridHTMLElement.offsetLeft` | node\_modules/typescript/lib/lib.dom.d.ts:13754 |
| <a id="offsetparent"></a> `offsetParent` | `readonly` | `null` \| `Element` | The **`HTMLElement.offsetParent`** read-only property returns a reference to the element which is the closest (nearest in the containment hierarchy) positioned ancestor element. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/offsetParent) | `GridHTMLElement.offsetParent` | node\_modules/typescript/lib/lib.dom.d.ts:13760 |
| <a id="offsettop"></a> `offsetTop` | `readonly` | `number` | The **`offsetTop`** read-only property of the HTMLElement interface returns the distance from the outer border of the current element (including its margin) to the top padding edge of the HTMLelement.offsetParent, the _closest positioned_ ancestor element. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/offsetTop) | `GridHTMLElement.offsetTop` | node\_modules/typescript/lib/lib.dom.d.ts:13766 |
| <a id="offsetwidth"></a> `offsetWidth` | `readonly` | `number` | The **`offsetWidth`** read-only property of the HTMLElement interface returns the layout width of an element as an integer. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/offsetWidth) | `GridHTMLElement.offsetWidth` | node\_modules/typescript/lib/lib.dom.d.ts:13772 |
| <a id="outertext"></a> `outerText` | `public` | `string` | The **`outerText`** property of the HTMLElement interface returns the same value as HTMLElement.innerText. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/outerText) | `GridHTMLElement.outerText` | node\_modules/typescript/lib/lib.dom.d.ts:13778 |
| <a id="popover"></a> `popover` | `public` | `null` \| `string` | The **`popover`** property of the HTMLElement interface gets and sets an element's popover state via JavaScript (`'auto'`, `'hint'`, or `'manual'`), and can be used for feature detection. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/popover) | `GridHTMLElement.popover` | node\_modules/typescript/lib/lib.dom.d.ts:13784 |
| <a id="spellcheck"></a> `spellcheck` | `public` | `boolean` | The **`spellcheck`** property of the HTMLElement interface represents a boolean value that controls the spell-checking hint. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/spellcheck) | `GridHTMLElement.spellcheck` | node\_modules/typescript/lib/lib.dom.d.ts:13790 |
| <a id="title"></a> `title` | `public` | `string` | The **`HTMLElement.title`** property represents the title of the element: the text usually displayed in a 'tooltip' popup when the mouse is over the node. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/title) | `GridHTMLElement.title` | node\_modules/typescript/lib/lib.dom.d.ts:13796 |
| <a id="translate"></a> `translate` | `public` | `boolean` | The **`translate`** property of the HTMLElement interface indicates whether an element's attribute values and the values of its Text node children are to be translated when the page is localized, or whether to leave them unchanged. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/translate) | `GridHTMLElement.translate` | node\_modules/typescript/lib/lib.dom.d.ts:13802 |
| <a id="writingsuggestions"></a> `writingSuggestions` | `public` | `string` | The **`writingSuggestions`** property of the HTMLElement interface is a string indicating if browser-provided writing suggestions should be enabled under the scope of the element or not. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/writingSuggestions) | `GridHTMLElement.writingSuggestions` | node\_modules/typescript/lib/lib.dom.d.ts:13808 |
| <a id="autofocus"></a> `autofocus` | `public` | `boolean` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/autofocus) | `GridHTMLElement.autofocus` | node\_modules/typescript/lib/lib.dom.d.ts:16065 |
| <a id="dataset"></a> `dataset` | `readonly` | `DOMStringMap` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dataset) | `GridHTMLElement.dataset` | node\_modules/typescript/lib/lib.dom.d.ts:16067 |
| <a id="nonce"></a> `nonce?` | `public` | `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/nonce) | `GridHTMLElement.nonce` | node\_modules/typescript/lib/lib.dom.d.ts:16069 |
| <a id="tabindex"></a> `tabIndex` | `public` | `number` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/tabIndex) | `GridHTMLElement.tabIndex` | node\_modules/typescript/lib/lib.dom.d.ts:16071 |
| <a id="baseuri"></a> `baseURI` | `readonly` | `string` | The read-only **`baseURI`** property of the Node interface returns the absolute base URL of the document containing the node. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/baseURI) | `GridHTMLElement.baseURI` | node\_modules/typescript/lib/lib.dom.d.ts:21664 |
| <a id="childnodes"></a> `childNodes` | `readonly` | `NodeListOf`\<`ChildNode`\> | The read-only **`childNodes`** property of the Node interface returns a live the first child node is assigned index `0`. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/childNodes) | `GridHTMLElement.childNodes` | node\_modules/typescript/lib/lib.dom.d.ts:21670 |
| <a id="firstchild"></a> `firstChild` | `readonly` | `null` \| `ChildNode` | The read-only **`firstChild`** property of the Node interface returns the node's first child in the tree, or `null` if the node has no children. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/firstChild) | `GridHTMLElement.firstChild` | node\_modules/typescript/lib/lib.dom.d.ts:21676 |
| <a id="isconnected"></a> `isConnected` | `readonly` | `boolean` | The read-only **`isConnected`** property of the Node interface returns a boolean indicating whether the node is connected (directly or indirectly) to a Document object. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/isConnected) | `GridHTMLElement.isConnected` | node\_modules/typescript/lib/lib.dom.d.ts:21682 |
| <a id="lastchild"></a> `lastChild` | `readonly` | `null` \| `ChildNode` | The read-only **`lastChild`** property of the Node interface returns the last child of the node, or `null` if there are no child nodes. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/lastChild) | `GridHTMLElement.lastChild` | node\_modules/typescript/lib/lib.dom.d.ts:21688 |
| <a id="nextsibling"></a> `nextSibling` | `readonly` | `null` \| `ChildNode` | The read-only **`nextSibling`** property of the Node interface returns the node immediately following the specified one in their parent's Node.childNodes, or returns `null` if the specified node is the last child in the parent element. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/nextSibling) | `GridHTMLElement.nextSibling` | node\_modules/typescript/lib/lib.dom.d.ts:21694 |
| <a id="nodename"></a> `nodeName` | `readonly` | `string` | The read-only **`nodeName`** property of Node returns the name of the current node as a string. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/nodeName) | `GridHTMLElement.nodeName` | node\_modules/typescript/lib/lib.dom.d.ts:21700 |
| <a id="nodetype"></a> `nodeType` | `readonly` | `number` | The read-only **`nodeType`** property of a Node interface is an integer that identifies what the node is. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/nodeType) | `GridHTMLElement.nodeType` | node\_modules/typescript/lib/lib.dom.d.ts:21706 |
| <a id="nodevalue"></a> `nodeValue` | `public` | `null` \| `string` | The **`nodeValue`** property of the Node interface returns or sets the value of the current node. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/nodeValue) | `GridHTMLElement.nodeValue` | node\_modules/typescript/lib/lib.dom.d.ts:21712 |
| <a id="parentelement"></a> `parentElement` | `readonly` | `null` \| `HTMLElement` | The read-only **`parentElement`** property of Node interface returns the DOM node's parent Element, or `null` if the node either has no parent, or its parent isn't a DOM Element. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/parentElement) | `GridHTMLElement.parentElement` | node\_modules/typescript/lib/lib.dom.d.ts:21724 |
| <a id="parentnode"></a> `parentNode` | `readonly` | `null` \| `ParentNode` | The read-only **`parentNode`** property of the Node interface returns the parent of the specified node in the DOM tree. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/parentNode) | `GridHTMLElement.parentNode` | node\_modules/typescript/lib/lib.dom.d.ts:21730 |
| <a id="previoussibling"></a> `previousSibling` | `readonly` | `null` \| `ChildNode` | The read-only **`previousSibling`** property of the Node interface returns the node immediately preceding the specified one in its parent's or `null` if the specified node is the first in that list. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/previousSibling) | `GridHTMLElement.previousSibling` | node\_modules/typescript/lib/lib.dom.d.ts:21736 |
| <a id="element_node"></a> `ELEMENT_NODE` | `readonly` | `1` | node is an element. | `GridHTMLElement.ELEMENT_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21834 |
| <a id="attribute_node"></a> `ATTRIBUTE_NODE` | `readonly` | `2` | - | `GridHTMLElement.ATTRIBUTE_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21835 |
| <a id="text_node"></a> `TEXT_NODE` | `readonly` | `3` | node is a Text node. | `GridHTMLElement.TEXT_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21837 |
| <a id="cdata_section_node"></a> `CDATA_SECTION_NODE` | `readonly` | `4` | node is a CDATASection node. | `GridHTMLElement.CDATA_SECTION_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21839 |
| <a id="entity_reference_node"></a> `ENTITY_REFERENCE_NODE` | `readonly` | `5` | - | `GridHTMLElement.ENTITY_REFERENCE_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21840 |
| <a id="entity_node"></a> `ENTITY_NODE` | `readonly` | `6` | - | `GridHTMLElement.ENTITY_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21841 |
| <a id="processing_instruction_node"></a> `PROCESSING_INSTRUCTION_NODE` | `readonly` | `7` | node is a ProcessingInstruction node. | `GridHTMLElement.PROCESSING_INSTRUCTION_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21843 |
| <a id="comment_node"></a> `COMMENT_NODE` | `readonly` | `8` | node is a Comment node. | `GridHTMLElement.COMMENT_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21845 |
| <a id="document_node"></a> `DOCUMENT_NODE` | `readonly` | `9` | node is a document. | `GridHTMLElement.DOCUMENT_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21847 |
| <a id="document_type_node"></a> `DOCUMENT_TYPE_NODE` | `readonly` | `10` | node is a doctype. | `GridHTMLElement.DOCUMENT_TYPE_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21849 |
| <a id="document_fragment_node"></a> `DOCUMENT_FRAGMENT_NODE` | `readonly` | `11` | node is a DocumentFragment node. | `GridHTMLElement.DOCUMENT_FRAGMENT_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21851 |
| <a id="notation_node"></a> `NOTATION_NODE` | `readonly` | `12` | - | `GridHTMLElement.NOTATION_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21852 |
| <a id="document_position_disconnected"></a> `DOCUMENT_POSITION_DISCONNECTED` | `readonly` | `1` | Set when node and other are not in the same tree. | `GridHTMLElement.DOCUMENT_POSITION_DISCONNECTED` | node\_modules/typescript/lib/lib.dom.d.ts:21854 |
| <a id="document_position_preceding"></a> `DOCUMENT_POSITION_PRECEDING` | `readonly` | `2` | Set when other is preceding node. | `GridHTMLElement.DOCUMENT_POSITION_PRECEDING` | node\_modules/typescript/lib/lib.dom.d.ts:21856 |
| <a id="document_position_following"></a> `DOCUMENT_POSITION_FOLLOWING` | `readonly` | `4` | Set when other is following node. | `GridHTMLElement.DOCUMENT_POSITION_FOLLOWING` | node\_modules/typescript/lib/lib.dom.d.ts:21858 |
| <a id="document_position_contains"></a> `DOCUMENT_POSITION_CONTAINS` | `readonly` | `8` | Set when other is an ancestor of node. | `GridHTMLElement.DOCUMENT_POSITION_CONTAINS` | node\_modules/typescript/lib/lib.dom.d.ts:21860 |
| <a id="document_position_contained_by"></a> `DOCUMENT_POSITION_CONTAINED_BY` | `readonly` | `16` | Set when other is a descendant of node. | `GridHTMLElement.DOCUMENT_POSITION_CONTAINED_BY` | node\_modules/typescript/lib/lib.dom.d.ts:21862 |
| <a id="document_position_implementation_specific"></a> `DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC` | `readonly` | `32` | - | `GridHTMLElement.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC` | node\_modules/typescript/lib/lib.dom.d.ts:21863 |
| <a id="nextelementsibling"></a> `nextElementSibling` | `readonly` | `null` \| `Element` | Returns the first following sibling that is an element, and null otherwise. [MDN Reference](https://developer.mozilla.org/docs/Web/API/CharacterData/nextElementSibling) | `GridHTMLElement.nextElementSibling` | node\_modules/typescript/lib/lib.dom.d.ts:22003 |
| <a id="previouselementsibling"></a> `previousElementSibling` | `readonly` | `null` \| `Element` | Returns the first preceding sibling that is an element, and null otherwise. [MDN Reference](https://developer.mozilla.org/docs/Web/API/CharacterData/previousElementSibling) | `GridHTMLElement.previousElementSibling` | node\_modules/typescript/lib/lib.dom.d.ts:22009 |
| <a id="childelementcount"></a> `childElementCount` | `readonly` | `number` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/childElementCount) | `GridHTMLElement.childElementCount` | node\_modules/typescript/lib/lib.dom.d.ts:22668 |
| <a id="children"></a> `children` | `readonly` | `HTMLCollection` | Returns the child elements. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/children) | `GridHTMLElement.children` | node\_modules/typescript/lib/lib.dom.d.ts:22674 |
| <a id="firstelementchild"></a> `firstElementChild` | `readonly` | `null` \| `Element` | Returns the first child that is an element, and null otherwise. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/firstElementChild) | `GridHTMLElement.firstElementChild` | node\_modules/typescript/lib/lib.dom.d.ts:22680 |
| <a id="lastelementchild"></a> `lastElementChild` | `readonly` | `null` \| `Element` | Returns the last child that is an element, and null otherwise. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/lastElementChild) | `GridHTMLElement.lastElementChild` | node\_modules/typescript/lib/lib.dom.d.ts:22686 |
| <a id="assignedslot"></a> `assignedSlot` | `readonly` | `null` \| `HTMLSlotElement` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/assignedSlot) | `GridHTMLElement.assignedSlot` | node\_modules/typescript/lib/lib.dom.d.ts:30826 |

## Functions

### gsCreateNgComponents()

```ts
function gsCreateNgComponents(
   host, 
   n, 
   add, 
   isGrid): undefined | HTMLElement;
```

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:349](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L349)

can be used when a new item needs to be created, which we do as a Angular component, or deleted (skip)

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `host` | `HTMLElement` \| [`GridCompHTMLElement`](#gridcomphtmlelement) |
| `n` | [`NgGridStackNode`](types.md#nggridstacknode) |
| `add` | `boolean` |
| `isGrid` | `boolean` |

#### Returns

`undefined` \| `HTMLElement`

***

### gsSaveAdditionalNgInfo()

```ts
function gsSaveAdditionalNgInfo(n, w): void;
```

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:444](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L444)

called for each item in the grid - check if additional information needs to be saved.
Note: since this is options minus gridstack protected members using Utils.removeInternalForSave(),
this typically doesn't need to do anything. However your custom Component @Input() are now supported
using BaseWidget.serialize()

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `n` | [`NgGridStackNode`](types.md#nggridstacknode) |
| `w` | [`NgGridStackWidget`](types.md#nggridstackwidget) |

#### Returns

`void`

***

### gsUpdateNgComponents()

```ts
function gsUpdateNgComponents(n): void;
```

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:463](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L463)

track when widgeta re updated (rather than created) to make sure we de-serialize them as well

#### Parameters

| Parameter | Type |
| ------ | ------ |
| `n` | [`NgGridStackNode`](types.md#nggridstacknode) |

#### Returns

`void`

## Type Aliases

### eventCB

```ts
type eventCB = object;
```

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:24](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L24)

Callback for general events (enable, disable, etc.)

#### Properties

##### event

```ts
event: Event;
```

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:24](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L24)

***

### elementCB

```ts
type elementCB = object;
```

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:27](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L27)

Callback for element-specific events (resize, drag, etc.)

#### Properties

##### event

```ts
event: Event;
```

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:27](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L27)

##### el

```ts
el: GridItemHTMLElement;
```

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:27](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L27)

***

### nodesCB

```ts
type nodesCB = object;
```

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:30](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L30)

Callback for events affecting multiple nodes (change, etc.)

#### Properties

##### event

```ts
event: Event;
```

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:30](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L30)

##### nodes

```ts
nodes: GridStackNode[];
```

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:30](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L30)

***

### droppedCB

```ts
type droppedCB = object;
```

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:33](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L33)

Callback for drop events with before/after node state

#### Properties

##### event

```ts
event: Event;
```

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:33](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L33)

##### previousNode

```ts
previousNode: GridStackNode | undefined;
```

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:33](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L33)

##### newNode

```ts
newNode: GridStackNode;
```

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:33](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L33)

***

### ComponentMap

```ts
type ComponentMap = object;
```

Defined in: [angular/projects/lib/src/lib/gridstack.component.ts:49](https://github.com/adumesny/gridstack.js/blob/master/angular/projects/lib/src/lib/gridstack.component.ts#L49)

Mapping of component keys to Angular component types.
Keys are the `component` field values stored in widget JSON
(by default the component's `@Component.selector` string).

#### Index Signature

```ts
[key: string]: Type<object>
```
