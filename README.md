# my-components

Custom MDX components, previewed in MDX IDE from `../mdx-ide-docs`.

```bash
npm run update     # after any change: rebuild the bundle and the component manifest
```

| Script | Writes to `../mdx-ide-docs/.mdx-ide/` |
|---|---|
| `npm run build` | `components.js` and `components.css` |
| `npm run manifest` | `component-manifest.json` (your components and the preview's built-in ones) |

Do not edit those three files by hand; they are generated.

## Adding a component

1. Create `src/MyThing.tsx` with an exported function component and a typed props interface.
   `/** … */` comments become hover text. `@category Name` groups it in the Components panel.
2. Export it from `src/index.tsx`. The name must start with a capital letter.
3. Add its styles to `src/styles.css`. Prefix class names with `my-`.
4. Run `npm run update`.

Only `react`, `react/jsx-runtime` and `react-dom` stay as imports; other libraries are bundled in.
The preview is sandboxed, so components cannot call external APIs or use `localStorage`.
