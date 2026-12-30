# types

## Interfaces

### GridStackHostApi

Defined in: [react/projects/lib/src/types.ts:14](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/types.ts#L14)

Host API stamped on `grid-stack` element as `_gridComp` for `addRemoveCB` dispatch

#### Methods

##### registerItem()

```ts
registerItem(id, el): void;
```

Defined in: [react/projects/lib/src/types.ts:19](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/types.ts#L19)

Track an item element this grid created. It keeps rendering the item's content wherever GS moves the element
(another grid, a sub-grid), so a drag between grids reparents the DOM instead of re-creating the content.

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `id` | `string` |
| `el` | [`GridItemHTMLElement`](#griditemhtmlelement) |

###### Returns

`void`

##### registerSyntheticItemId()

```ts
registerSyntheticItemId(id): void;
```

Defined in: [react/projects/lib/src/types.ts:20](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/types.ts#L20)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `id` | `string` |

###### Returns

`void`

##### unregisterSyntheticItemId()

```ts
unregisterSyntheticItemId(id): void;
```

Defined in: [react/projects/lib/src/types.ts:21](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/types.ts#L21)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `id` | `string` |

###### Returns

`void`

##### requestUpdate()

```ts
requestUpdate(): void;
```

Defined in: [react/projects/lib/src/types.ts:23](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/types.ts#L23)

Notify React to re-read node props after GS `update()` / `updateCB`

###### Returns

`void`

##### mergeWidgetPropsForSave()

```ts
mergeWidgetPropsForSave(id, w): void;
```

Defined in: [react/projects/lib/src/types.ts:30](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/types.ts#L30)

Merge `useWidgetSerializer` results into `w.props` during `grid.save()`

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `id` | `string` |
| `w` | [`GridStackWidget`](#gridstackwidget) |

###### Returns

`void`

##### deserializeWidget()

```ts
deserializeWidget(id, w): void;
```

Defined in: [react/projects/lib/src/types.ts:32](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/types.ts#L32)

Invoke the registered deserialize fn for an item after a GS `updateCB`.

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `id` | `string` |
| `w` | [`GridStackWidget`](#gridstackwidget) |

###### Returns

`void`

#### Properties

| Property | Type | Defined in |
| ------ | ------ | ------ |
| <a id="registerwidgetserializer"></a> `registerWidgetSerializer` | (`id`, `serialize`, `deserialize?`) => () => `void` | [react/projects/lib/src/types.ts:24](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/types.ts#L24) |

***

### GridStackWidget

Defined in: [react/projects/lib/src/types.ts:37](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/types.ts#L37)

#### Extends

- `Omit`\<[`CoreGridStackWidget`](../../../doc/API.md#gridstackwidget), `"subGridOpts"`\>

#### Properties

| Property | Type | Description | Overrides | Defined in |
| ------ | ------ | ------ | ------ | ------ |
| <a id="component"></a> `component?` | `string` | Key in the `components` map passed to `<GridStack components={...} />` | - | [react/projects/lib/src/types.ts:39](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/types.ts#L39) |
| <a id="props"></a> `props?` | [`GridStackWidgetProps`](#gridstackwidgetprops) | - | - | [react/projects/lib/src/types.ts:40](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/types.ts#L40) |
| <a id="class"></a> `class?` | `string` | Extra CSS classes on the widget root (mirrors Angular `class` on widget JSON). | - | [react/projects/lib/src/types.ts:42](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/types.ts#L42) |
| <a id="el"></a> `el?` | `HTMLElement` | Runtime DOM node when removing via `addRemoveCB` (not serialized). | - | [react/projects/lib/src/types.ts:44](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/types.ts#L44) |
| <a id="subgridopts"></a> `subGridOpts?` | [`GridStackOptions`](#gridstackoptions) | Nested grid options (recursive; uses React-extended widget children). | - | [react/projects/lib/src/types.ts:46](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/types.ts#L46) |
| <a id="lazyload"></a> `lazyLoad?` | `boolean` | Defer rendering the component until the item scrolls into view (mirrors Angular lazyLoad). | `Omit.lazyLoad` | [react/projects/lib/src/types.ts:48](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/types.ts#L48) |

***

### GridStackNode

Defined in: [react/projects/lib/src/types.ts:51](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/types.ts#L51)

#### Extends

- [`GridStackNode`](../../../doc/API.md#gridstacknode)

#### Properties

| Property | Type | Defined in |
| ------ | ------ | ------ |
| <a id="component-1"></a> `component?` | `string` | [react/projects/lib/src/types.ts:52](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/types.ts#L52) |

***

### GridStackOptions

Defined in: [react/projects/lib/src/types.ts:55](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/types.ts#L55)

#### Extends

- `Omit`\<[`CoreGridStackOptions`](../../../doc/API.md#gridstackoptions), `"children"` \| `"subGridOpts"`\>

#### Properties

| Property | Type | Description | Overrides | Defined in |
| ------ | ------ | ------ | ------ | ------ |
| <a id="children"></a> `children?` | [`GridStackWidget`](#gridstackwidget)[] | - | - | [react/projects/lib/src/types.ts:56](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/types.ts#L56) |
| <a id="subgridopts-1"></a> `subGridOpts?` | [`GridStackOptions`](#gridstackoptions) | - | - | [react/projects/lib/src/types.ts:57](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/types.ts#L57) |
| <a id="lazyload-1"></a> `lazyLoad?` | `boolean` | Defer rendering all item components until they scroll into view. Per-item `lazyLoad` overrides. | `Omit.lazyLoad` | [react/projects/lib/src/types.ts:59](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/types.ts#L59) |

***

### GridHTMLElement

Defined in: [react/projects/lib/src/types.ts:62](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/types.ts#L62)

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
CoreGridHTMLElement.classList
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
CoreGridHTMLElement.part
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
CoreGridHTMLElement.textContent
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
CoreGridHTMLElement.style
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
CoreGridHTMLElement.animate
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
CoreGridHTMLElement.getAnimations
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
CoreGridHTMLElement.after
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
CoreGridHTMLElement.before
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
CoreGridHTMLElement.remove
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
CoreGridHTMLElement.replaceWith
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
CoreGridHTMLElement.attachShadow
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
CoreGridHTMLElement.checkVisibility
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
CoreGridHTMLElement.closest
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
CoreGridHTMLElement.closest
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
CoreGridHTMLElement.closest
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
CoreGridHTMLElement.closest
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
CoreGridHTMLElement.computedStyleMap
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
CoreGridHTMLElement.getAttribute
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
CoreGridHTMLElement.getAttributeNS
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
CoreGridHTMLElement.getAttributeNames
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
CoreGridHTMLElement.getAttributeNode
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
CoreGridHTMLElement.getAttributeNodeNS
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
CoreGridHTMLElement.getBoundingClientRect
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
CoreGridHTMLElement.getClientRects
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
CoreGridHTMLElement.getElementsByClassName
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
CoreGridHTMLElement.getElementsByTagName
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
CoreGridHTMLElement.getElementsByTagName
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
CoreGridHTMLElement.getElementsByTagName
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
CoreGridHTMLElement.getElementsByTagName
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
CoreGridHTMLElement.getElementsByTagName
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
CoreGridHTMLElement.getElementsByTagNameNS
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
CoreGridHTMLElement.getElementsByTagNameNS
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
CoreGridHTMLElement.getElementsByTagNameNS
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
CoreGridHTMLElement.getElementsByTagNameNS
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
CoreGridHTMLElement.getHTML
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
CoreGridHTMLElement.hasAttribute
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
CoreGridHTMLElement.hasAttributeNS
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
CoreGridHTMLElement.hasAttributes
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
CoreGridHTMLElement.hasPointerCapture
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
CoreGridHTMLElement.insertAdjacentElement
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
CoreGridHTMLElement.insertAdjacentHTML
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
CoreGridHTMLElement.insertAdjacentText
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
CoreGridHTMLElement.matches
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
CoreGridHTMLElement.releasePointerCapture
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
CoreGridHTMLElement.removeAttribute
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
CoreGridHTMLElement.removeAttributeNS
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
CoreGridHTMLElement.removeAttributeNode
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
CoreGridHTMLElement.requestFullscreen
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
CoreGridHTMLElement.requestPointerLock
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
CoreGridHTMLElement.scroll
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
CoreGridHTMLElement.scroll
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
CoreGridHTMLElement.scrollBy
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
CoreGridHTMLElement.scrollBy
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
CoreGridHTMLElement.scrollIntoView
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
CoreGridHTMLElement.scrollTo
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
CoreGridHTMLElement.scrollTo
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
CoreGridHTMLElement.setAttribute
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
CoreGridHTMLElement.setAttributeNS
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
CoreGridHTMLElement.setAttributeNode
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
CoreGridHTMLElement.setAttributeNodeNS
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
CoreGridHTMLElement.setHTMLUnsafe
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
CoreGridHTMLElement.setPointerCapture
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
CoreGridHTMLElement.toggleAttribute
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
CoreGridHTMLElement.webkitMatchesSelector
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
CoreGridHTMLElement.dispatchEvent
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
CoreGridHTMLElement.attachInternals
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
CoreGridHTMLElement.click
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
CoreGridHTMLElement.hidePopover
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
CoreGridHTMLElement.showPopover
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
CoreGridHTMLElement.togglePopover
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
CoreGridHTMLElement.addEventListener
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
CoreGridHTMLElement.addEventListener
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
CoreGridHTMLElement.removeEventListener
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
CoreGridHTMLElement.removeEventListener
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
CoreGridHTMLElement.blur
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
CoreGridHTMLElement.focus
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
CoreGridHTMLElement.appendChild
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
CoreGridHTMLElement.cloneNode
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
CoreGridHTMLElement.compareDocumentPosition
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
CoreGridHTMLElement.contains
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
CoreGridHTMLElement.getRootNode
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
CoreGridHTMLElement.hasChildNodes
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
CoreGridHTMLElement.insertBefore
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
CoreGridHTMLElement.isDefaultNamespace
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
CoreGridHTMLElement.isEqualNode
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
CoreGridHTMLElement.isSameNode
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
CoreGridHTMLElement.lookupNamespaceURI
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
CoreGridHTMLElement.lookupPrefix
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
CoreGridHTMLElement.normalize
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
CoreGridHTMLElement.removeChild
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
CoreGridHTMLElement.replaceChild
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
CoreGridHTMLElement.append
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
CoreGridHTMLElement.prepend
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
CoreGridHTMLElement.querySelector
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
CoreGridHTMLElement.querySelector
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
CoreGridHTMLElement.querySelector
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
CoreGridHTMLElement.querySelector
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
CoreGridHTMLElement.querySelector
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
CoreGridHTMLElement.querySelectorAll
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
CoreGridHTMLElement.querySelectorAll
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
CoreGridHTMLElement.querySelectorAll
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
CoreGridHTMLElement.querySelectorAll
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
CoreGridHTMLElement.querySelectorAll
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
CoreGridHTMLElement.replaceChildren
```

#### Properties

| Property | Modifier | Type | Description | Inherited from | Defined in |
| ------ | ------ | ------ | ------ | ------ | ------ |
| <a id="_gridcomp"></a> `_gridComp?` | `public` | [`GridStackHostApi`](#gridstackhostapi) | - | - | [react/projects/lib/src/types.ts:63](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/types.ts#L63) |
| <a id="ariaactivedescendantelement"></a> `ariaActiveDescendantElement` | `public` | `null` \| `Element` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaActiveDescendantElement) | `CoreGridHTMLElement.ariaActiveDescendantElement` | node\_modules/typescript/lib/lib.dom.d.ts:2607 |
| <a id="ariaatomic"></a> `ariaAtomic` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaAtomic) | `CoreGridHTMLElement.ariaAtomic` | node\_modules/typescript/lib/lib.dom.d.ts:2609 |
| <a id="ariaautocomplete"></a> `ariaAutoComplete` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaAutoComplete) | `CoreGridHTMLElement.ariaAutoComplete` | node\_modules/typescript/lib/lib.dom.d.ts:2611 |
| <a id="ariabraillelabel"></a> `ariaBrailleLabel` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaBrailleLabel) | `CoreGridHTMLElement.ariaBrailleLabel` | node\_modules/typescript/lib/lib.dom.d.ts:2613 |
| <a id="ariabrailleroledescription"></a> `ariaBrailleRoleDescription` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaBrailleRoleDescription) | `CoreGridHTMLElement.ariaBrailleRoleDescription` | node\_modules/typescript/lib/lib.dom.d.ts:2615 |
| <a id="ariabusy"></a> `ariaBusy` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaBusy) | `CoreGridHTMLElement.ariaBusy` | node\_modules/typescript/lib/lib.dom.d.ts:2617 |
| <a id="ariachecked"></a> `ariaChecked` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaChecked) | `CoreGridHTMLElement.ariaChecked` | node\_modules/typescript/lib/lib.dom.d.ts:2619 |
| <a id="ariacolcount"></a> `ariaColCount` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaColCount) | `CoreGridHTMLElement.ariaColCount` | node\_modules/typescript/lib/lib.dom.d.ts:2621 |
| <a id="ariacolindex"></a> `ariaColIndex` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaColIndex) | `CoreGridHTMLElement.ariaColIndex` | node\_modules/typescript/lib/lib.dom.d.ts:2623 |
| <a id="ariacolindextext"></a> `ariaColIndexText` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaColIndexText) | `CoreGridHTMLElement.ariaColIndexText` | node\_modules/typescript/lib/lib.dom.d.ts:2625 |
| <a id="ariacolspan"></a> `ariaColSpan` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaColSpan) | `CoreGridHTMLElement.ariaColSpan` | node\_modules/typescript/lib/lib.dom.d.ts:2627 |
| <a id="ariacontrolselements"></a> `ariaControlsElements` | `public` | `null` \| readonly `Element`[] | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaControlsElements) | `CoreGridHTMLElement.ariaControlsElements` | node\_modules/typescript/lib/lib.dom.d.ts:2629 |
| <a id="ariacurrent"></a> `ariaCurrent` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaCurrent) | `CoreGridHTMLElement.ariaCurrent` | node\_modules/typescript/lib/lib.dom.d.ts:2631 |
| <a id="ariadescribedbyelements"></a> `ariaDescribedByElements` | `public` | `null` \| readonly `Element`[] | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaDescribedByElements) | `CoreGridHTMLElement.ariaDescribedByElements` | node\_modules/typescript/lib/lib.dom.d.ts:2633 |
| <a id="ariadescription"></a> `ariaDescription` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaDescription) | `CoreGridHTMLElement.ariaDescription` | node\_modules/typescript/lib/lib.dom.d.ts:2635 |
| <a id="ariadetailselements"></a> `ariaDetailsElements` | `public` | `null` \| readonly `Element`[] | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaDetailsElements) | `CoreGridHTMLElement.ariaDetailsElements` | node\_modules/typescript/lib/lib.dom.d.ts:2637 |
| <a id="ariadisabled"></a> `ariaDisabled` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaDisabled) | `CoreGridHTMLElement.ariaDisabled` | node\_modules/typescript/lib/lib.dom.d.ts:2639 |
| <a id="ariaerrormessageelements"></a> `ariaErrorMessageElements` | `public` | `null` \| readonly `Element`[] | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaErrorMessageElements) | `CoreGridHTMLElement.ariaErrorMessageElements` | node\_modules/typescript/lib/lib.dom.d.ts:2641 |
| <a id="ariaexpanded"></a> `ariaExpanded` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaExpanded) | `CoreGridHTMLElement.ariaExpanded` | node\_modules/typescript/lib/lib.dom.d.ts:2643 |
| <a id="ariaflowtoelements"></a> `ariaFlowToElements` | `public` | `null` \| readonly `Element`[] | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaFlowToElements) | `CoreGridHTMLElement.ariaFlowToElements` | node\_modules/typescript/lib/lib.dom.d.ts:2645 |
| <a id="ariahaspopup"></a> `ariaHasPopup` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaHasPopup) | `CoreGridHTMLElement.ariaHasPopup` | node\_modules/typescript/lib/lib.dom.d.ts:2647 |
| <a id="ariahidden"></a> `ariaHidden` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaHidden) | `CoreGridHTMLElement.ariaHidden` | node\_modules/typescript/lib/lib.dom.d.ts:2649 |
| <a id="ariainvalid"></a> `ariaInvalid` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaInvalid) | `CoreGridHTMLElement.ariaInvalid` | node\_modules/typescript/lib/lib.dom.d.ts:2651 |
| <a id="ariakeyshortcuts"></a> `ariaKeyShortcuts` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaKeyShortcuts) | `CoreGridHTMLElement.ariaKeyShortcuts` | node\_modules/typescript/lib/lib.dom.d.ts:2653 |
| <a id="arialabel"></a> `ariaLabel` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaLabel) | `CoreGridHTMLElement.ariaLabel` | node\_modules/typescript/lib/lib.dom.d.ts:2655 |
| <a id="arialabelledbyelements"></a> `ariaLabelledByElements` | `public` | `null` \| readonly `Element`[] | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaLabelledByElements) | `CoreGridHTMLElement.ariaLabelledByElements` | node\_modules/typescript/lib/lib.dom.d.ts:2657 |
| <a id="arialevel"></a> `ariaLevel` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaLevel) | `CoreGridHTMLElement.ariaLevel` | node\_modules/typescript/lib/lib.dom.d.ts:2659 |
| <a id="arialive"></a> `ariaLive` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaLive) | `CoreGridHTMLElement.ariaLive` | node\_modules/typescript/lib/lib.dom.d.ts:2661 |
| <a id="ariamodal"></a> `ariaModal` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaModal) | `CoreGridHTMLElement.ariaModal` | node\_modules/typescript/lib/lib.dom.d.ts:2663 |
| <a id="ariamultiline"></a> `ariaMultiLine` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaMultiLine) | `CoreGridHTMLElement.ariaMultiLine` | node\_modules/typescript/lib/lib.dom.d.ts:2665 |
| <a id="ariamultiselectable"></a> `ariaMultiSelectable` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaMultiSelectable) | `CoreGridHTMLElement.ariaMultiSelectable` | node\_modules/typescript/lib/lib.dom.d.ts:2667 |
| <a id="ariaorientation"></a> `ariaOrientation` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaOrientation) | `CoreGridHTMLElement.ariaOrientation` | node\_modules/typescript/lib/lib.dom.d.ts:2669 |
| <a id="ariaownselements"></a> `ariaOwnsElements` | `public` | `null` \| readonly `Element`[] | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaOwnsElements) | `CoreGridHTMLElement.ariaOwnsElements` | node\_modules/typescript/lib/lib.dom.d.ts:2671 |
| <a id="ariaplaceholder"></a> `ariaPlaceholder` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaPlaceholder) | `CoreGridHTMLElement.ariaPlaceholder` | node\_modules/typescript/lib/lib.dom.d.ts:2673 |
| <a id="ariaposinset"></a> `ariaPosInSet` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaPosInSet) | `CoreGridHTMLElement.ariaPosInSet` | node\_modules/typescript/lib/lib.dom.d.ts:2675 |
| <a id="ariapressed"></a> `ariaPressed` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaPressed) | `CoreGridHTMLElement.ariaPressed` | node\_modules/typescript/lib/lib.dom.d.ts:2677 |
| <a id="ariareadonly"></a> `ariaReadOnly` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaReadOnly) | `CoreGridHTMLElement.ariaReadOnly` | node\_modules/typescript/lib/lib.dom.d.ts:2679 |
| <a id="ariarelevant"></a> `ariaRelevant` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRelevant) | `CoreGridHTMLElement.ariaRelevant` | node\_modules/typescript/lib/lib.dom.d.ts:2681 |
| <a id="ariarequired"></a> `ariaRequired` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRequired) | `CoreGridHTMLElement.ariaRequired` | node\_modules/typescript/lib/lib.dom.d.ts:2683 |
| <a id="ariaroledescription"></a> `ariaRoleDescription` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRoleDescription) | `CoreGridHTMLElement.ariaRoleDescription` | node\_modules/typescript/lib/lib.dom.d.ts:2685 |
| <a id="ariarowcount"></a> `ariaRowCount` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRowCount) | `CoreGridHTMLElement.ariaRowCount` | node\_modules/typescript/lib/lib.dom.d.ts:2687 |
| <a id="ariarowindex"></a> `ariaRowIndex` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRowIndex) | `CoreGridHTMLElement.ariaRowIndex` | node\_modules/typescript/lib/lib.dom.d.ts:2689 |
| <a id="ariarowindextext"></a> `ariaRowIndexText` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRowIndexText) | `CoreGridHTMLElement.ariaRowIndexText` | node\_modules/typescript/lib/lib.dom.d.ts:2691 |
| <a id="ariarowspan"></a> `ariaRowSpan` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRowSpan) | `CoreGridHTMLElement.ariaRowSpan` | node\_modules/typescript/lib/lib.dom.d.ts:2693 |
| <a id="ariaselected"></a> `ariaSelected` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaSelected) | `CoreGridHTMLElement.ariaSelected` | node\_modules/typescript/lib/lib.dom.d.ts:2695 |
| <a id="ariasetsize"></a> `ariaSetSize` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaSetSize) | `CoreGridHTMLElement.ariaSetSize` | node\_modules/typescript/lib/lib.dom.d.ts:2697 |
| <a id="ariasort"></a> `ariaSort` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaSort) | `CoreGridHTMLElement.ariaSort` | node\_modules/typescript/lib/lib.dom.d.ts:2699 |
| <a id="ariavaluemax"></a> `ariaValueMax` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaValueMax) | `CoreGridHTMLElement.ariaValueMax` | node\_modules/typescript/lib/lib.dom.d.ts:2701 |
| <a id="ariavaluemin"></a> `ariaValueMin` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaValueMin) | `CoreGridHTMLElement.ariaValueMin` | node\_modules/typescript/lib/lib.dom.d.ts:2703 |
| <a id="ariavaluenow"></a> `ariaValueNow` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaValueNow) | `CoreGridHTMLElement.ariaValueNow` | node\_modules/typescript/lib/lib.dom.d.ts:2705 |
| <a id="ariavaluetext"></a> `ariaValueText` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaValueText) | `CoreGridHTMLElement.ariaValueText` | node\_modules/typescript/lib/lib.dom.d.ts:2707 |
| <a id="role"></a> `role` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/role) | `CoreGridHTMLElement.role` | node\_modules/typescript/lib/lib.dom.d.ts:2709 |
| <a id="attributes"></a> `attributes` | `readonly` | `NamedNodeMap` | The **`Element.attributes`** property returns a live collection of all attribute nodes registered to the specified node. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/attributes) | `CoreGridHTMLElement.attributes` | node\_modules/typescript/lib/lib.dom.d.ts:10707 |
| <a id="classname"></a> `className` | `public` | `string` | The **`className`** property of the of the specified element. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/className) | `CoreGridHTMLElement.className` | node\_modules/typescript/lib/lib.dom.d.ts:10720 |
| <a id="clientheight"></a> `clientHeight` | `readonly` | `number` | The **`clientHeight`** read-only property of the Element interface is zero for elements with no CSS or inline layout boxes; otherwise, it's the inner height of an element in pixels. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/clientHeight) | `CoreGridHTMLElement.clientHeight` | node\_modules/typescript/lib/lib.dom.d.ts:10726 |
| <a id="clientleft"></a> `clientLeft` | `readonly` | `number` | The **`clientLeft`** read-only property of the Element interface returns the width of the left border of an element in pixels. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/clientLeft) | `CoreGridHTMLElement.clientLeft` | node\_modules/typescript/lib/lib.dom.d.ts:10732 |
| <a id="clienttop"></a> `clientTop` | `readonly` | `number` | The **`clientTop`** read-only property of the Element interface returns the width of the top border of an element in pixels. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/clientTop) | `CoreGridHTMLElement.clientTop` | node\_modules/typescript/lib/lib.dom.d.ts:10738 |
| <a id="clientwidth"></a> `clientWidth` | `readonly` | `number` | The **`clientWidth`** read-only property of the Element interface is zero for inline elements and elements with no CSS; otherwise, it's the inner width of an element in pixels. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/clientWidth) | `CoreGridHTMLElement.clientWidth` | node\_modules/typescript/lib/lib.dom.d.ts:10744 |
| <a id="currentcsszoom"></a> `currentCSSZoom` | `readonly` | `number` | The **`currentCSSZoom`** read-only property of the Element interface provides the 'effective' CSS `zoom` of an element, taking into account the zoom applied to the element and all its parent elements. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/currentCSSZoom) | `CoreGridHTMLElement.currentCSSZoom` | node\_modules/typescript/lib/lib.dom.d.ts:10750 |
| <a id="id"></a> `id` | `public` | `string` | The **`id`** property of the Element interface represents the element's identifier, reflecting the **`id`** global attribute. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/id) | `CoreGridHTMLElement.id` | node\_modules/typescript/lib/lib.dom.d.ts:10756 |
| <a id="innerhtml"></a> `innerHTML` | `public` | `string` | The **`innerHTML`** property of the Element interface gets or sets the HTML or XML markup contained within the element. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/innerHTML) | `CoreGridHTMLElement.innerHTML` | node\_modules/typescript/lib/lib.dom.d.ts:10762 |
| <a id="localname"></a> `localName` | `readonly` | `string` | The **`Element.localName`** read-only property returns the local part of the qualified name of an element. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/localName) | `CoreGridHTMLElement.localName` | node\_modules/typescript/lib/lib.dom.d.ts:10768 |
| <a id="namespaceuri"></a> `namespaceURI` | `readonly` | `null` \| `string` | The **`Element.namespaceURI`** read-only property returns the namespace URI of the element, or `null` if the element is not in a namespace. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/namespaceURI) | `CoreGridHTMLElement.namespaceURI` | node\_modules/typescript/lib/lib.dom.d.ts:10774 |
| <a id="onfullscreenchange"></a> `onfullscreenchange` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/fullscreenchange_event) | `CoreGridHTMLElement.onfullscreenchange` | node\_modules/typescript/lib/lib.dom.d.ts:10776 |
| <a id="onfullscreenerror"></a> `onfullscreenerror` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/fullscreenerror_event) | `CoreGridHTMLElement.onfullscreenerror` | node\_modules/typescript/lib/lib.dom.d.ts:10778 |
| <a id="outerhtml"></a> `outerHTML` | `public` | `string` | The **`outerHTML`** attribute of the Element DOM interface gets the serialized HTML fragment describing the element including its descendants. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/outerHTML) | `CoreGridHTMLElement.outerHTML` | node\_modules/typescript/lib/lib.dom.d.ts:10784 |
| <a id="ownerdocument"></a> `ownerDocument` | `readonly` | `Document` | The read-only **`ownerDocument`** property of the Node interface returns the top-level document object of the node. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/ownerDocument) | `CoreGridHTMLElement.ownerDocument` | node\_modules/typescript/lib/lib.dom.d.ts:10785 |
| <a id="prefix"></a> `prefix` | `readonly` | `null` \| `string` | The **`Element.prefix`** read-only property returns the namespace prefix of the specified element, or `null` if no prefix is specified. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/prefix) | `CoreGridHTMLElement.prefix` | node\_modules/typescript/lib/lib.dom.d.ts:10798 |
| <a id="scrollheight"></a> `scrollHeight` | `readonly` | `number` | The **`scrollHeight`** read-only property of the Element interface is a measurement of the height of an element's content, including content not visible on the screen due to overflow. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollHeight) | `CoreGridHTMLElement.scrollHeight` | node\_modules/typescript/lib/lib.dom.d.ts:10804 |
| <a id="scrollleft"></a> `scrollLeft` | `public` | `number` | The **`scrollLeft`** property of the Element interface gets or sets the number of pixels by which an element's content is scrolled from its left edge. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollLeft) | `CoreGridHTMLElement.scrollLeft` | node\_modules/typescript/lib/lib.dom.d.ts:10810 |
| <a id="scrolltop"></a> `scrollTop` | `public` | `number` | The **`scrollTop`** property of the Element interface gets or sets the number of pixels by which an element's content is scrolled from its top edge. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollTop) | `CoreGridHTMLElement.scrollTop` | node\_modules/typescript/lib/lib.dom.d.ts:10816 |
| <a id="scrollwidth"></a> `scrollWidth` | `readonly` | `number` | The **`scrollWidth`** read-only property of the Element interface is a measurement of the width of an element's content, including content not visible on the screen due to overflow. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollWidth) | `CoreGridHTMLElement.scrollWidth` | node\_modules/typescript/lib/lib.dom.d.ts:10822 |
| <a id="shadowroot"></a> `shadowRoot` | `readonly` | `null` \| `ShadowRoot` | The `Element.shadowRoot` read-only property represents the shadow root hosted by the element. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/shadowRoot) | `CoreGridHTMLElement.shadowRoot` | node\_modules/typescript/lib/lib.dom.d.ts:10828 |
| <a id="slot"></a> `slot` | `public` | `string` | The **`slot`** property of the Element interface returns the name of the shadow DOM slot the element is inserted in. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/slot) | `CoreGridHTMLElement.slot` | node\_modules/typescript/lib/lib.dom.d.ts:10834 |
| <a id="tagname"></a> `tagName` | `readonly` | `string` | The **`tagName`** read-only property of the Element interface returns the tag name of the element on which it's called. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/tagName) | `CoreGridHTMLElement.tagName` | node\_modules/typescript/lib/lib.dom.d.ts:10840 |
| <a id="attributestylemap"></a> `attributeStyleMap` | `readonly` | `StylePropertyMap` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/attributeStyleMap) | `CoreGridHTMLElement.attributeStyleMap` | node\_modules/typescript/lib/lib.dom.d.ts:11117 |
| <a id="contenteditable"></a> `contentEditable` | `public` | `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/contentEditable) | `CoreGridHTMLElement.contentEditable` | node\_modules/typescript/lib/lib.dom.d.ts:11125 |
| <a id="enterkeyhint"></a> `enterKeyHint` | `public` | `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/enterKeyHint) | `CoreGridHTMLElement.enterKeyHint` | node\_modules/typescript/lib/lib.dom.d.ts:11127 |
| <a id="inputmode"></a> `inputMode` | `public` | `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/inputMode) | `CoreGridHTMLElement.inputMode` | node\_modules/typescript/lib/lib.dom.d.ts:11129 |
| <a id="iscontenteditable"></a> `isContentEditable` | `readonly` | `boolean` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/isContentEditable) | `CoreGridHTMLElement.isContentEditable` | node\_modules/typescript/lib/lib.dom.d.ts:11131 |
| <a id="onabort"></a> `onabort` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/abort_event) | `CoreGridHTMLElement.onabort` | node\_modules/typescript/lib/lib.dom.d.ts:12743 |
| <a id="onanimationcancel"></a> `onanimationcancel` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationcancel_event) | `CoreGridHTMLElement.onanimationcancel` | node\_modules/typescript/lib/lib.dom.d.ts:12745 |
| <a id="onanimationend"></a> `onanimationend` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationend_event) | `CoreGridHTMLElement.onanimationend` | node\_modules/typescript/lib/lib.dom.d.ts:12747 |
| <a id="onanimationiteration"></a> `onanimationiteration` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationiteration_event) | `CoreGridHTMLElement.onanimationiteration` | node\_modules/typescript/lib/lib.dom.d.ts:12749 |
| <a id="onanimationstart"></a> `onanimationstart` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationstart_event) | `CoreGridHTMLElement.onanimationstart` | node\_modules/typescript/lib/lib.dom.d.ts:12751 |
| <a id="onauxclick"></a> `onauxclick` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/auxclick_event) | `CoreGridHTMLElement.onauxclick` | node\_modules/typescript/lib/lib.dom.d.ts:12753 |
| <a id="onbeforeinput"></a> `onbeforeinput` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/beforeinput_event) | `CoreGridHTMLElement.onbeforeinput` | node\_modules/typescript/lib/lib.dom.d.ts:12755 |
| <a id="onbeforematch"></a> `onbeforematch` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/beforematch_event) | `CoreGridHTMLElement.onbeforematch` | node\_modules/typescript/lib/lib.dom.d.ts:12757 |
| <a id="onbeforetoggle"></a> `onbeforetoggle` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/beforetoggle_event) | `CoreGridHTMLElement.onbeforetoggle` | node\_modules/typescript/lib/lib.dom.d.ts:12759 |
| <a id="onblur"></a> `onblur` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/blur_event) | `CoreGridHTMLElement.onblur` | node\_modules/typescript/lib/lib.dom.d.ts:12761 |
| <a id="oncancel"></a> `oncancel` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLDialogElement/cancel_event) | `CoreGridHTMLElement.oncancel` | node\_modules/typescript/lib/lib.dom.d.ts:12763 |
| <a id="oncanplay"></a> `oncanplay` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/canplay_event) | `CoreGridHTMLElement.oncanplay` | node\_modules/typescript/lib/lib.dom.d.ts:12765 |
| <a id="oncanplaythrough"></a> `oncanplaythrough` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/canplaythrough_event) | `CoreGridHTMLElement.oncanplaythrough` | node\_modules/typescript/lib/lib.dom.d.ts:12767 |
| <a id="onchange"></a> `onchange` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/change_event) | `CoreGridHTMLElement.onchange` | node\_modules/typescript/lib/lib.dom.d.ts:12769 |
| <a id="onclick"></a> `onclick` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/click_event) | `CoreGridHTMLElement.onclick` | node\_modules/typescript/lib/lib.dom.d.ts:12771 |
| <a id="onclose"></a> `onclose` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLDialogElement/close_event) | `CoreGridHTMLElement.onclose` | node\_modules/typescript/lib/lib.dom.d.ts:12773 |
| <a id="oncontextlost"></a> `oncontextlost` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLCanvasElement/contextlost_event) | `CoreGridHTMLElement.oncontextlost` | node\_modules/typescript/lib/lib.dom.d.ts:12775 |
| <a id="oncontextmenu"></a> `oncontextmenu` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/contextmenu_event) | `CoreGridHTMLElement.oncontextmenu` | node\_modules/typescript/lib/lib.dom.d.ts:12777 |
| <a id="oncontextrestored"></a> `oncontextrestored` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLCanvasElement/contextrestored_event) | `CoreGridHTMLElement.oncontextrestored` | node\_modules/typescript/lib/lib.dom.d.ts:12779 |
| <a id="oncopy"></a> `oncopy` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/copy_event) | `CoreGridHTMLElement.oncopy` | node\_modules/typescript/lib/lib.dom.d.ts:12781 |
| <a id="oncuechange"></a> `oncuechange` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLTrackElement/cuechange_event) | `CoreGridHTMLElement.oncuechange` | node\_modules/typescript/lib/lib.dom.d.ts:12783 |
| <a id="oncut"></a> `oncut` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/cut_event) | `CoreGridHTMLElement.oncut` | node\_modules/typescript/lib/lib.dom.d.ts:12785 |
| <a id="ondblclick"></a> `ondblclick` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/dblclick_event) | `CoreGridHTMLElement.ondblclick` | node\_modules/typescript/lib/lib.dom.d.ts:12787 |
| <a id="ondrag"></a> `ondrag` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/drag_event) | `CoreGridHTMLElement.ondrag` | node\_modules/typescript/lib/lib.dom.d.ts:12789 |
| <a id="ondragend"></a> `ondragend` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dragend_event) | `CoreGridHTMLElement.ondragend` | node\_modules/typescript/lib/lib.dom.d.ts:12791 |
| <a id="ondragenter"></a> `ondragenter` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dragenter_event) | `CoreGridHTMLElement.ondragenter` | node\_modules/typescript/lib/lib.dom.d.ts:12793 |
| <a id="ondragleave"></a> `ondragleave` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dragleave_event) | `CoreGridHTMLElement.ondragleave` | node\_modules/typescript/lib/lib.dom.d.ts:12795 |
| <a id="ondragover"></a> `ondragover` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dragover_event) | `CoreGridHTMLElement.ondragover` | node\_modules/typescript/lib/lib.dom.d.ts:12797 |
| <a id="ondragstart"></a> `ondragstart` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dragstart_event) | `CoreGridHTMLElement.ondragstart` | node\_modules/typescript/lib/lib.dom.d.ts:12799 |
| <a id="ondrop"></a> `ondrop` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/drop_event) | `CoreGridHTMLElement.ondrop` | node\_modules/typescript/lib/lib.dom.d.ts:12801 |
| <a id="ondurationchange"></a> `ondurationchange` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/durationchange_event) | `CoreGridHTMLElement.ondurationchange` | node\_modules/typescript/lib/lib.dom.d.ts:12803 |
| <a id="onemptied"></a> `onemptied` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/emptied_event) | `CoreGridHTMLElement.onemptied` | node\_modules/typescript/lib/lib.dom.d.ts:12805 |
| <a id="onended"></a> `onended` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/ended_event) | `CoreGridHTMLElement.onended` | node\_modules/typescript/lib/lib.dom.d.ts:12807 |
| <a id="onerror"></a> `onerror` | `public` | `OnErrorEventHandler` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/error_event) | `CoreGridHTMLElement.onerror` | node\_modules/typescript/lib/lib.dom.d.ts:12809 |
| <a id="onfocus"></a> `onfocus` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/focus_event) | `CoreGridHTMLElement.onfocus` | node\_modules/typescript/lib/lib.dom.d.ts:12811 |
| <a id="onformdata"></a> `onformdata` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLFormElement/formdata_event) | `CoreGridHTMLElement.onformdata` | node\_modules/typescript/lib/lib.dom.d.ts:12813 |
| <a id="ongotpointercapture"></a> `ongotpointercapture` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/gotpointercapture_event) | `CoreGridHTMLElement.ongotpointercapture` | node\_modules/typescript/lib/lib.dom.d.ts:12815 |
| <a id="oninput"></a> `oninput` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/input_event) | `CoreGridHTMLElement.oninput` | node\_modules/typescript/lib/lib.dom.d.ts:12817 |
| <a id="oninvalid"></a> `oninvalid` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLInputElement/invalid_event) | `CoreGridHTMLElement.oninvalid` | node\_modules/typescript/lib/lib.dom.d.ts:12819 |
| <a id="onkeydown"></a> `onkeydown` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/keydown_event) | `CoreGridHTMLElement.onkeydown` | node\_modules/typescript/lib/lib.dom.d.ts:12821 |
| <a id="onkeypress"></a> ~~`onkeypress`~~ | `public` | `null` \| (`this`, `ev`) => `any` | **Deprecated** [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/keypress_event) | `CoreGridHTMLElement.onkeypress` | node\_modules/typescript/lib/lib.dom.d.ts:12827 |
| <a id="onkeyup"></a> `onkeyup` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/keyup_event) | `CoreGridHTMLElement.onkeyup` | node\_modules/typescript/lib/lib.dom.d.ts:12829 |
| <a id="onload"></a> `onload` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/load_event) | `CoreGridHTMLElement.onload` | node\_modules/typescript/lib/lib.dom.d.ts:12831 |
| <a id="onloadeddata"></a> `onloadeddata` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/loadeddata_event) | `CoreGridHTMLElement.onloadeddata` | node\_modules/typescript/lib/lib.dom.d.ts:12833 |
| <a id="onloadedmetadata"></a> `onloadedmetadata` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/loadedmetadata_event) | `CoreGridHTMLElement.onloadedmetadata` | node\_modules/typescript/lib/lib.dom.d.ts:12835 |
| <a id="onloadstart"></a> `onloadstart` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/loadstart_event) | `CoreGridHTMLElement.onloadstart` | node\_modules/typescript/lib/lib.dom.d.ts:12837 |
| <a id="onlostpointercapture"></a> `onlostpointercapture` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/lostpointercapture_event) | `CoreGridHTMLElement.onlostpointercapture` | node\_modules/typescript/lib/lib.dom.d.ts:12839 |
| <a id="onmousedown"></a> `onmousedown` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mousedown_event) | `CoreGridHTMLElement.onmousedown` | node\_modules/typescript/lib/lib.dom.d.ts:12841 |
| <a id="onmouseenter"></a> `onmouseenter` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mouseenter_event) | `CoreGridHTMLElement.onmouseenter` | node\_modules/typescript/lib/lib.dom.d.ts:12843 |
| <a id="onmouseleave"></a> `onmouseleave` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mouseleave_event) | `CoreGridHTMLElement.onmouseleave` | node\_modules/typescript/lib/lib.dom.d.ts:12845 |
| <a id="onmousemove"></a> `onmousemove` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mousemove_event) | `CoreGridHTMLElement.onmousemove` | node\_modules/typescript/lib/lib.dom.d.ts:12847 |
| <a id="onmouseout"></a> `onmouseout` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mouseout_event) | `CoreGridHTMLElement.onmouseout` | node\_modules/typescript/lib/lib.dom.d.ts:12849 |
| <a id="onmouseover"></a> `onmouseover` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mouseover_event) | `CoreGridHTMLElement.onmouseover` | node\_modules/typescript/lib/lib.dom.d.ts:12851 |
| <a id="onmouseup"></a> `onmouseup` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mouseup_event) | `CoreGridHTMLElement.onmouseup` | node\_modules/typescript/lib/lib.dom.d.ts:12853 |
| <a id="onpaste"></a> `onpaste` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/paste_event) | `CoreGridHTMLElement.onpaste` | node\_modules/typescript/lib/lib.dom.d.ts:12855 |
| <a id="onpause"></a> `onpause` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/pause_event) | `CoreGridHTMLElement.onpause` | node\_modules/typescript/lib/lib.dom.d.ts:12857 |
| <a id="onplay"></a> `onplay` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/play_event) | `CoreGridHTMLElement.onplay` | node\_modules/typescript/lib/lib.dom.d.ts:12859 |
| <a id="onplaying"></a> `onplaying` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/playing_event) | `CoreGridHTMLElement.onplaying` | node\_modules/typescript/lib/lib.dom.d.ts:12861 |
| <a id="onpointercancel"></a> `onpointercancel` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointercancel_event) | `CoreGridHTMLElement.onpointercancel` | node\_modules/typescript/lib/lib.dom.d.ts:12863 |
| <a id="onpointerdown"></a> `onpointerdown` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerdown_event) | `CoreGridHTMLElement.onpointerdown` | node\_modules/typescript/lib/lib.dom.d.ts:12865 |
| <a id="onpointerenter"></a> `onpointerenter` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerenter_event) | `CoreGridHTMLElement.onpointerenter` | node\_modules/typescript/lib/lib.dom.d.ts:12867 |
| <a id="onpointerleave"></a> `onpointerleave` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerleave_event) | `CoreGridHTMLElement.onpointerleave` | node\_modules/typescript/lib/lib.dom.d.ts:12869 |
| <a id="onpointermove"></a> `onpointermove` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointermove_event) | `CoreGridHTMLElement.onpointermove` | node\_modules/typescript/lib/lib.dom.d.ts:12871 |
| <a id="onpointerout"></a> `onpointerout` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerout_event) | `CoreGridHTMLElement.onpointerout` | node\_modules/typescript/lib/lib.dom.d.ts:12873 |
| <a id="onpointerover"></a> `onpointerover` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerover_event) | `CoreGridHTMLElement.onpointerover` | node\_modules/typescript/lib/lib.dom.d.ts:12875 |
| <a id="onpointerrawupdate"></a> `onpointerrawupdate` | `public` | `null` \| (`this`, `ev`) => `any` | Available only in secure contexts. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerrawupdate_event) | `CoreGridHTMLElement.onpointerrawupdate` | node\_modules/typescript/lib/lib.dom.d.ts:12881 |
| <a id="onpointerup"></a> `onpointerup` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerup_event) | `CoreGridHTMLElement.onpointerup` | node\_modules/typescript/lib/lib.dom.d.ts:12883 |
| <a id="onprogress"></a> `onprogress` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/progress_event) | `CoreGridHTMLElement.onprogress` | node\_modules/typescript/lib/lib.dom.d.ts:12885 |
| <a id="onratechange"></a> `onratechange` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/ratechange_event) | `CoreGridHTMLElement.onratechange` | node\_modules/typescript/lib/lib.dom.d.ts:12887 |
| <a id="onreset"></a> `onreset` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLFormElement/reset_event) | `CoreGridHTMLElement.onreset` | node\_modules/typescript/lib/lib.dom.d.ts:12889 |
| <a id="onresize"></a> `onresize` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLVideoElement/resize_event) | `CoreGridHTMLElement.onresize` | node\_modules/typescript/lib/lib.dom.d.ts:12891 |
| <a id="onscroll"></a> `onscroll` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/scroll_event) | `CoreGridHTMLElement.onscroll` | node\_modules/typescript/lib/lib.dom.d.ts:12893 |
| <a id="onscrollend"></a> `onscrollend` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/scrollend_event) | `CoreGridHTMLElement.onscrollend` | node\_modules/typescript/lib/lib.dom.d.ts:12895 |
| <a id="onsecuritypolicyviolation"></a> `onsecuritypolicyviolation` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/securitypolicyviolation_event) | `CoreGridHTMLElement.onsecuritypolicyviolation` | node\_modules/typescript/lib/lib.dom.d.ts:12897 |
| <a id="onseeked"></a> `onseeked` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/seeked_event) | `CoreGridHTMLElement.onseeked` | node\_modules/typescript/lib/lib.dom.d.ts:12899 |
| <a id="onseeking"></a> `onseeking` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/seeking_event) | `CoreGridHTMLElement.onseeking` | node\_modules/typescript/lib/lib.dom.d.ts:12901 |
| <a id="onselect"></a> `onselect` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLInputElement/select_event) | `CoreGridHTMLElement.onselect` | node\_modules/typescript/lib/lib.dom.d.ts:12903 |
| <a id="onselectionchange"></a> `onselectionchange` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/selectionchange_event) | `CoreGridHTMLElement.onselectionchange` | node\_modules/typescript/lib/lib.dom.d.ts:12905 |
| <a id="onselectstart"></a> `onselectstart` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/selectstart_event) | `CoreGridHTMLElement.onselectstart` | node\_modules/typescript/lib/lib.dom.d.ts:12907 |
| <a id="onslotchange"></a> `onslotchange` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLSlotElement/slotchange_event) | `CoreGridHTMLElement.onslotchange` | node\_modules/typescript/lib/lib.dom.d.ts:12909 |
| <a id="onstalled"></a> `onstalled` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/stalled_event) | `CoreGridHTMLElement.onstalled` | node\_modules/typescript/lib/lib.dom.d.ts:12911 |
| <a id="onsubmit"></a> `onsubmit` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLFormElement/submit_event) | `CoreGridHTMLElement.onsubmit` | node\_modules/typescript/lib/lib.dom.d.ts:12913 |
| <a id="onsuspend"></a> `onsuspend` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/suspend_event) | `CoreGridHTMLElement.onsuspend` | node\_modules/typescript/lib/lib.dom.d.ts:12915 |
| <a id="ontimeupdate"></a> `ontimeupdate` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/timeupdate_event) | `CoreGridHTMLElement.ontimeupdate` | node\_modules/typescript/lib/lib.dom.d.ts:12917 |
| <a id="ontoggle"></a> `ontoggle` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/toggle_event) | `CoreGridHTMLElement.ontoggle` | node\_modules/typescript/lib/lib.dom.d.ts:12919 |
| <a id="ontouchcancel"></a> `ontouchcancel?` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/touchcancel_event) | `CoreGridHTMLElement.ontouchcancel` | node\_modules/typescript/lib/lib.dom.d.ts:12921 |
| <a id="ontouchend"></a> `ontouchend?` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/touchend_event) | `CoreGridHTMLElement.ontouchend` | node\_modules/typescript/lib/lib.dom.d.ts:12923 |
| <a id="ontouchmove"></a> `ontouchmove?` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/touchmove_event) | `CoreGridHTMLElement.ontouchmove` | node\_modules/typescript/lib/lib.dom.d.ts:12925 |
| <a id="ontouchstart"></a> `ontouchstart?` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/touchstart_event) | `CoreGridHTMLElement.ontouchstart` | node\_modules/typescript/lib/lib.dom.d.ts:12927 |
| <a id="ontransitioncancel"></a> `ontransitioncancel` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/transitioncancel_event) | `CoreGridHTMLElement.ontransitioncancel` | node\_modules/typescript/lib/lib.dom.d.ts:12929 |
| <a id="ontransitionend"></a> `ontransitionend` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/transitionend_event) | `CoreGridHTMLElement.ontransitionend` | node\_modules/typescript/lib/lib.dom.d.ts:12931 |
| <a id="ontransitionrun"></a> `ontransitionrun` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/transitionrun_event) | `CoreGridHTMLElement.ontransitionrun` | node\_modules/typescript/lib/lib.dom.d.ts:12933 |
| <a id="ontransitionstart"></a> `ontransitionstart` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/transitionstart_event) | `CoreGridHTMLElement.ontransitionstart` | node\_modules/typescript/lib/lib.dom.d.ts:12935 |
| <a id="onvolumechange"></a> `onvolumechange` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/volumechange_event) | `CoreGridHTMLElement.onvolumechange` | node\_modules/typescript/lib/lib.dom.d.ts:12937 |
| <a id="onwaiting"></a> `onwaiting` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/waiting_event) | `CoreGridHTMLElement.onwaiting` | node\_modules/typescript/lib/lib.dom.d.ts:12939 |
| <a id="onwebkitanimationend"></a> ~~`onwebkitanimationend`~~ | `public` | `null` \| (`this`, `ev`) => `any` | **Deprecated** This is a legacy alias of `onanimationend`. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationend_event) | `CoreGridHTMLElement.onwebkitanimationend` | node\_modules/typescript/lib/lib.dom.d.ts:12945 |
| <a id="onwebkitanimationiteration"></a> ~~`onwebkitanimationiteration`~~ | `public` | `null` \| (`this`, `ev`) => `any` | **Deprecated** This is a legacy alias of `onanimationiteration`. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationiteration_event) | `CoreGridHTMLElement.onwebkitanimationiteration` | node\_modules/typescript/lib/lib.dom.d.ts:12951 |
| <a id="onwebkitanimationstart"></a> ~~`onwebkitanimationstart`~~ | `public` | `null` \| (`this`, `ev`) => `any` | **Deprecated** This is a legacy alias of `onanimationstart`. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationstart_event) | `CoreGridHTMLElement.onwebkitanimationstart` | node\_modules/typescript/lib/lib.dom.d.ts:12957 |
| <a id="onwebkittransitionend"></a> ~~`onwebkittransitionend`~~ | `public` | `null` \| (`this`, `ev`) => `any` | **Deprecated** This is a legacy alias of `ontransitionend`. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/transitionend_event) | `CoreGridHTMLElement.onwebkittransitionend` | node\_modules/typescript/lib/lib.dom.d.ts:12963 |
| <a id="onwheel"></a> `onwheel` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/wheel_event) | `CoreGridHTMLElement.onwheel` | node\_modules/typescript/lib/lib.dom.d.ts:12965 |
| <a id="accesskey"></a> `accessKey` | `public` | `string` | The **`HTMLElement.accessKey`** property sets the keystroke which a user can press to jump to a given element. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/accessKey) | `CoreGridHTMLElement.accessKey` | node\_modules/typescript/lib/lib.dom.d.ts:13688 |
| <a id="accesskeylabel"></a> `accessKeyLabel` | `readonly` | `string` | The **`HTMLElement.accessKeyLabel`** read-only property returns a string containing the element's browser-assigned access key (if any); otherwise it returns an empty string. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/accessKeyLabel) | `CoreGridHTMLElement.accessKeyLabel` | node\_modules/typescript/lib/lib.dom.d.ts:13694 |
| <a id="autocapitalize"></a> `autocapitalize` | `public` | `string` | The **`autocapitalize`** property of the HTMLElement interface represents the element's capitalization behavior for user input. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/autocapitalize) | `CoreGridHTMLElement.autocapitalize` | node\_modules/typescript/lib/lib.dom.d.ts:13700 |
| <a id="autocorrect"></a> `autocorrect` | `public` | `boolean` | The **`autocorrect`** property of the HTMLElement interface controls whether or not autocorrection of editable text is enabled for spelling and/or punctuation errors. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/autocorrect) | `CoreGridHTMLElement.autocorrect` | node\_modules/typescript/lib/lib.dom.d.ts:13706 |
| <a id="dir"></a> `dir` | `public` | `string` | The **`HTMLElement.dir`** property indicates the text writing directionality of the content of the current element. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dir) | `CoreGridHTMLElement.dir` | node\_modules/typescript/lib/lib.dom.d.ts:13712 |
| <a id="draggable"></a> `draggable` | `public` | `boolean` | The **`draggable`** property of the HTMLElement interface gets and sets a Boolean primitive indicating if the element is draggable. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/draggable) | `CoreGridHTMLElement.draggable` | node\_modules/typescript/lib/lib.dom.d.ts:13718 |
| <a id="hidden"></a> `hidden` | `public` | `boolean` | The HTMLElement property **`hidden`** reflects the value of the element's `hidden` attribute. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/hidden) | `CoreGridHTMLElement.hidden` | node\_modules/typescript/lib/lib.dom.d.ts:13724 |
| <a id="inert"></a> `inert` | `public` | `boolean` | The HTMLElement property **`inert`** reflects the value of the element's `inert` attribute. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/inert) | `CoreGridHTMLElement.inert` | node\_modules/typescript/lib/lib.dom.d.ts:13730 |
| <a id="innertext"></a> `innerText` | `public` | `string` | The **`innerText`** property of the HTMLElement interface represents the rendered text content of a node and its descendants. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/innerText) | `CoreGridHTMLElement.innerText` | node\_modules/typescript/lib/lib.dom.d.ts:13736 |
| <a id="lang"></a> `lang` | `public` | `string` | The **`lang`** property of the HTMLElement interface indicates the base language of an element's attribute values and text content, in the form of a MISSING: RFC(5646, 'BCP 47 language identifier tag')]. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/lang) | `CoreGridHTMLElement.lang` | node\_modules/typescript/lib/lib.dom.d.ts:13742 |
| <a id="offsetheight"></a> `offsetHeight` | `readonly` | `number` | The **`offsetHeight`** read-only property of the HTMLElement interface returns the height of an element, including vertical padding and borders, as an integer. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/offsetHeight) | `CoreGridHTMLElement.offsetHeight` | node\_modules/typescript/lib/lib.dom.d.ts:13748 |
| <a id="offsetleft"></a> `offsetLeft` | `readonly` | `number` | The **`offsetLeft`** read-only property of the HTMLElement interface returns the number of pixels that the _upper left corner_ of the current element is offset to the left within the HTMLElement.offsetParent node. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/offsetLeft) | `CoreGridHTMLElement.offsetLeft` | node\_modules/typescript/lib/lib.dom.d.ts:13754 |
| <a id="offsetparent"></a> `offsetParent` | `readonly` | `null` \| `Element` | The **`HTMLElement.offsetParent`** read-only property returns a reference to the element which is the closest (nearest in the containment hierarchy) positioned ancestor element. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/offsetParent) | `CoreGridHTMLElement.offsetParent` | node\_modules/typescript/lib/lib.dom.d.ts:13760 |
| <a id="offsettop"></a> `offsetTop` | `readonly` | `number` | The **`offsetTop`** read-only property of the HTMLElement interface returns the distance from the outer border of the current element (including its margin) to the top padding edge of the HTMLelement.offsetParent, the _closest positioned_ ancestor element. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/offsetTop) | `CoreGridHTMLElement.offsetTop` | node\_modules/typescript/lib/lib.dom.d.ts:13766 |
| <a id="offsetwidth"></a> `offsetWidth` | `readonly` | `number` | The **`offsetWidth`** read-only property of the HTMLElement interface returns the layout width of an element as an integer. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/offsetWidth) | `CoreGridHTMLElement.offsetWidth` | node\_modules/typescript/lib/lib.dom.d.ts:13772 |
| <a id="outertext"></a> `outerText` | `public` | `string` | The **`outerText`** property of the HTMLElement interface returns the same value as HTMLElement.innerText. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/outerText) | `CoreGridHTMLElement.outerText` | node\_modules/typescript/lib/lib.dom.d.ts:13778 |
| <a id="popover"></a> `popover` | `public` | `null` \| `string` | The **`popover`** property of the HTMLElement interface gets and sets an element's popover state via JavaScript (`'auto'`, `'hint'`, or `'manual'`), and can be used for feature detection. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/popover) | `CoreGridHTMLElement.popover` | node\_modules/typescript/lib/lib.dom.d.ts:13784 |
| <a id="spellcheck"></a> `spellcheck` | `public` | `boolean` | The **`spellcheck`** property of the HTMLElement interface represents a boolean value that controls the spell-checking hint. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/spellcheck) | `CoreGridHTMLElement.spellcheck` | node\_modules/typescript/lib/lib.dom.d.ts:13790 |
| <a id="title"></a> `title` | `public` | `string` | The **`HTMLElement.title`** property represents the title of the element: the text usually displayed in a 'tooltip' popup when the mouse is over the node. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/title) | `CoreGridHTMLElement.title` | node\_modules/typescript/lib/lib.dom.d.ts:13796 |
| <a id="translate"></a> `translate` | `public` | `boolean` | The **`translate`** property of the HTMLElement interface indicates whether an element's attribute values and the values of its Text node children are to be translated when the page is localized, or whether to leave them unchanged. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/translate) | `CoreGridHTMLElement.translate` | node\_modules/typescript/lib/lib.dom.d.ts:13802 |
| <a id="writingsuggestions"></a> `writingSuggestions` | `public` | `string` | The **`writingSuggestions`** property of the HTMLElement interface is a string indicating if browser-provided writing suggestions should be enabled under the scope of the element or not. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/writingSuggestions) | `CoreGridHTMLElement.writingSuggestions` | node\_modules/typescript/lib/lib.dom.d.ts:13808 |
| <a id="autofocus"></a> `autofocus` | `public` | `boolean` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/autofocus) | `CoreGridHTMLElement.autofocus` | node\_modules/typescript/lib/lib.dom.d.ts:16065 |
| <a id="dataset"></a> `dataset` | `readonly` | `DOMStringMap` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dataset) | `CoreGridHTMLElement.dataset` | node\_modules/typescript/lib/lib.dom.d.ts:16067 |
| <a id="nonce"></a> `nonce?` | `public` | `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/nonce) | `CoreGridHTMLElement.nonce` | node\_modules/typescript/lib/lib.dom.d.ts:16069 |
| <a id="tabindex"></a> `tabIndex` | `public` | `number` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/tabIndex) | `CoreGridHTMLElement.tabIndex` | node\_modules/typescript/lib/lib.dom.d.ts:16071 |
| <a id="baseuri"></a> `baseURI` | `readonly` | `string` | The read-only **`baseURI`** property of the Node interface returns the absolute base URL of the document containing the node. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/baseURI) | `CoreGridHTMLElement.baseURI` | node\_modules/typescript/lib/lib.dom.d.ts:21664 |
| <a id="childnodes"></a> `childNodes` | `readonly` | `NodeListOf`\<`ChildNode`\> | The read-only **`childNodes`** property of the Node interface returns a live the first child node is assigned index `0`. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/childNodes) | `CoreGridHTMLElement.childNodes` | node\_modules/typescript/lib/lib.dom.d.ts:21670 |
| <a id="firstchild"></a> `firstChild` | `readonly` | `null` \| `ChildNode` | The read-only **`firstChild`** property of the Node interface returns the node's first child in the tree, or `null` if the node has no children. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/firstChild) | `CoreGridHTMLElement.firstChild` | node\_modules/typescript/lib/lib.dom.d.ts:21676 |
| <a id="isconnected"></a> `isConnected` | `readonly` | `boolean` | The read-only **`isConnected`** property of the Node interface returns a boolean indicating whether the node is connected (directly or indirectly) to a Document object. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/isConnected) | `CoreGridHTMLElement.isConnected` | node\_modules/typescript/lib/lib.dom.d.ts:21682 |
| <a id="lastchild"></a> `lastChild` | `readonly` | `null` \| `ChildNode` | The read-only **`lastChild`** property of the Node interface returns the last child of the node, or `null` if there are no child nodes. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/lastChild) | `CoreGridHTMLElement.lastChild` | node\_modules/typescript/lib/lib.dom.d.ts:21688 |
| <a id="nextsibling"></a> `nextSibling` | `readonly` | `null` \| `ChildNode` | The read-only **`nextSibling`** property of the Node interface returns the node immediately following the specified one in their parent's Node.childNodes, or returns `null` if the specified node is the last child in the parent element. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/nextSibling) | `CoreGridHTMLElement.nextSibling` | node\_modules/typescript/lib/lib.dom.d.ts:21694 |
| <a id="nodename"></a> `nodeName` | `readonly` | `string` | The read-only **`nodeName`** property of Node returns the name of the current node as a string. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/nodeName) | `CoreGridHTMLElement.nodeName` | node\_modules/typescript/lib/lib.dom.d.ts:21700 |
| <a id="nodetype"></a> `nodeType` | `readonly` | `number` | The read-only **`nodeType`** property of a Node interface is an integer that identifies what the node is. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/nodeType) | `CoreGridHTMLElement.nodeType` | node\_modules/typescript/lib/lib.dom.d.ts:21706 |
| <a id="nodevalue"></a> `nodeValue` | `public` | `null` \| `string` | The **`nodeValue`** property of the Node interface returns or sets the value of the current node. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/nodeValue) | `CoreGridHTMLElement.nodeValue` | node\_modules/typescript/lib/lib.dom.d.ts:21712 |
| <a id="parentelement"></a> `parentElement` | `readonly` | `null` \| `HTMLElement` | The read-only **`parentElement`** property of Node interface returns the DOM node's parent Element, or `null` if the node either has no parent, or its parent isn't a DOM Element. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/parentElement) | `CoreGridHTMLElement.parentElement` | node\_modules/typescript/lib/lib.dom.d.ts:21724 |
| <a id="parentnode"></a> `parentNode` | `readonly` | `null` \| `ParentNode` | The read-only **`parentNode`** property of the Node interface returns the parent of the specified node in the DOM tree. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/parentNode) | `CoreGridHTMLElement.parentNode` | node\_modules/typescript/lib/lib.dom.d.ts:21730 |
| <a id="previoussibling"></a> `previousSibling` | `readonly` | `null` \| `ChildNode` | The read-only **`previousSibling`** property of the Node interface returns the node immediately preceding the specified one in its parent's or `null` if the specified node is the first in that list. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/previousSibling) | `CoreGridHTMLElement.previousSibling` | node\_modules/typescript/lib/lib.dom.d.ts:21736 |
| <a id="element_node"></a> `ELEMENT_NODE` | `readonly` | `1` | node is an element. | `CoreGridHTMLElement.ELEMENT_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21834 |
| <a id="attribute_node"></a> `ATTRIBUTE_NODE` | `readonly` | `2` | - | `CoreGridHTMLElement.ATTRIBUTE_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21835 |
| <a id="text_node"></a> `TEXT_NODE` | `readonly` | `3` | node is a Text node. | `CoreGridHTMLElement.TEXT_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21837 |
| <a id="cdata_section_node"></a> `CDATA_SECTION_NODE` | `readonly` | `4` | node is a CDATASection node. | `CoreGridHTMLElement.CDATA_SECTION_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21839 |
| <a id="entity_reference_node"></a> `ENTITY_REFERENCE_NODE` | `readonly` | `5` | - | `CoreGridHTMLElement.ENTITY_REFERENCE_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21840 |
| <a id="entity_node"></a> `ENTITY_NODE` | `readonly` | `6` | - | `CoreGridHTMLElement.ENTITY_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21841 |
| <a id="processing_instruction_node"></a> `PROCESSING_INSTRUCTION_NODE` | `readonly` | `7` | node is a ProcessingInstruction node. | `CoreGridHTMLElement.PROCESSING_INSTRUCTION_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21843 |
| <a id="comment_node"></a> `COMMENT_NODE` | `readonly` | `8` | node is a Comment node. | `CoreGridHTMLElement.COMMENT_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21845 |
| <a id="document_node"></a> `DOCUMENT_NODE` | `readonly` | `9` | node is a document. | `CoreGridHTMLElement.DOCUMENT_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21847 |
| <a id="document_type_node"></a> `DOCUMENT_TYPE_NODE` | `readonly` | `10` | node is a doctype. | `CoreGridHTMLElement.DOCUMENT_TYPE_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21849 |
| <a id="document_fragment_node"></a> `DOCUMENT_FRAGMENT_NODE` | `readonly` | `11` | node is a DocumentFragment node. | `CoreGridHTMLElement.DOCUMENT_FRAGMENT_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21851 |
| <a id="notation_node"></a> `NOTATION_NODE` | `readonly` | `12` | - | `CoreGridHTMLElement.NOTATION_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21852 |
| <a id="document_position_disconnected"></a> `DOCUMENT_POSITION_DISCONNECTED` | `readonly` | `1` | Set when node and other are not in the same tree. | `CoreGridHTMLElement.DOCUMENT_POSITION_DISCONNECTED` | node\_modules/typescript/lib/lib.dom.d.ts:21854 |
| <a id="document_position_preceding"></a> `DOCUMENT_POSITION_PRECEDING` | `readonly` | `2` | Set when other is preceding node. | `CoreGridHTMLElement.DOCUMENT_POSITION_PRECEDING` | node\_modules/typescript/lib/lib.dom.d.ts:21856 |
| <a id="document_position_following"></a> `DOCUMENT_POSITION_FOLLOWING` | `readonly` | `4` | Set when other is following node. | `CoreGridHTMLElement.DOCUMENT_POSITION_FOLLOWING` | node\_modules/typescript/lib/lib.dom.d.ts:21858 |
| <a id="document_position_contains"></a> `DOCUMENT_POSITION_CONTAINS` | `readonly` | `8` | Set when other is an ancestor of node. | `CoreGridHTMLElement.DOCUMENT_POSITION_CONTAINS` | node\_modules/typescript/lib/lib.dom.d.ts:21860 |
| <a id="document_position_contained_by"></a> `DOCUMENT_POSITION_CONTAINED_BY` | `readonly` | `16` | Set when other is a descendant of node. | `CoreGridHTMLElement.DOCUMENT_POSITION_CONTAINED_BY` | node\_modules/typescript/lib/lib.dom.d.ts:21862 |
| <a id="document_position_implementation_specific"></a> `DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC` | `readonly` | `32` | - | `CoreGridHTMLElement.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC` | node\_modules/typescript/lib/lib.dom.d.ts:21863 |
| <a id="nextelementsibling"></a> `nextElementSibling` | `readonly` | `null` \| `Element` | Returns the first following sibling that is an element, and null otherwise. [MDN Reference](https://developer.mozilla.org/docs/Web/API/CharacterData/nextElementSibling) | `CoreGridHTMLElement.nextElementSibling` | node\_modules/typescript/lib/lib.dom.d.ts:22003 |
| <a id="previouselementsibling"></a> `previousElementSibling` | `readonly` | `null` \| `Element` | Returns the first preceding sibling that is an element, and null otherwise. [MDN Reference](https://developer.mozilla.org/docs/Web/API/CharacterData/previousElementSibling) | `CoreGridHTMLElement.previousElementSibling` | node\_modules/typescript/lib/lib.dom.d.ts:22009 |
| <a id="childelementcount"></a> `childElementCount` | `readonly` | `number` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/childElementCount) | `CoreGridHTMLElement.childElementCount` | node\_modules/typescript/lib/lib.dom.d.ts:22668 |
| <a id="children-1"></a> `children` | `readonly` | `HTMLCollection` | Returns the child elements. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/children) | `CoreGridHTMLElement.children` | node\_modules/typescript/lib/lib.dom.d.ts:22674 |
| <a id="firstelementchild"></a> `firstElementChild` | `readonly` | `null` \| `Element` | Returns the first child that is an element, and null otherwise. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/firstElementChild) | `CoreGridHTMLElement.firstElementChild` | node\_modules/typescript/lib/lib.dom.d.ts:22680 |
| <a id="lastelementchild"></a> `lastElementChild` | `readonly` | `null` \| `Element` | Returns the last child that is an element, and null otherwise. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/lastElementChild) | `CoreGridHTMLElement.lastElementChild` | node\_modules/typescript/lib/lib.dom.d.ts:22686 |
| <a id="assignedslot"></a> `assignedSlot` | `readonly` | `null` \| `HTMLSlotElement` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/assignedSlot) | `CoreGridHTMLElement.assignedSlot` | node\_modules/typescript/lib/lib.dom.d.ts:30826 |

***

### GridItemHTMLElement

Defined in: [react/projects/lib/src/types.ts:66](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/types.ts#L66)

#### Extends

- [`GridItemHTMLElement`](../../../doc/API.md#griditemhtmlelement)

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
CoreGridItemHTMLElement.classList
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
CoreGridItemHTMLElement.part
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
CoreGridItemHTMLElement.textContent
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
CoreGridItemHTMLElement.style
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
CoreGridItemHTMLElement.animate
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
CoreGridItemHTMLElement.getAnimations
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
CoreGridItemHTMLElement.after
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
CoreGridItemHTMLElement.before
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
CoreGridItemHTMLElement.remove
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
CoreGridItemHTMLElement.replaceWith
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
CoreGridItemHTMLElement.attachShadow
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
CoreGridItemHTMLElement.checkVisibility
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
CoreGridItemHTMLElement.closest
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
CoreGridItemHTMLElement.closest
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
CoreGridItemHTMLElement.closest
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
CoreGridItemHTMLElement.closest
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
CoreGridItemHTMLElement.computedStyleMap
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
CoreGridItemHTMLElement.getAttribute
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
CoreGridItemHTMLElement.getAttributeNS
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
CoreGridItemHTMLElement.getAttributeNames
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
CoreGridItemHTMLElement.getAttributeNode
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
CoreGridItemHTMLElement.getAttributeNodeNS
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
CoreGridItemHTMLElement.getBoundingClientRect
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
CoreGridItemHTMLElement.getClientRects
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
CoreGridItemHTMLElement.getElementsByClassName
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
CoreGridItemHTMLElement.getElementsByTagName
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
CoreGridItemHTMLElement.getElementsByTagName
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
CoreGridItemHTMLElement.getElementsByTagName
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
CoreGridItemHTMLElement.getElementsByTagName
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
CoreGridItemHTMLElement.getElementsByTagName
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
CoreGridItemHTMLElement.getElementsByTagNameNS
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
CoreGridItemHTMLElement.getElementsByTagNameNS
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
CoreGridItemHTMLElement.getElementsByTagNameNS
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
CoreGridItemHTMLElement.getElementsByTagNameNS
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
CoreGridItemHTMLElement.getHTML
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
CoreGridItemHTMLElement.hasAttribute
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
CoreGridItemHTMLElement.hasAttributeNS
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
CoreGridItemHTMLElement.hasAttributes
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
CoreGridItemHTMLElement.hasPointerCapture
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
CoreGridItemHTMLElement.insertAdjacentElement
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
CoreGridItemHTMLElement.insertAdjacentHTML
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
CoreGridItemHTMLElement.insertAdjacentText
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
CoreGridItemHTMLElement.matches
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
CoreGridItemHTMLElement.releasePointerCapture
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
CoreGridItemHTMLElement.removeAttribute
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
CoreGridItemHTMLElement.removeAttributeNS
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
CoreGridItemHTMLElement.removeAttributeNode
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
CoreGridItemHTMLElement.requestFullscreen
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
CoreGridItemHTMLElement.requestPointerLock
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
CoreGridItemHTMLElement.scroll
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
CoreGridItemHTMLElement.scroll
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
CoreGridItemHTMLElement.scrollBy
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
CoreGridItemHTMLElement.scrollBy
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
CoreGridItemHTMLElement.scrollIntoView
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
CoreGridItemHTMLElement.scrollTo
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
CoreGridItemHTMLElement.scrollTo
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
CoreGridItemHTMLElement.setAttribute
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
CoreGridItemHTMLElement.setAttributeNS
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
CoreGridItemHTMLElement.setAttributeNode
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
CoreGridItemHTMLElement.setAttributeNodeNS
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
CoreGridItemHTMLElement.setHTMLUnsafe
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
CoreGridItemHTMLElement.setPointerCapture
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
CoreGridItemHTMLElement.toggleAttribute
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
CoreGridItemHTMLElement.webkitMatchesSelector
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
CoreGridItemHTMLElement.dispatchEvent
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
CoreGridItemHTMLElement.attachInternals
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
CoreGridItemHTMLElement.click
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
CoreGridItemHTMLElement.hidePopover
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
CoreGridItemHTMLElement.showPopover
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
CoreGridItemHTMLElement.togglePopover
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
CoreGridItemHTMLElement.addEventListener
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
CoreGridItemHTMLElement.addEventListener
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
CoreGridItemHTMLElement.removeEventListener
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
CoreGridItemHTMLElement.removeEventListener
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
CoreGridItemHTMLElement.blur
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
CoreGridItemHTMLElement.focus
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
CoreGridItemHTMLElement.appendChild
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
CoreGridItemHTMLElement.cloneNode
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
CoreGridItemHTMLElement.compareDocumentPosition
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
CoreGridItemHTMLElement.contains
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
CoreGridItemHTMLElement.getRootNode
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
CoreGridItemHTMLElement.hasChildNodes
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
CoreGridItemHTMLElement.insertBefore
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
CoreGridItemHTMLElement.isDefaultNamespace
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
CoreGridItemHTMLElement.isEqualNode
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
CoreGridItemHTMLElement.isSameNode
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
CoreGridItemHTMLElement.lookupNamespaceURI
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
CoreGridItemHTMLElement.lookupPrefix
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
CoreGridItemHTMLElement.normalize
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
CoreGridItemHTMLElement.removeChild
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
CoreGridItemHTMLElement.replaceChild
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
CoreGridItemHTMLElement.append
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
CoreGridItemHTMLElement.prepend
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
CoreGridItemHTMLElement.querySelector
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
CoreGridItemHTMLElement.querySelector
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
CoreGridItemHTMLElement.querySelector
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
CoreGridItemHTMLElement.querySelector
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
CoreGridItemHTMLElement.querySelector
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
CoreGridItemHTMLElement.querySelectorAll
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
CoreGridItemHTMLElement.querySelectorAll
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
CoreGridItemHTMLElement.querySelectorAll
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
CoreGridItemHTMLElement.querySelectorAll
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
CoreGridItemHTMLElement.querySelectorAll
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
CoreGridItemHTMLElement.replaceChildren
```

