# Changelog

All notable changes to `@kbbridge/genexus-sdk` are documented here.
This project adheres to [Semantic Versioning](https://semver.org/).

## [0.1.1] - 2026-07-01

### Added
- Node icons: `IPatternEditorHelper.getNodeIcon(element, iconName?)` (optional). Lets a
  pattern extension provide a node's icon as a self-contained resource — typically a `data:`
  URI for icons that GeneXus declares as .NET assembly resources and therefore don't exist as
  files on the client. KB Editor calls it after resolving the schema `Icon` as a file and
  before its fallback; return `undefined` to fall through. Backward-compatible addition.

## [0.1.0] - 2026-06-30

### Added
- Initial public release of the GeneXus pattern SDK for KB Editor.
- `PatternExtensionAPI` registration surface (`registerCustomTypeSupport`,
  `registerEditorHelper`, `registerVariableProvider`, and their `unregister*` counterparts,
  plus `getCacheManager`).
- Custom Types: `IPatternCustomTypeSupport`, `IPatternCustomTypeEditor`,
  `CustomTypeContext`, `CustomTypeValue`, `ResolvedCustomType`.
- Captions: `IPatternEditorHelper.customShowElement`, `CustomShowElementResult`,
  `EditorHelperContext`.
- Custom Actions: `IPatternEditorHelper.getCommands`, `PatternEditorCommand`,
  `PatternEditorCommandBase`, `IPatternEditorCommand`, `CommandState`, `CommandStatus`,
  `CommandExecutionContext`.
- Variables: `IPatternVariableProvider`, `VariableProviderContext`, `VariableInfo`.
- Pattern tree model: `PatternInstanceElement`, `PatternXmlNode`, `PatternInstance`,
  `formatCaption`, and `PatternDefinition` metadata types.
- KB model helpers: `KBObject`, `Transaction`, `SDT`, `Domain`, `Theme`, `MasterPage`,
  `KBObjectCache`, `KBObjectInfo`, and supporting enums/types.
