/**
 * Tipos de objetos de GeneXus Knowledge Base
 * Equivalente a KBObjectDescriptor en el SDK de GeneXus (C#)
 */
export enum GXObjectType {
  // Objetos principales
  Transaction = 'Transaction',
  Procedure = 'Procedure',
  WebPanel = 'WebPanel',
  DataProvider = 'DataProvider',
  BusinessComponent = 'BusinessComponent',

  // Tipos de datos
  StructuredDataType = 'StructuredDataType',
  Domain = 'Domain',
  Attribute = 'Attribute',

  // UI
  Theme = 'Theme',
  MasterPage = 'MasterPage',
  WebComponent = 'WebComponent',

  // External Objects
  ExternalObject = 'ExternalObject',

  // Otros
  Image = 'Image',
  File = 'File',
  Folder = 'Folder',
  Module = 'Module',

  // Patterns
  PatternInstance = 'PatternInstance'
}

/**
 * Categorías de objetos para filtrado
 */
export enum GXObjectCategory {
  /** Objetos principales (Transaction, Procedure, WebPanel, etc.) */
  Main = 'Main',

  /** Definiciones de tipos (SDT, Domain, Attribute) */
  TypeDefinition = 'TypeDefinition',

  /** Elementos de UI (Theme, MasterPage, WebComponent) */
  UI = 'UI',

  /** Objetos externos */
  External = 'External',

  /** Recursos (Image, File) */
  Resource = 'Resource',

  /** Organización (Folder, Module) */
  Organization = 'Organization'
}

/**
 * Mapeo de tipo de objeto a categoría
 */
export function getObjectCategory(type: GXObjectType): GXObjectCategory {
  switch (type) {
    case GXObjectType.Transaction:
    case GXObjectType.Procedure:
    case GXObjectType.WebPanel:
    case GXObjectType.DataProvider:
    case GXObjectType.BusinessComponent:
      return GXObjectCategory.Main;

    case GXObjectType.StructuredDataType:
    case GXObjectType.Domain:
    case GXObjectType.Attribute:
      return GXObjectCategory.TypeDefinition;

    case GXObjectType.Theme:
    case GXObjectType.MasterPage:
    case GXObjectType.WebComponent:
      return GXObjectCategory.UI;

    case GXObjectType.ExternalObject:
      return GXObjectCategory.External;

    case GXObjectType.Image:
    case GXObjectType.File:
      return GXObjectCategory.Resource;

    case GXObjectType.Folder:
    case GXObjectType.Module:
      return GXObjectCategory.Organization;

    default:
      return GXObjectCategory.Main;
  }
}
