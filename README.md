# @kbbridge/genexus-sdk

Public SDK for building **GeneXus pattern extensions** for **KB Editor** (the GeneXus
visual editor that runs inside VS Code / VSCodium, extension id
`kbbridge.genexus-visual-editor`).

This package is the **contract** that a pattern provider codes against. It mirrors the
GeneXus .NET pattern SDK (`Artech.Packages.Patterns.*`) so that .NET pattern code can be
transcribed to TypeScript with an almost 1:1 mapping.

It contains **no runtime dependencies** and is distributed under the **MIT** license, so
it can be freely vendored into your own extension.

## What it gives you

- `PatternExtensionAPI` — the object KB Editor hands to your extension so you can register
  providers for a pattern type.
- The three extensibility mechanisms:
  - **Custom Types** — `IPatternCustomTypeSupport` / `IPatternCustomTypeEditor`
    (dynamic dropdown values for `custom(...)` properties).
  - **Captions** — `IPatternEditorHelper.customShowElement` (custom label/icon per node).
  - **Custom Actions** — `IPatternEditorHelper.getCommands` + `PatternEditorCommandBase`
    (context commands per node).
- `IPatternVariableProvider` — optional variables for autocomplete in embedded code.
- `PatternInstanceElement` — the in-memory tree of a pattern instance (`tag`,
  `elementType`, `attributes`, `children`, `parent`, `findAncestor`, `findDescendants`, …).
- KB model helpers (`KBObject`, `Transaction`, `SDT`, `Domain`, `Theme`, `MasterPage`, …).

See `out/index.d.ts` for the full, exact surface, and the documentation site for guides.

## Using it in your extension

You normally do **not** install this from npm; you **vendor the compiled output** into your
extension repository so the build is self-contained:

```
your-extension/
└── vendor/genexus-sdk/   ← compiled copy of this package (out/ contents + a package.json)
```

`package.json`:

```json
{
  "dependencies": {
    "@kbbridge/genexus-sdk": "file:./vendor/genexus-sdk"
  }
}
```

Then import as usual:

```ts
import { PatternExtensionAPI, IPatternCustomTypeSupport } from '@kbbridge/genexus-sdk';
```

The [`kbbridge-editor-pattern-starter`](https://github.com/jmblamasuy/kbbridge-editor-pattern-starter) and [`kbbridge-editor-pattern-genexus-workwith`](https://github.com/jmblamasuy/kbbridge-editor-pattern-genexus-workwith) projects already ship a
vendored copy and a `scripts/bundle-dependencies.js` that wires it into `node_modules` and
`out/node_modules` for development and for the packaged `.vsix`.

## Building from source

```bash
npm install
npm run build      # tsc → out/
```

## Versioning & bug fixes

This repository is the **canonical public home** of the SDK. If you find a bug while
building your extension, please open an issue / PR here (see [`CONTRIBUTING.md`](CONTRIBUTING.md)); fixes are
released here and you re-vendor the updated compiled output into your project.

## License

MIT — see [`LICENSE`](LICENSE).
