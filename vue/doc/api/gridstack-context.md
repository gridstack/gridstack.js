# gridstack-context

## Interfaces

### GsContext

Defined in: [vue/projects/lib/src/gridstack-context.ts:6](https://github.com/adumesny/gridstack.js/blob/master/vue/projects/lib/src/gridstack-context.ts#L6)

#### Methods

##### findNode()

```ts
findNode(id): GridStackNode;
```

Defined in: [vue/projects/lib/src/gridstack-context.ts:12](https://github.com/adumesny/gridstack.js/blob/master/vue/projects/lib/src/gridstack-context.ts#L12)

live node of an item this grid created, even after it was dragged to another grid or a sub-grid

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `id` | `string` |

###### Returns

[`GridStackNode`](types.md#gridstacknode)

##### registerWidgetSerializer()

```ts
registerWidgetSerializer(
   id, 
   serialize, 
   deserialize?): () => void;
```

Defined in: [vue/projects/lib/src/gridstack-context.ts:13](https://github.com/adumesny/gridstack.js/blob/master/vue/projects/lib/src/gridstack-context.ts#L13)

###### Parameters

| Parameter | Type |
| ------ | ------ |
| `id` | `string` |
| `serialize` | () => `Record`\<`string`, `unknown`\> |
| `deserialize?` | (`data`) => `void` |

###### Returns

```ts
(): void;
```

###### Returns

`void`

#### Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="grid"></a> `grid` | `GridStack` | Raw GridStack instance — NOT a Vue ref (GS proxies break internals). | [vue/projects/lib/src/gridstack-context.ts:8](https://github.com/adumesny/gridstack.js/blob/master/vue/projects/lib/src/gridstack-context.ts#L8) |
| <a id="layoutversion"></a> `layoutVersion` | `Ref`\<`number`\> | Bumped after GS-driven layout changes so descendants can re-sync. | [vue/projects/lib/src/gridstack-context.ts:10](https://github.com/adumesny/gridstack.js/blob/master/vue/projects/lib/src/gridstack-context.ts#L10) |

***

### GsItemContext

Defined in: [vue/projects/lib/src/gridstack-context.ts:20](https://github.com/adumesny/gridstack.js/blob/master/vue/projects/lib/src/gridstack-context.ts#L20)

#### Properties

| Property | Type | Defined in |
| ------ | ------ | ------ |
| <a id="id"></a> `id` | `string` | [vue/projects/lib/src/gridstack-context.ts:21](https://github.com/adumesny/gridstack.js/blob/master/vue/projects/lib/src/gridstack-context.ts#L21) |
| <a id="registerserializer"></a> `registerSerializer?` | (`serialize`, `deserialize?`) => () => `void` | [vue/projects/lib/src/gridstack-context.ts:22](https://github.com/adumesny/gridstack.js/blob/master/vue/projects/lib/src/gridstack-context.ts#L22) |

## Variables

### GS\_CONTEXT\_KEY

```ts
const GS_CONTEXT_KEY: InjectionKey<GsContext>;
```

Defined in: [vue/projects/lib/src/gridstack-context.ts:28](https://github.com/adumesny/gridstack.js/blob/master/vue/projects/lib/src/gridstack-context.ts#L28)

***

### GS\_ITEM\_CONTEXT\_KEY

```ts
const GS_ITEM_CONTEXT_KEY: InjectionKey<GsItemContext>;
```

Defined in: [vue/projects/lib/src/gridstack-context.ts:29](https://github.com/adumesny/gridstack.js/blob/master/vue/projects/lib/src/gridstack-context.ts#L29)

## Functions

### useGsContext()

```ts
function useGsContext(): GsContext;
```

Defined in: [vue/projects/lib/src/gridstack-context.ts:31](https://github.com/adumesny/gridstack.js/blob/master/vue/projects/lib/src/gridstack-context.ts#L31)

#### Returns

[`GsContext`](#gscontext)

***

### useGsItemContext()

```ts
function useGsItemContext(): GsItemContext;
```

Defined in: [vue/projects/lib/src/gridstack-context.ts:37](https://github.com/adumesny/gridstack.js/blob/master/vue/projects/lib/src/gridstack-context.ts#L37)

#### Returns

[`GsItemContext`](#gsitemcontext)
