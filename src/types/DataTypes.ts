/**
 * Tipos de datos GeneXus
 * Equivalente a eDBType en C# (GeneXus.Types)
 */

/**
 * Enum de tipos de datos GeneXus
 */
export enum eDBType {
  NUMERIC = 'Numeric',
  CHARACTER = 'Character',
  VARCHAR = 'VarChar',
  LONGVARCHAR = 'LongVarChar',
  DATE = 'Date',
  DATETIME = 'DateTime',
  BOOLEAN = 'Boolean',
  BITMAP = 'Bitmap',    // Tipo imagen
  BLOB = 'Blob',
  GUID = 'GUID',
  OTHER = 'Other'
}
