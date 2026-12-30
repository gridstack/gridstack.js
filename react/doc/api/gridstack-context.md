# gridstack-context

## Interfaces

### GridStackContextValue

Defined in: [react/projects/lib/src/gridstack-context.tsx:5](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/gridstack-context.tsx#L5)

#### Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="grid"></a> `grid` | `null` \| `GridStack` | - | [react/projects/lib/src/gridstack-context.tsx:6](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/gridstack-context.tsx#L6) |
| <a id="layoutversion"></a> `layoutVersion` | `number` | Bumped after GS-driven structural changes (add/remove) so portal containers re-sync. | [react/projects/lib/src/gridstack-context.tsx:8](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/gridstack-context.tsx#L8) |

## Variables

### GridStackContext

```ts
const GridStackContext: Context<null | GridStackContextValue>;
```

Defined in: [react/projects/lib/src/gridstack-context.tsx:19](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/gridstack-context.tsx#L19)

## Functions

### useGridStackContextValue()

```ts
function useGridStackContextValue(): GridStackContextValue;
```

Defined in: [react/projects/lib/src/gridstack-context.tsx:21](https://github.com/adumesny/gridstack.js/blob/master/react/projects/lib/src/gridstack-context.tsx#L21)

#### Returns

[`GridStackContextValue`](#gridstackcontextvalue)