#### Properties

| Property | Modifier | Type | Description | Inherited from | Defined in |
| ------ | ------ | ------ | ------ | ------ | ------ |
| <a id="_griditemref"></a> `_gridItemRef?` | `public` | `object` | - | - | [react/projects/lib/src/types.ts:67](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/types.ts#L67) |
| `_gridItemRef.id` | `public` | `string` | - | - | [react/projects/lib/src/types.ts:67](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/types.ts#L67) |
| `_gridItemRef.gridComp` | `public` | [`GridStackHostApi`](#gridstackhostapi) | - | - | [react/projects/lib/src/types.ts:67](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/types.ts#L67) |
| <a id="_lazyobserver"></a> `_lazyObserver?` | `public` | `IntersectionObserver` | IntersectionObserver for lazy-loaded items; cleaned up when item is removed. | - | [react/projects/lib/src/types.ts:69](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/types.ts#L69) |
| <a id="ariaactivedescendantelement-1"></a> `ariaActiveDescendantElement` | `public` | `null` \| `Element` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaActiveDescendantElement) | `CoreGridItemHTMLElement.ariaActiveDescendantElement` | node\_modules/typescript/lib/lib.dom.d.ts:2607 |
| <a id="ariaatomic-1"></a> `ariaAtomic` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaAtomic) | `CoreGridItemHTMLElement.ariaAtomic` | node\_modules/typescript/lib/lib.dom.d.ts:2609 |
| <a id="ariaautocomplete-1"></a> `ariaAutoComplete` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaAutoComplete) | `CoreGridItemHTMLElement.ariaAutoComplete` | node\_modules/typescript/lib/lib.dom.d.ts:2611 |
| <a id="ariabraillelabel-1"></a> `ariaBrailleLabel` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaBrailleLabel) | `CoreGridItemHTMLElement.ariaBrailleLabel` | node\_modules/typescript/lib/lib.dom.d.ts:2613 |
| <a id="ariabrailleroledescription-1"></a> `ariaBrailleRoleDescription` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaBrailleRoleDescription) | `CoreGridItemHTMLElement.ariaBrailleRoleDescription` | node\_modules/typescript/lib/lib.dom.d.ts:2615 |
| <a id="ariabusy-1"></a> `ariaBusy` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaBusy) | `CoreGridItemHTMLElement.ariaBusy` | node\_modules/typescript/lib/lib.dom.d.ts:2617 |
| <a id="ariachecked-1"></a> `ariaChecked` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaChecked) | `CoreGridItemHTMLElement.ariaChecked` | node\_modules/typescript/lib/lib.dom.d.ts:2619 |
| <a id="ariacolcount-1"></a> `ariaColCount` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaColCount) | `CoreGridItemHTMLElement.ariaColCount` | node\_modules/typescript/lib/lib.dom.d.ts:2621 |
| <a id="ariacolindex-1"></a> `ariaColIndex` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaColIndex) | `CoreGridItemHTMLElement.ariaColIndex` | node\_modules/typescript/lib/lib.dom.d.ts:2623 |
| <a id="ariacolindextext-1"></a> `ariaColIndexText` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaColIndexText) | `CoreGridItemHTMLElement.ariaColIndexText` | node\_modules/typescript/lib/lib.dom.d.ts:2625 |
| <a id="ariacolspan-1"></a> `ariaColSpan` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaColSpan) | `CoreGridItemHTMLElement.ariaColSpan` | node\_modules/typescript/lib/lib.dom.d.ts:2627 |
| <a id="ariacontrolselements-1"></a> `ariaControlsElements` | `public` | `null` \| readonly `Element`[] | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaControlsElements) | `CoreGridItemHTMLElement.ariaControlsElements` | node\_modules/typescript/lib/lib.dom.d.ts:2629 |
| <a id="ariacurrent-1"></a> `ariaCurrent` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaCurrent) | `CoreGridItemHTMLElement.ariaCurrent` | node\_modules/typescript/lib/lib.dom.d.ts:2631 |
| <a id="ariadescribedbyelements-1"></a> `ariaDescribedByElements` | `public` | `null` \| readonly `Element`[] | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaDescribedByElements) | `CoreGridItemHTMLElement.ariaDescribedByElements` | node\_modules/typescript/lib/lib.dom.d.ts:2633 |
| <a id="ariadescription-1"></a> `ariaDescription` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaDescription) | `CoreGridItemHTMLElement.ariaDescription` | node\_modules/typescript/lib/lib.dom.d.ts:2635 |
| <a id="ariadetailselements-1"></a> `ariaDetailsElements` | `public` | `null` \| readonly `Element`[] | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaDetailsElements) | `CoreGridItemHTMLElement.ariaDetailsElements` | node\_modules/typescript/lib/lib.dom.d.ts:2637 |
| <a id="ariadisabled-1"></a> `ariaDisabled` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaDisabled) | `CoreGridItemHTMLElement.ariaDisabled` | node\_modules/typescript/lib/lib.dom.d.ts:2639 |
| <a id="ariaerrormessageelements-1"></a> `ariaErrorMessageElements` | `public` | `null` \| readonly `Element`[] | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaErrorMessageElements) | `CoreGridItemHTMLElement.ariaErrorMessageElements` | node\_modules/typescript/lib/lib.dom.d.ts:2641 |
| <a id="ariaexpanded-1"></a> `ariaExpanded` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaExpanded) | `CoreGridItemHTMLElement.ariaExpanded` | node\_modules/typescript/lib/lib.dom.d.ts:2643 |
| <a id="ariaflowtoelements-1"></a> `ariaFlowToElements` | `public` | `null` \| readonly `Element`[] | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaFlowToElements) | `CoreGridItemHTMLElement.ariaFlowToElements` | node\_modules/typescript/lib/lib.dom.d.ts:2645 |
| <a id="ariahaspopup-1"></a> `ariaHasPopup` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaHasPopup) | `CoreGridItemHTMLElement.ariaHasPopup` | node\_modules/typescript/lib/lib.dom.d.ts:2647 |
| <a id="ariahidden-1"></a> `ariaHidden` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaHidden) | `CoreGridItemHTMLElement.ariaHidden` | node\_modules/typescript/lib/lib.dom.d.ts:2649 |
| <a id="ariainvalid-1"></a> `ariaInvalid` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaInvalid) | `CoreGridItemHTMLElement.ariaInvalid` | node\_modules/typescript/lib/lib.dom.d.ts:2651 |
| <a id="ariakeyshortcuts-1"></a> `ariaKeyShortcuts` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaKeyShortcuts) | `CoreGridItemHTMLElement.ariaKeyShortcuts` | node\_modules/typescript/lib/lib.dom.d.ts:2653 |
| <a id="arialabel-1"></a> `ariaLabel` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaLabel) | `CoreGridItemHTMLElement.ariaLabel` | node\_modules/typescript/lib/lib.dom.d.ts:2655 |
| <a id="arialabelledbyelements-1"></a> `ariaLabelledByElements` | `public` | `null` \| readonly `Element`[] | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaLabelledByElements) | `CoreGridItemHTMLElement.ariaLabelledByElements` | node\_modules/typescript/lib/lib.dom.d.ts:2657 |
| <a id="arialevel-1"></a> `ariaLevel` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaLevel) | `CoreGridItemHTMLElement.ariaLevel` | node\_modules/typescript/lib/lib.dom.d.ts:2659 |
| <a id="arialive-1"></a> `ariaLive` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaLive) | `CoreGridItemHTMLElement.ariaLive` | node\_modules/typescript/lib/lib.dom.d.ts:2661 |
| <a id="ariamodal-1"></a> `ariaModal` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaModal) | `CoreGridItemHTMLElement.ariaModal` | node\_modules/typescript/lib/lib.dom.d.ts:2663 |
| <a id="ariamultiline-1"></a> `ariaMultiLine` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaMultiLine) | `CoreGridItemHTMLElement.ariaMultiLine` | node\_modules/typescript/lib/lib.dom.d.ts:2665 |
| <a id="ariamultiselectable-1"></a> `ariaMultiSelectable` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaMultiSelectable) | `CoreGridItemHTMLElement.ariaMultiSelectable` | node\_modules/typescript/lib/lib.dom.d.ts:2667 |
| <a id="ariaorientation-1"></a> `ariaOrientation` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaOrientation) | `CoreGridItemHTMLElement.ariaOrientation` | node\_modules/typescript/lib/lib.dom.d.ts:2669 |
| <a id="ariaownselements-1"></a> `ariaOwnsElements` | `public` | `null` \| readonly `Element`[] | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaOwnsElements) | `CoreGridItemHTMLElement.ariaOwnsElements` | node\_modules/typescript/lib/lib.dom.d.ts:2671 |
| <a id="ariaplaceholder-1"></a> `ariaPlaceholder` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaPlaceholder) | `CoreGridItemHTMLElement.ariaPlaceholder` | node\_modules/typescript/lib/lib.dom.d.ts:2673 |
| <a id="ariaposinset-1"></a> `ariaPosInSet` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaPosInSet) | `CoreGridItemHTMLElement.ariaPosInSet` | node\_modules/typescript/lib/lib.dom.d.ts:2675 |
| <a id="ariapressed-1"></a> `ariaPressed` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaPressed) | `CoreGridItemHTMLElement.ariaPressed` | node\_modules/typescript/lib/lib.dom.d.ts:2677 |
| <a id="ariareadonly-1"></a> `ariaReadOnly` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaReadOnly) | `CoreGridItemHTMLElement.ariaReadOnly` | node\_modules/typescript/lib/lib.dom.d.ts:2679 |
| <a id="ariarelevant-1"></a> `ariaRelevant` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRelevant) | `CoreGridItemHTMLElement.ariaRelevant` | node\_modules/typescript/lib/lib.dom.d.ts:2681 |
| <a id="ariarequired-1"></a> `ariaRequired` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRequired) | `CoreGridItemHTMLElement.ariaRequired` | node\_modules/typescript/lib/lib.dom.d.ts:2683 |
| <a id="ariaroledescription-1"></a> `ariaRoleDescription` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRoleDescription) | `CoreGridItemHTMLElement.ariaRoleDescription` | node\_modules/typescript/lib/lib.dom.d.ts:2685 |
| <a id="ariarowcount-1"></a> `ariaRowCount` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRowCount) | `CoreGridItemHTMLElement.ariaRowCount` | node\_modules/typescript/lib/lib.dom.d.ts:2687 |
| <a id="ariarowindex-1"></a> `ariaRowIndex` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRowIndex) | `CoreGridItemHTMLElement.ariaRowIndex` | node\_modules/typescript/lib/lib.dom.d.ts:2689 |
| <a id="ariarowindextext-1"></a> `ariaRowIndexText` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRowIndexText) | `CoreGridItemHTMLElement.ariaRowIndexText` | node\_modules/typescript/lib/lib.dom.d.ts:2691 |
| <a id="ariarowspan-1"></a> `ariaRowSpan` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaRowSpan) | `CoreGridItemHTMLElement.ariaRowSpan` | node\_modules/typescript/lib/lib.dom.d.ts:2693 |
| <a id="ariaselected-1"></a> `ariaSelected` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaSelected) | `CoreGridItemHTMLElement.ariaSelected` | node\_modules/typescript/lib/lib.dom.d.ts:2695 |
| <a id="ariasetsize-1"></a> `ariaSetSize` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaSetSize) | `CoreGridItemHTMLElement.ariaSetSize` | node\_modules/typescript/lib/lib.dom.d.ts:2697 |
| <a id="ariasort-1"></a> `ariaSort` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaSort) | `CoreGridItemHTMLElement.ariaSort` | node\_modules/typescript/lib/lib.dom.d.ts:2699 |
| <a id="ariavaluemax-1"></a> `ariaValueMax` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaValueMax) | `CoreGridItemHTMLElement.ariaValueMax` | node\_modules/typescript/lib/lib.dom.d.ts:2701 |
| <a id="ariavaluemin-1"></a> `ariaValueMin` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaValueMin) | `CoreGridItemHTMLElement.ariaValueMin` | node\_modules/typescript/lib/lib.dom.d.ts:2703 |
| <a id="ariavaluenow-1"></a> `ariaValueNow` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaValueNow) | `CoreGridItemHTMLElement.ariaValueNow` | node\_modules/typescript/lib/lib.dom.d.ts:2705 |
| <a id="ariavaluetext-1"></a> `ariaValueText` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/ariaValueText) | `CoreGridItemHTMLElement.ariaValueText` | node\_modules/typescript/lib/lib.dom.d.ts:2707 |
| <a id="role-1"></a> `role` | `public` | `null` \| `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/role) | `CoreGridItemHTMLElement.role` | node\_modules/typescript/lib/lib.dom.d.ts:2709 |
| <a id="attributes-1"></a> `attributes` | `readonly` | `NamedNodeMap` | The **`Element.attributes`** property returns a live collection of all attribute nodes registered to the specified node. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/attributes) | `CoreGridItemHTMLElement.attributes` | node\_modules/typescript/lib/lib.dom.d.ts:10707 |
| <a id="classname-1"></a> `className` | `public` | `string` | The **`className`** property of the of the specified element. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/className) | `CoreGridItemHTMLElement.className` | node\_modules/typescript/lib/lib.dom.d.ts:10720 |
| <a id="clientheight-1"></a> `clientHeight` | `readonly` | `number` | The **`clientHeight`** read-only property of the Element interface is zero for elements with no CSS or inline layout boxes; otherwise, it's the inner height of an element in pixels. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/clientHeight) | `CoreGridItemHTMLElement.clientHeight` | node\_modules/typescript/lib/lib.dom.d.ts:10726 |
| <a id="clientleft-1"></a> `clientLeft` | `readonly` | `number` | The **`clientLeft`** read-only property of the Element interface returns the width of the left border of an element in pixels. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/clientLeft) | `CoreGridItemHTMLElement.clientLeft` | node\_modules/typescript/lib/lib.dom.d.ts:10732 |
| <a id="clienttop-1"></a> `clientTop` | `readonly` | `number` | The **`clientTop`** read-only property of the Element interface returns the width of the top border of an element in pixels. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/clientTop) | `CoreGridItemHTMLElement.clientTop` | node\_modules/typescript/lib/lib.dom.d.ts:10738 |
| <a id="clientwidth-1"></a> `clientWidth` | `readonly` | `number` | The **`clientWidth`** read-only property of the Element interface is zero for inline elements and elements with no CSS; otherwise, it's the inner width of an element in pixels. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/clientWidth) | `CoreGridItemHTMLElement.clientWidth` | node\_modules/typescript/lib/lib.dom.d.ts:10744 |
| <a id="currentcsszoom-1"></a> `currentCSSZoom` | `readonly` | `number` | The **`currentCSSZoom`** read-only property of the Element interface provides the 'effective' CSS `zoom` of an element, taking into account the zoom applied to the element and all its parent elements. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/currentCSSZoom) | `CoreGridItemHTMLElement.currentCSSZoom` | node\_modules/typescript/lib/lib.dom.d.ts:10750 |
| <a id="id-1"></a> `id` | `public` | `string` | The **`id`** property of the Element interface represents the element's identifier, reflecting the **`id`** global attribute. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/id) | `CoreGridItemHTMLElement.id` | node\_modules/typescript/lib/lib.dom.d.ts:10756 |
| <a id="innerhtml-1"></a> `innerHTML` | `public` | `string` | The **`innerHTML`** property of the Element interface gets or sets the HTML or XML markup contained within the element. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/innerHTML) | `CoreGridItemHTMLElement.innerHTML` | node\_modules/typescript/lib/lib.dom.d.ts:10762 |
| <a id="localname-1"></a> `localName` | `readonly` | `string` | The **`Element.localName`** read-only property returns the local part of the qualified name of an element. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/localName) | `CoreGridItemHTMLElement.localName` | node\_modules/typescript/lib/lib.dom.d.ts:10768 |
| <a id="namespaceuri-1"></a> `namespaceURI` | `readonly` | `null` \| `string` | The **`Element.namespaceURI`** read-only property returns the namespace URI of the element, or `null` if the element is not in a namespace. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/namespaceURI) | `CoreGridItemHTMLElement.namespaceURI` | node\_modules/typescript/lib/lib.dom.d.ts:10774 |
| <a id="onfullscreenchange-1"></a> `onfullscreenchange` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/fullscreenchange_event) | `CoreGridItemHTMLElement.onfullscreenchange` | node\_modules/typescript/lib/lib.dom.d.ts:10776 |
| <a id="onfullscreenerror-1"></a> `onfullscreenerror` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/fullscreenerror_event) | `CoreGridItemHTMLElement.onfullscreenerror` | node\_modules/typescript/lib/lib.dom.d.ts:10778 |
| <a id="outerhtml-1"></a> `outerHTML` | `public` | `string` | The **`outerHTML`** attribute of the Element DOM interface gets the serialized HTML fragment describing the element including its descendants. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/outerHTML) | `CoreGridItemHTMLElement.outerHTML` | node\_modules/typescript/lib/lib.dom.d.ts:10784 |
| <a id="ownerdocument-1"></a> `ownerDocument` | `readonly` | `Document` | The read-only **`ownerDocument`** property of the Node interface returns the top-level document object of the node. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/ownerDocument) | `CoreGridItemHTMLElement.ownerDocument` | node\_modules/typescript/lib/lib.dom.d.ts:10785 |
| <a id="prefix-1"></a> `prefix` | `readonly` | `null` \| `string` | The **`Element.prefix`** read-only property returns the namespace prefix of the specified element, or `null` if no prefix is specified. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/prefix) | `CoreGridItemHTMLElement.prefix` | node\_modules/typescript/lib/lib.dom.d.ts:10798 |
| <a id="scrollheight-1"></a> `scrollHeight` | `readonly` | `number` | The **`scrollHeight`** read-only property of the Element interface is a measurement of the height of an element's content, including content not visible on the screen due to overflow. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollHeight) | `CoreGridItemHTMLElement.scrollHeight` | node\_modules/typescript/lib/lib.dom.d.ts:10804 |
| <a id="scrollleft-1"></a> `scrollLeft` | `public` | `number` | The **`scrollLeft`** property of the Element interface gets or sets the number of pixels by which an element's content is scrolled from its left edge. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollLeft) | `CoreGridItemHTMLElement.scrollLeft` | node\_modules/typescript/lib/lib.dom.d.ts:10810 |
| <a id="scrolltop-1"></a> `scrollTop` | `public` | `number` | The **`scrollTop`** property of the Element interface gets or sets the number of pixels by which an element's content is scrolled from its top edge. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollTop) | `CoreGridItemHTMLElement.scrollTop` | node\_modules/typescript/lib/lib.dom.d.ts:10816 |
| <a id="scrollwidth-1"></a> `scrollWidth` | `readonly` | `number` | The **`scrollWidth`** read-only property of the Element interface is a measurement of the width of an element's content, including content not visible on the screen due to overflow. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/scrollWidth) | `CoreGridItemHTMLElement.scrollWidth` | node\_modules/typescript/lib/lib.dom.d.ts:10822 |
| <a id="shadowroot-1"></a> `shadowRoot` | `readonly` | `null` \| `ShadowRoot` | The `Element.shadowRoot` read-only property represents the shadow root hosted by the element. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/shadowRoot) | `CoreGridItemHTMLElement.shadowRoot` | node\_modules/typescript/lib/lib.dom.d.ts:10828 |
| <a id="slot-1"></a> `slot` | `public` | `string` | The **`slot`** property of the Element interface returns the name of the shadow DOM slot the element is inserted in. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/slot) | `CoreGridItemHTMLElement.slot` | node\_modules/typescript/lib/lib.dom.d.ts:10834 |
| <a id="tagname-1"></a> `tagName` | `readonly` | `string` | The **`tagName`** read-only property of the Element interface returns the tag name of the element on which it's called. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/tagName) | `CoreGridItemHTMLElement.tagName` | node\_modules/typescript/lib/lib.dom.d.ts:10840 |
| <a id="attributestylemap-1"></a> `attributeStyleMap` | `readonly` | `StylePropertyMap` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/attributeStyleMap) | `CoreGridItemHTMLElement.attributeStyleMap` | node\_modules/typescript/lib/lib.dom.d.ts:11117 |
| <a id="contenteditable-1"></a> `contentEditable` | `public` | `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/contentEditable) | `CoreGridItemHTMLElement.contentEditable` | node\_modules/typescript/lib/lib.dom.d.ts:11125 |
| <a id="enterkeyhint-1"></a> `enterKeyHint` | `public` | `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/enterKeyHint) | `CoreGridItemHTMLElement.enterKeyHint` | node\_modules/typescript/lib/lib.dom.d.ts:11127 |
| <a id="inputmode-1"></a> `inputMode` | `public` | `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/inputMode) | `CoreGridItemHTMLElement.inputMode` | node\_modules/typescript/lib/lib.dom.d.ts:11129 |
| <a id="iscontenteditable-1"></a> `isContentEditable` | `readonly` | `boolean` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/isContentEditable) | `CoreGridItemHTMLElement.isContentEditable` | node\_modules/typescript/lib/lib.dom.d.ts:11131 |
| <a id="onabort-1"></a> `onabort` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/abort_event) | `CoreGridItemHTMLElement.onabort` | node\_modules/typescript/lib/lib.dom.d.ts:12743 |
| <a id="onanimationcancel-1"></a> `onanimationcancel` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationcancel_event) | `CoreGridItemHTMLElement.onanimationcancel` | node\_modules/typescript/lib/lib.dom.d.ts:12745 |
| <a id="onanimationend-1"></a> `onanimationend` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationend_event) | `CoreGridItemHTMLElement.onanimationend` | node\_modules/typescript/lib/lib.dom.d.ts:12747 |
| <a id="onanimationiteration-1"></a> `onanimationiteration` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationiteration_event) | `CoreGridItemHTMLElement.onanimationiteration` | node\_modules/typescript/lib/lib.dom.d.ts:12749 |
| <a id="onanimationstart-1"></a> `onanimationstart` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationstart_event) | `CoreGridItemHTMLElement.onanimationstart` | node\_modules/typescript/lib/lib.dom.d.ts:12751 |
| <a id="onauxclick-1"></a> `onauxclick` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/auxclick_event) | `CoreGridItemHTMLElement.onauxclick` | node\_modules/typescript/lib/lib.dom.d.ts:12753 |
| <a id="onbeforeinput-1"></a> `onbeforeinput` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/beforeinput_event) | `CoreGridItemHTMLElement.onbeforeinput` | node\_modules/typescript/lib/lib.dom.d.ts:12755 |
| <a id="onbeforematch-1"></a> `onbeforematch` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/beforematch_event) | `CoreGridItemHTMLElement.onbeforematch` | node\_modules/typescript/lib/lib.dom.d.ts:12757 |
| <a id="onbeforetoggle-1"></a> `onbeforetoggle` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/beforetoggle_event) | `CoreGridItemHTMLElement.onbeforetoggle` | node\_modules/typescript/lib/lib.dom.d.ts:12759 |
| <a id="onblur-1"></a> `onblur` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/blur_event) | `CoreGridItemHTMLElement.onblur` | node\_modules/typescript/lib/lib.dom.d.ts:12761 |
| <a id="oncancel-1"></a> `oncancel` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLDialogElement/cancel_event) | `CoreGridItemHTMLElement.oncancel` | node\_modules/typescript/lib/lib.dom.d.ts:12763 |
| <a id="oncanplay-1"></a> `oncanplay` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/canplay_event) | `CoreGridItemHTMLElement.oncanplay` | node\_modules/typescript/lib/lib.dom.d.ts:12765 |
| <a id="oncanplaythrough-1"></a> `oncanplaythrough` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/canplaythrough_event) | `CoreGridItemHTMLElement.oncanplaythrough` | node\_modules/typescript/lib/lib.dom.d.ts:12767 |
| <a id="onchange-1"></a> `onchange` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/change_event) | `CoreGridItemHTMLElement.onchange` | node\_modules/typescript/lib/lib.dom.d.ts:12769 |
| <a id="onclick-1"></a> `onclick` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/click_event) | `CoreGridItemHTMLElement.onclick` | node\_modules/typescript/lib/lib.dom.d.ts:12771 |
| <a id="onclose-1"></a> `onclose` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLDialogElement/close_event) | `CoreGridItemHTMLElement.onclose` | node\_modules/typescript/lib/lib.dom.d.ts:12773 |
| <a id="oncontextlost-1"></a> `oncontextlost` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLCanvasElement/contextlost_event) | `CoreGridItemHTMLElement.oncontextlost` | node\_modules/typescript/lib/lib.dom.d.ts:12775 |
| <a id="oncontextmenu-1"></a> `oncontextmenu` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/contextmenu_event) | `CoreGridItemHTMLElement.oncontextmenu` | node\_modules/typescript/lib/lib.dom.d.ts:12777 |
| <a id="oncontextrestored-1"></a> `oncontextrestored` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLCanvasElement/contextrestored_event) | `CoreGridItemHTMLElement.oncontextrestored` | node\_modules/typescript/lib/lib.dom.d.ts:12779 |
| <a id="oncopy-1"></a> `oncopy` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/copy_event) | `CoreGridItemHTMLElement.oncopy` | node\_modules/typescript/lib/lib.dom.d.ts:12781 |
| <a id="oncuechange-1"></a> `oncuechange` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLTrackElement/cuechange_event) | `CoreGridItemHTMLElement.oncuechange` | node\_modules/typescript/lib/lib.dom.d.ts:12783 |
| <a id="oncut-1"></a> `oncut` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/cut_event) | `CoreGridItemHTMLElement.oncut` | node\_modules/typescript/lib/lib.dom.d.ts:12785 |
| <a id="ondblclick-1"></a> `ondblclick` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/dblclick_event) | `CoreGridItemHTMLElement.ondblclick` | node\_modules/typescript/lib/lib.dom.d.ts:12787 |
| <a id="ondrag-1"></a> `ondrag` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/drag_event) | `CoreGridItemHTMLElement.ondrag` | node\_modules/typescript/lib/lib.dom.d.ts:12789 |
| <a id="ondragend-1"></a> `ondragend` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dragend_event) | `CoreGridItemHTMLElement.ondragend` | node\_modules/typescript/lib/lib.dom.d.ts:12791 |
| <a id="ondragenter-1"></a> `ondragenter` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dragenter_event) | `CoreGridItemHTMLElement.ondragenter` | node\_modules/typescript/lib/lib.dom.d.ts:12793 |
| <a id="ondragleave-1"></a> `ondragleave` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dragleave_event) | `CoreGridItemHTMLElement.ondragleave` | node\_modules/typescript/lib/lib.dom.d.ts:12795 |
| <a id="ondragover-1"></a> `ondragover` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dragover_event) | `CoreGridItemHTMLElement.ondragover` | node\_modules/typescript/lib/lib.dom.d.ts:12797 |
| <a id="ondragstart-1"></a> `ondragstart` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dragstart_event) | `CoreGridItemHTMLElement.ondragstart` | node\_modules/typescript/lib/lib.dom.d.ts:12799 |
| <a id="ondrop-1"></a> `ondrop` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/drop_event) | `CoreGridItemHTMLElement.ondrop` | node\_modules/typescript/lib/lib.dom.d.ts:12801 |
| <a id="ondurationchange-1"></a> `ondurationchange` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/durationchange_event) | `CoreGridItemHTMLElement.ondurationchange` | node\_modules/typescript/lib/lib.dom.d.ts:12803 |
| <a id="onemptied-1"></a> `onemptied` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/emptied_event) | `CoreGridItemHTMLElement.onemptied` | node\_modules/typescript/lib/lib.dom.d.ts:12805 |
| <a id="onended-1"></a> `onended` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/ended_event) | `CoreGridItemHTMLElement.onended` | node\_modules/typescript/lib/lib.dom.d.ts:12807 |
| <a id="onerror-1"></a> `onerror` | `public` | `OnErrorEventHandler` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/error_event) | `CoreGridItemHTMLElement.onerror` | node\_modules/typescript/lib/lib.dom.d.ts:12809 |
| <a id="onfocus-1"></a> `onfocus` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/focus_event) | `CoreGridItemHTMLElement.onfocus` | node\_modules/typescript/lib/lib.dom.d.ts:12811 |
| <a id="onformdata-1"></a> `onformdata` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLFormElement/formdata_event) | `CoreGridItemHTMLElement.onformdata` | node\_modules/typescript/lib/lib.dom.d.ts:12813 |
| <a id="ongotpointercapture-1"></a> `ongotpointercapture` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/gotpointercapture_event) | `CoreGridItemHTMLElement.ongotpointercapture` | node\_modules/typescript/lib/lib.dom.d.ts:12815 |
| <a id="oninput-1"></a> `oninput` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/input_event) | `CoreGridItemHTMLElement.oninput` | node\_modules/typescript/lib/lib.dom.d.ts:12817 |
| <a id="oninvalid-1"></a> `oninvalid` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLInputElement/invalid_event) | `CoreGridItemHTMLElement.oninvalid` | node\_modules/typescript/lib/lib.dom.d.ts:12819 |
| <a id="onkeydown-1"></a> `onkeydown` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/keydown_event) | `CoreGridItemHTMLElement.onkeydown` | node\_modules/typescript/lib/lib.dom.d.ts:12821 |
| <a id="onkeypress-1"></a> ~~`onkeypress`~~ | `public` | `null` \| (`this`, `ev`) => `any` | **Deprecated** [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/keypress_event) | `CoreGridItemHTMLElement.onkeypress` | node\_modules/typescript/lib/lib.dom.d.ts:12827 |
| <a id="onkeyup-1"></a> `onkeyup` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/keyup_event) | `CoreGridItemHTMLElement.onkeyup` | node\_modules/typescript/lib/lib.dom.d.ts:12829 |
| <a id="onload-1"></a> `onload` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/load_event) | `CoreGridItemHTMLElement.onload` | node\_modules/typescript/lib/lib.dom.d.ts:12831 |
| <a id="onloadeddata-1"></a> `onloadeddata` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/loadeddata_event) | `CoreGridItemHTMLElement.onloadeddata` | node\_modules/typescript/lib/lib.dom.d.ts:12833 |
| <a id="onloadedmetadata-1"></a> `onloadedmetadata` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/loadedmetadata_event) | `CoreGridItemHTMLElement.onloadedmetadata` | node\_modules/typescript/lib/lib.dom.d.ts:12835 |
| <a id="onloadstart-1"></a> `onloadstart` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/loadstart_event) | `CoreGridItemHTMLElement.onloadstart` | node\_modules/typescript/lib/lib.dom.d.ts:12837 |
| <a id="onlostpointercapture-1"></a> `onlostpointercapture` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/lostpointercapture_event) | `CoreGridItemHTMLElement.onlostpointercapture` | node\_modules/typescript/lib/lib.dom.d.ts:12839 |
| <a id="onmousedown-1"></a> `onmousedown` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mousedown_event) | `CoreGridItemHTMLElement.onmousedown` | node\_modules/typescript/lib/lib.dom.d.ts:12841 |
| <a id="onmouseenter-1"></a> `onmouseenter` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mouseenter_event) | `CoreGridItemHTMLElement.onmouseenter` | node\_modules/typescript/lib/lib.dom.d.ts:12843 |
| <a id="onmouseleave-1"></a> `onmouseleave` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mouseleave_event) | `CoreGridItemHTMLElement.onmouseleave` | node\_modules/typescript/lib/lib.dom.d.ts:12845 |
| <a id="onmousemove-1"></a> `onmousemove` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mousemove_event) | `CoreGridItemHTMLElement.onmousemove` | node\_modules/typescript/lib/lib.dom.d.ts:12847 |
| <a id="onmouseout-1"></a> `onmouseout` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mouseout_event) | `CoreGridItemHTMLElement.onmouseout` | node\_modules/typescript/lib/lib.dom.d.ts:12849 |
| <a id="onmouseover-1"></a> `onmouseover` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mouseover_event) | `CoreGridItemHTMLElement.onmouseover` | node\_modules/typescript/lib/lib.dom.d.ts:12851 |
| <a id="onmouseup-1"></a> `onmouseup` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/mouseup_event) | `CoreGridItemHTMLElement.onmouseup` | node\_modules/typescript/lib/lib.dom.d.ts:12853 |
| <a id="onpaste-1"></a> `onpaste` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/paste_event) | `CoreGridItemHTMLElement.onpaste` | node\_modules/typescript/lib/lib.dom.d.ts:12855 |
| <a id="onpause-1"></a> `onpause` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/pause_event) | `CoreGridItemHTMLElement.onpause` | node\_modules/typescript/lib/lib.dom.d.ts:12857 |
| <a id="onplay-1"></a> `onplay` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/play_event) | `CoreGridItemHTMLElement.onplay` | node\_modules/typescript/lib/lib.dom.d.ts:12859 |
| <a id="onplaying-1"></a> `onplaying` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/playing_event) | `CoreGridItemHTMLElement.onplaying` | node\_modules/typescript/lib/lib.dom.d.ts:12861 |
| <a id="onpointercancel-1"></a> `onpointercancel` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointercancel_event) | `CoreGridItemHTMLElement.onpointercancel` | node\_modules/typescript/lib/lib.dom.d.ts:12863 |
| <a id="onpointerdown-1"></a> `onpointerdown` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerdown_event) | `CoreGridItemHTMLElement.onpointerdown` | node\_modules/typescript/lib/lib.dom.d.ts:12865 |
| <a id="onpointerenter-1"></a> `onpointerenter` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerenter_event) | `CoreGridItemHTMLElement.onpointerenter` | node\_modules/typescript/lib/lib.dom.d.ts:12867 |
| <a id="onpointerleave-1"></a> `onpointerleave` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerleave_event) | `CoreGridItemHTMLElement.onpointerleave` | node\_modules/typescript/lib/lib.dom.d.ts:12869 |
| <a id="onpointermove-1"></a> `onpointermove` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointermove_event) | `CoreGridItemHTMLElement.onpointermove` | node\_modules/typescript/lib/lib.dom.d.ts:12871 |
| <a id="onpointerout-1"></a> `onpointerout` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerout_event) | `CoreGridItemHTMLElement.onpointerout` | node\_modules/typescript/lib/lib.dom.d.ts:12873 |
| <a id="onpointerover-1"></a> `onpointerover` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerover_event) | `CoreGridItemHTMLElement.onpointerover` | node\_modules/typescript/lib/lib.dom.d.ts:12875 |
| <a id="onpointerrawupdate-1"></a> `onpointerrawupdate` | `public` | `null` \| (`this`, `ev`) => `any` | Available only in secure contexts. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerrawupdate_event) | `CoreGridItemHTMLElement.onpointerrawupdate` | node\_modules/typescript/lib/lib.dom.d.ts:12881 |
| <a id="onpointerup-1"></a> `onpointerup` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/pointerup_event) | `CoreGridItemHTMLElement.onpointerup` | node\_modules/typescript/lib/lib.dom.d.ts:12883 |
| <a id="onprogress-1"></a> `onprogress` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/progress_event) | `CoreGridItemHTMLElement.onprogress` | node\_modules/typescript/lib/lib.dom.d.ts:12885 |
| <a id="onratechange-1"></a> `onratechange` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/ratechange_event) | `CoreGridItemHTMLElement.onratechange` | node\_modules/typescript/lib/lib.dom.d.ts:12887 |
| <a id="onreset-1"></a> `onreset` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLFormElement/reset_event) | `CoreGridItemHTMLElement.onreset` | node\_modules/typescript/lib/lib.dom.d.ts:12889 |
| <a id="onresize-1"></a> `onresize` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLVideoElement/resize_event) | `CoreGridItemHTMLElement.onresize` | node\_modules/typescript/lib/lib.dom.d.ts:12891 |
| <a id="onscroll-1"></a> `onscroll` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/scroll_event) | `CoreGridItemHTMLElement.onscroll` | node\_modules/typescript/lib/lib.dom.d.ts:12893 |
| <a id="onscrollend-1"></a> `onscrollend` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/scrollend_event) | `CoreGridItemHTMLElement.onscrollend` | node\_modules/typescript/lib/lib.dom.d.ts:12895 |
| <a id="onsecuritypolicyviolation-1"></a> `onsecuritypolicyviolation` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/securitypolicyviolation_event) | `CoreGridItemHTMLElement.onsecuritypolicyviolation` | node\_modules/typescript/lib/lib.dom.d.ts:12897 |
| <a id="onseeked-1"></a> `onseeked` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/seeked_event) | `CoreGridItemHTMLElement.onseeked` | node\_modules/typescript/lib/lib.dom.d.ts:12899 |
| <a id="onseeking-1"></a> `onseeking` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/seeking_event) | `CoreGridItemHTMLElement.onseeking` | node\_modules/typescript/lib/lib.dom.d.ts:12901 |
| <a id="onselect-1"></a> `onselect` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLInputElement/select_event) | `CoreGridItemHTMLElement.onselect` | node\_modules/typescript/lib/lib.dom.d.ts:12903 |
| <a id="onselectionchange-1"></a> `onselectionchange` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/selectionchange_event) | `CoreGridItemHTMLElement.onselectionchange` | node\_modules/typescript/lib/lib.dom.d.ts:12905 |
| <a id="onselectstart-1"></a> `onselectstart` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/selectstart_event) | `CoreGridItemHTMLElement.onselectstart` | node\_modules/typescript/lib/lib.dom.d.ts:12907 |
| <a id="onslotchange-1"></a> `onslotchange` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLSlotElement/slotchange_event) | `CoreGridItemHTMLElement.onslotchange` | node\_modules/typescript/lib/lib.dom.d.ts:12909 |
| <a id="onstalled-1"></a> `onstalled` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/stalled_event) | `CoreGridItemHTMLElement.onstalled` | node\_modules/typescript/lib/lib.dom.d.ts:12911 |
| <a id="onsubmit-1"></a> `onsubmit` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLFormElement/submit_event) | `CoreGridItemHTMLElement.onsubmit` | node\_modules/typescript/lib/lib.dom.d.ts:12913 |
| <a id="onsuspend-1"></a> `onsuspend` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/suspend_event) | `CoreGridItemHTMLElement.onsuspend` | node\_modules/typescript/lib/lib.dom.d.ts:12915 |
| <a id="ontimeupdate-1"></a> `ontimeupdate` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/timeupdate_event) | `CoreGridItemHTMLElement.ontimeupdate` | node\_modules/typescript/lib/lib.dom.d.ts:12917 |
| <a id="ontoggle-1"></a> `ontoggle` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/toggle_event) | `CoreGridItemHTMLElement.ontoggle` | node\_modules/typescript/lib/lib.dom.d.ts:12919 |
| <a id="ontouchcancel-1"></a> `ontouchcancel?` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/touchcancel_event) | `CoreGridItemHTMLElement.ontouchcancel` | node\_modules/typescript/lib/lib.dom.d.ts:12921 |
| <a id="ontouchend-1"></a> `ontouchend?` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/touchend_event) | `CoreGridItemHTMLElement.ontouchend` | node\_modules/typescript/lib/lib.dom.d.ts:12923 |
| <a id="ontouchmove-1"></a> `ontouchmove?` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/touchmove_event) | `CoreGridItemHTMLElement.ontouchmove` | node\_modules/typescript/lib/lib.dom.d.ts:12925 |
| <a id="ontouchstart-1"></a> `ontouchstart?` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/touchstart_event) | `CoreGridItemHTMLElement.ontouchstart` | node\_modules/typescript/lib/lib.dom.d.ts:12927 |
| <a id="ontransitioncancel-1"></a> `ontransitioncancel` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/transitioncancel_event) | `CoreGridItemHTMLElement.ontransitioncancel` | node\_modules/typescript/lib/lib.dom.d.ts:12929 |
| <a id="ontransitionend-1"></a> `ontransitionend` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/transitionend_event) | `CoreGridItemHTMLElement.ontransitionend` | node\_modules/typescript/lib/lib.dom.d.ts:12931 |
| <a id="ontransitionrun-1"></a> `ontransitionrun` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/transitionrun_event) | `CoreGridItemHTMLElement.ontransitionrun` | node\_modules/typescript/lib/lib.dom.d.ts:12933 |
| <a id="ontransitionstart-1"></a> `ontransitionstart` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/transitionstart_event) | `CoreGridItemHTMLElement.ontransitionstart` | node\_modules/typescript/lib/lib.dom.d.ts:12935 |
| <a id="onvolumechange-1"></a> `onvolumechange` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/volumechange_event) | `CoreGridItemHTMLElement.onvolumechange` | node\_modules/typescript/lib/lib.dom.d.ts:12937 |
| <a id="onwaiting-1"></a> `onwaiting` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLMediaElement/waiting_event) | `CoreGridItemHTMLElement.onwaiting` | node\_modules/typescript/lib/lib.dom.d.ts:12939 |
| <a id="onwebkitanimationend-1"></a> ~~`onwebkitanimationend`~~ | `public` | `null` \| (`this`, `ev`) => `any` | **Deprecated** This is a legacy alias of `onanimationend`. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationend_event) | `CoreGridItemHTMLElement.onwebkitanimationend` | node\_modules/typescript/lib/lib.dom.d.ts:12945 |
| <a id="onwebkitanimationiteration-1"></a> ~~`onwebkitanimationiteration`~~ | `public` | `null` \| (`this`, `ev`) => `any` | **Deprecated** This is a legacy alias of `onanimationiteration`. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationiteration_event) | `CoreGridItemHTMLElement.onwebkitanimationiteration` | node\_modules/typescript/lib/lib.dom.d.ts:12951 |
| <a id="onwebkitanimationstart-1"></a> ~~`onwebkitanimationstart`~~ | `public` | `null` \| (`this`, `ev`) => `any` | **Deprecated** This is a legacy alias of `onanimationstart`. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/animationstart_event) | `CoreGridItemHTMLElement.onwebkitanimationstart` | node\_modules/typescript/lib/lib.dom.d.ts:12957 |
| <a id="onwebkittransitionend-1"></a> ~~`onwebkittransitionend`~~ | `public` | `null` \| (`this`, `ev`) => `any` | **Deprecated** This is a legacy alias of `ontransitionend`. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/transitionend_event) | `CoreGridItemHTMLElement.onwebkittransitionend` | node\_modules/typescript/lib/lib.dom.d.ts:12963 |
| <a id="onwheel-1"></a> `onwheel` | `public` | `null` \| (`this`, `ev`) => `any` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/wheel_event) | `CoreGridItemHTMLElement.onwheel` | node\_modules/typescript/lib/lib.dom.d.ts:12965 |
| <a id="accesskey-1"></a> `accessKey` | `public` | `string` | The **`HTMLElement.accessKey`** property sets the keystroke which a user can press to jump to a given element. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/accessKey) | `CoreGridItemHTMLElement.accessKey` | node\_modules/typescript/lib/lib.dom.d.ts:13688 |
| <a id="accesskeylabel-1"></a> `accessKeyLabel` | `readonly` | `string` | The **`HTMLElement.accessKeyLabel`** read-only property returns a string containing the element's browser-assigned access key (if any); otherwise it returns an empty string. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/accessKeyLabel) | `CoreGridItemHTMLElement.accessKeyLabel` | node\_modules/typescript/lib/lib.dom.d.ts:13694 |
| <a id="autocapitalize-1"></a> `autocapitalize` | `public` | `string` | The **`autocapitalize`** property of the HTMLElement interface represents the element's capitalization behavior for user input. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/autocapitalize) | `CoreGridItemHTMLElement.autocapitalize` | node\_modules/typescript/lib/lib.dom.d.ts:13700 |
| <a id="autocorrect-1"></a> `autocorrect` | `public` | `boolean` | The **`autocorrect`** property of the HTMLElement interface controls whether or not autocorrection of editable text is enabled for spelling and/or punctuation errors. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/autocorrect) | `CoreGridItemHTMLElement.autocorrect` | node\_modules/typescript/lib/lib.dom.d.ts:13706 |
| <a id="dir-1"></a> `dir` | `public` | `string` | The **`HTMLElement.dir`** property indicates the text writing directionality of the content of the current element. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dir) | `CoreGridItemHTMLElement.dir` | node\_modules/typescript/lib/lib.dom.d.ts:13712 |
| <a id="draggable-1"></a> `draggable` | `public` | `boolean` | The **`draggable`** property of the HTMLElement interface gets and sets a Boolean primitive indicating if the element is draggable. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/draggable) | `CoreGridItemHTMLElement.draggable` | node\_modules/typescript/lib/lib.dom.d.ts:13718 |
| <a id="hidden-1"></a> `hidden` | `public` | `boolean` | The HTMLElement property **`hidden`** reflects the value of the element's `hidden` attribute. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/hidden) | `CoreGridItemHTMLElement.hidden` | node\_modules/typescript/lib/lib.dom.d.ts:13724 |
| <a id="inert-1"></a> `inert` | `public` | `boolean` | The HTMLElement property **`inert`** reflects the value of the element's `inert` attribute. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/inert) | `CoreGridItemHTMLElement.inert` | node\_modules/typescript/lib/lib.dom.d.ts:13730 |
| <a id="innertext-1"></a> `innerText` | `public` | `string` | The **`innerText`** property of the HTMLElement interface represents the rendered text content of a node and its descendants. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/innerText) | `CoreGridItemHTMLElement.innerText` | node\_modules/typescript/lib/lib.dom.d.ts:13736 |
| <a id="lang-1"></a> `lang` | `public` | `string` | The **`lang`** property of the HTMLElement interface indicates the base language of an element's attribute values and text content, in the form of a MISSING: RFC(5646, 'BCP 47 language identifier tag')]. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/lang) | `CoreGridItemHTMLElement.lang` | node\_modules/typescript/lib/lib.dom.d.ts:13742 |
| <a id="offsetheight-1"></a> `offsetHeight` | `readonly` | `number` | The **`offsetHeight`** read-only property of the HTMLElement interface returns the height of an element, including vertical padding and borders, as an integer. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/offsetHeight) | `CoreGridItemHTMLElement.offsetHeight` | node\_modules/typescript/lib/lib.dom.d.ts:13748 |
| <a id="offsetleft-1"></a> `offsetLeft` | `readonly` | `number` | The **`offsetLeft`** read-only property of the HTMLElement interface returns the number of pixels that the _upper left corner_ of the current element is offset to the left within the HTMLElement.offsetParent node. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/offsetLeft) | `CoreGridItemHTMLElement.offsetLeft` | node\_modules/typescript/lib/lib.dom.d.ts:13754 |
| <a id="offsetparent-1"></a> `offsetParent` | `readonly` | `null` \| `Element` | The **`HTMLElement.offsetParent`** read-only property returns a reference to the element which is the closest (nearest in the containment hierarchy) positioned ancestor element. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/offsetParent) | `CoreGridItemHTMLElement.offsetParent` | node\_modules/typescript/lib/lib.dom.d.ts:13760 |
| <a id="offsettop-1"></a> `offsetTop` | `readonly` | `number` | The **`offsetTop`** read-only property of the HTMLElement interface returns the distance from the outer border of the current element (including its margin) to the top padding edge of the HTMLelement.offsetParent, the _closest positioned_ ancestor element. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/offsetTop) | `CoreGridItemHTMLElement.offsetTop` | node\_modules/typescript/lib/lib.dom.d.ts:13766 |
| <a id="offsetwidth-1"></a> `offsetWidth` | `readonly` | `number` | The **`offsetWidth`** read-only property of the HTMLElement interface returns the layout width of an element as an integer. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/offsetWidth) | `CoreGridItemHTMLElement.offsetWidth` | node\_modules/typescript/lib/lib.dom.d.ts:13772 |
| <a id="outertext-1"></a> `outerText` | `public` | `string` | The **`outerText`** property of the HTMLElement interface returns the same value as HTMLElement.innerText. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/outerText) | `CoreGridItemHTMLElement.outerText` | node\_modules/typescript/lib/lib.dom.d.ts:13778 |
| <a id="popover-1"></a> `popover` | `public` | `null` \| `string` | The **`popover`** property of the HTMLElement interface gets and sets an element's popover state via JavaScript (`'auto'`, `'hint'`, or `'manual'`), and can be used for feature detection. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/popover) | `CoreGridItemHTMLElement.popover` | node\_modules/typescript/lib/lib.dom.d.ts:13784 |
| <a id="spellcheck-1"></a> `spellcheck` | `public` | `boolean` | The **`spellcheck`** property of the HTMLElement interface represents a boolean value that controls the spell-checking hint. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/spellcheck) | `CoreGridItemHTMLElement.spellcheck` | node\_modules/typescript/lib/lib.dom.d.ts:13790 |
| <a id="title-1"></a> `title` | `public` | `string` | The **`HTMLElement.title`** property represents the title of the element: the text usually displayed in a 'tooltip' popup when the mouse is over the node. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/title) | `CoreGridItemHTMLElement.title` | node\_modules/typescript/lib/lib.dom.d.ts:13796 |
| <a id="translate-1"></a> `translate` | `public` | `boolean` | The **`translate`** property of the HTMLElement interface indicates whether an element's attribute values and the values of its Text node children are to be translated when the page is localized, or whether to leave them unchanged. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/translate) | `CoreGridItemHTMLElement.translate` | node\_modules/typescript/lib/lib.dom.d.ts:13802 |
| <a id="writingsuggestions-1"></a> `writingSuggestions` | `public` | `string` | The **`writingSuggestions`** property of the HTMLElement interface is a string indicating if browser-provided writing suggestions should be enabled under the scope of the element or not. [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/writingSuggestions) | `CoreGridItemHTMLElement.writingSuggestions` | node\_modules/typescript/lib/lib.dom.d.ts:13808 |
| <a id="autofocus-1"></a> `autofocus` | `public` | `boolean` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/autofocus) | `CoreGridItemHTMLElement.autofocus` | node\_modules/typescript/lib/lib.dom.d.ts:16065 |
| <a id="dataset-1"></a> `dataset` | `readonly` | `DOMStringMap` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/dataset) | `CoreGridItemHTMLElement.dataset` | node\_modules/typescript/lib/lib.dom.d.ts:16067 |
| <a id="nonce-1"></a> `nonce?` | `public` | `string` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/nonce) | `CoreGridItemHTMLElement.nonce` | node\_modules/typescript/lib/lib.dom.d.ts:16069 |
| <a id="tabindex-1"></a> `tabIndex` | `public` | `number` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/HTMLElement/tabIndex) | `CoreGridItemHTMLElement.tabIndex` | node\_modules/typescript/lib/lib.dom.d.ts:16071 |
| <a id="baseuri-1"></a> `baseURI` | `readonly` | `string` | The read-only **`baseURI`** property of the Node interface returns the absolute base URL of the document containing the node. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/baseURI) | `CoreGridItemHTMLElement.baseURI` | node\_modules/typescript/lib/lib.dom.d.ts:21664 |
| <a id="childnodes-1"></a> `childNodes` | `readonly` | `NodeListOf`\<`ChildNode`\> | The read-only **`childNodes`** property of the Node interface returns a live the first child node is assigned index `0`. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/childNodes) | `CoreGridItemHTMLElement.childNodes` | node\_modules/typescript/lib/lib.dom.d.ts:21670 |
| <a id="firstchild-1"></a> `firstChild` | `readonly` | `null` \| `ChildNode` | The read-only **`firstChild`** property of the Node interface returns the node's first child in the tree, or `null` if the node has no children. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/firstChild) | `CoreGridItemHTMLElement.firstChild` | node\_modules/typescript/lib/lib.dom.d.ts:21676 |
| <a id="isconnected-1"></a> `isConnected` | `readonly` | `boolean` | The read-only **`isConnected`** property of the Node interface returns a boolean indicating whether the node is connected (directly or indirectly) to a Document object. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/isConnected) | `CoreGridItemHTMLElement.isConnected` | node\_modules/typescript/lib/lib.dom.d.ts:21682 |
| <a id="lastchild-1"></a> `lastChild` | `readonly` | `null` \| `ChildNode` | The read-only **`lastChild`** property of the Node interface returns the last child of the node, or `null` if there are no child nodes. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/lastChild) | `CoreGridItemHTMLElement.lastChild` | node\_modules/typescript/lib/lib.dom.d.ts:21688 |
| <a id="nextsibling-1"></a> `nextSibling` | `readonly` | `null` \| `ChildNode` | The read-only **`nextSibling`** property of the Node interface returns the node immediately following the specified one in their parent's Node.childNodes, or returns `null` if the specified node is the last child in the parent element. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/nextSibling) | `CoreGridItemHTMLElement.nextSibling` | node\_modules/typescript/lib/lib.dom.d.ts:21694 |
| <a id="nodename-1"></a> `nodeName` | `readonly` | `string` | The read-only **`nodeName`** property of Node returns the name of the current node as a string. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/nodeName) | `CoreGridItemHTMLElement.nodeName` | node\_modules/typescript/lib/lib.dom.d.ts:21700 |
| <a id="nodetype-1"></a> `nodeType` | `readonly` | `number` | The read-only **`nodeType`** property of a Node interface is an integer that identifies what the node is. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/nodeType) | `CoreGridItemHTMLElement.nodeType` | node\_modules/typescript/lib/lib.dom.d.ts:21706 |
| <a id="nodevalue-1"></a> `nodeValue` | `public` | `null` \| `string` | The **`nodeValue`** property of the Node interface returns or sets the value of the current node. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/nodeValue) | `CoreGridItemHTMLElement.nodeValue` | node\_modules/typescript/lib/lib.dom.d.ts:21712 |
| <a id="parentelement-1"></a> `parentElement` | `readonly` | `null` \| `HTMLElement` | The read-only **`parentElement`** property of Node interface returns the DOM node's parent Element, or `null` if the node either has no parent, or its parent isn't a DOM Element. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/parentElement) | `CoreGridItemHTMLElement.parentElement` | node\_modules/typescript/lib/lib.dom.d.ts:21724 |
| <a id="parentnode-1"></a> `parentNode` | `readonly` | `null` \| `ParentNode` | The read-only **`parentNode`** property of the Node interface returns the parent of the specified node in the DOM tree. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/parentNode) | `CoreGridItemHTMLElement.parentNode` | node\_modules/typescript/lib/lib.dom.d.ts:21730 |
| <a id="previoussibling-1"></a> `previousSibling` | `readonly` | `null` \| `ChildNode` | The read-only **`previousSibling`** property of the Node interface returns the node immediately preceding the specified one in its parent's or `null` if the specified node is the first in that list. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Node/previousSibling) | `CoreGridItemHTMLElement.previousSibling` | node\_modules/typescript/lib/lib.dom.d.ts:21736 |
| <a id="element_node-1"></a> `ELEMENT_NODE` | `readonly` | `1` | node is an element. | `CoreGridItemHTMLElement.ELEMENT_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21834 |
| <a id="attribute_node-1"></a> `ATTRIBUTE_NODE` | `readonly` | `2` | - | `CoreGridItemHTMLElement.ATTRIBUTE_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21835 |
| <a id="text_node-1"></a> `TEXT_NODE` | `readonly` | `3` | node is a Text node. | `CoreGridItemHTMLElement.TEXT_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21837 |
| <a id="cdata_section_node-1"></a> `CDATA_SECTION_NODE` | `readonly` | `4` | node is a CDATASection node. | `CoreGridItemHTMLElement.CDATA_SECTION_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21839 |
| <a id="entity_reference_node-1"></a> `ENTITY_REFERENCE_NODE` | `readonly` | `5` | - | `CoreGridItemHTMLElement.ENTITY_REFERENCE_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21840 |
| <a id="entity_node-1"></a> `ENTITY_NODE` | `readonly` | `6` | - | `CoreGridItemHTMLElement.ENTITY_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21841 |
| <a id="processing_instruction_node-1"></a> `PROCESSING_INSTRUCTION_NODE` | `readonly` | `7` | node is a ProcessingInstruction node. | `CoreGridItemHTMLElement.PROCESSING_INSTRUCTION_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21843 |
| <a id="comment_node-1"></a> `COMMENT_NODE` | `readonly` | `8` | node is a Comment node. | `CoreGridItemHTMLElement.COMMENT_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21845 |
| <a id="document_node-1"></a> `DOCUMENT_NODE` | `readonly` | `9` | node is a document. | `CoreGridItemHTMLElement.DOCUMENT_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21847 |
| <a id="document_type_node-1"></a> `DOCUMENT_TYPE_NODE` | `readonly` | `10` | node is a doctype. | `CoreGridItemHTMLElement.DOCUMENT_TYPE_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21849 |
| <a id="document_fragment_node-1"></a> `DOCUMENT_FRAGMENT_NODE` | `readonly` | `11` | node is a DocumentFragment node. | `CoreGridItemHTMLElement.DOCUMENT_FRAGMENT_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21851 |
| <a id="notation_node-1"></a> `NOTATION_NODE` | `readonly` | `12` | - | `CoreGridItemHTMLElement.NOTATION_NODE` | node\_modules/typescript/lib/lib.dom.d.ts:21852 |
| <a id="document_position_disconnected-1"></a> `DOCUMENT_POSITION_DISCONNECTED` | `readonly` | `1` | Set when node and other are not in the same tree. | `CoreGridItemHTMLElement.DOCUMENT_POSITION_DISCONNECTED` | node\_modules/typescript/lib/lib.dom.d.ts:21854 |
| <a id="document_position_preceding-1"></a> `DOCUMENT_POSITION_PRECEDING` | `readonly` | `2` | Set when other is preceding node. | `CoreGridItemHTMLElement.DOCUMENT_POSITION_PRECEDING` | node\_modules/typescript/lib/lib.dom.d.ts:21856 |
| <a id="document_position_following-1"></a> `DOCUMENT_POSITION_FOLLOWING` | `readonly` | `4` | Set when other is following node. | `CoreGridItemHTMLElement.DOCUMENT_POSITION_FOLLOWING` | node\_modules/typescript/lib/lib.dom.d.ts:21858 |
| <a id="document_position_contains-1"></a> `DOCUMENT_POSITION_CONTAINS` | `readonly` | `8` | Set when other is an ancestor of node. | `CoreGridItemHTMLElement.DOCUMENT_POSITION_CONTAINS` | node\_modules/typescript/lib/lib.dom.d.ts:21860 |
| <a id="document_position_contained_by-1"></a> `DOCUMENT_POSITION_CONTAINED_BY` | `readonly` | `16` | Set when other is a descendant of node. | `CoreGridItemHTMLElement.DOCUMENT_POSITION_CONTAINED_BY` | node\_modules/typescript/lib/lib.dom.d.ts:21862 |
| <a id="document_position_implementation_specific-1"></a> `DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC` | `readonly` | `32` | - | `CoreGridItemHTMLElement.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC` | node\_modules/typescript/lib/lib.dom.d.ts:21863 |
| <a id="nextelementsibling-1"></a> `nextElementSibling` | `readonly` | `null` \| `Element` | Returns the first following sibling that is an element, and null otherwise. [MDN Reference](https://developer.mozilla.org/docs/Web/API/CharacterData/nextElementSibling) | `CoreGridItemHTMLElement.nextElementSibling` | node\_modules/typescript/lib/lib.dom.d.ts:22003 |
| <a id="previouselementsibling-1"></a> `previousElementSibling` | `readonly` | `null` \| `Element` | Returns the first preceding sibling that is an element, and null otherwise. [MDN Reference](https://developer.mozilla.org/docs/Web/API/CharacterData/previousElementSibling) | `CoreGridItemHTMLElement.previousElementSibling` | node\_modules/typescript/lib/lib.dom.d.ts:22009 |
| <a id="childelementcount-1"></a> `childElementCount` | `readonly` | `number` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/childElementCount) | `CoreGridItemHTMLElement.childElementCount` | node\_modules/typescript/lib/lib.dom.d.ts:22668 |
| <a id="children-2"></a> `children` | `readonly` | `HTMLCollection` | Returns the child elements. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/children) | `CoreGridItemHTMLElement.children` | node\_modules/typescript/lib/lib.dom.d.ts:22674 |
| <a id="firstelementchild-1"></a> `firstElementChild` | `readonly` | `null` \| `Element` | Returns the first child that is an element, and null otherwise. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/firstElementChild) | `CoreGridItemHTMLElement.firstElementChild` | node\_modules/typescript/lib/lib.dom.d.ts:22680 |
| <a id="lastelementchild-1"></a> `lastElementChild` | `readonly` | `null` \| `Element` | Returns the last child that is an element, and null otherwise. [MDN Reference](https://developer.mozilla.org/docs/Web/API/Document/lastElementChild) | `CoreGridItemHTMLElement.lastElementChild` | node\_modules/typescript/lib/lib.dom.d.ts:22686 |
| <a id="assignedslot-1"></a> `assignedSlot` | `readonly` | `null` \| `HTMLSlotElement` | [MDN Reference](https://developer.mozilla.org/docs/Web/API/Element/assignedSlot) | `CoreGridItemHTMLElement.assignedSlot` | node\_modules/typescript/lib/lib.dom.d.ts:30826 |

## Type Aliases

### GridStackWidgetProps

```ts
type GridStackWidgetProps = Record<string, unknown>;
```

Defined in: [react/projects/lib/src/types.ts:35](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/types.ts#L35)
