# Changelog

All notable changes to `@kbbridge/genexus-sdk` are documented here.
This project adheres to [Semantic Versioning](https://semver.org/).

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
