# Contributing to @kbbridge/genexus-sdk

This repository is the **canonical public home** of the SDK that pattern providers code
against to extend **KB Editor**. Because every published pattern extension **vendors a
compiled copy** of this SDK, correctness and backward compatibility matter a lot.

## Reporting bugs

Open a GitHub issue describing:
- The SDK version (`package.json` `version`).
- The symptom and a minimal reproduction (ideally on top of the
  [`kbbridge-editor-pattern-starter`](https://github.com/jmblamasuy/kbbridge-editor-pattern-starter)).
- Whether it is a type/contract issue (`.d.ts`) or a runtime issue (`out/*.js`).

## Submitting fixes

1. `npm install`
2. Make the change in `src/`.
3. `npm run build` (must produce `out/` with **no** type errors).
4. Keep the **public surface stable**: do not rename or remove exported members without a
   major version bump. Additive changes (new optional members) are preferred.
5. Update [`CHANGELOG.md`](CHANGELOG.md).

## Releasing

- Bump `version` in `package.json` (SemVer).
- Build, tag, and publish a GitHub Release that includes the compiled `out/`.
- Downstream extensions re-vendor the updated compiled output
  (`vendor/genexus-sdk/`) and re-package their `.vsix`.

## Design rules

- **No runtime dependencies.** The SDK must stay a pure, self-contained package so it can
  be freely vendored.
- **Mirror the GeneXus .NET pattern SDK** naming where practical, so .NET pattern code
  transcribes to TypeScript with a near 1:1 mapping.
- **MIT licensed.** Do not add code under incompatible licenses.
