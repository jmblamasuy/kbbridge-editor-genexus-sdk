import { GXObjectType } from '../types/GXObjectType';
import { KBObject } from '../model/KBObject';

/**
 * Campo dentro de un SDT
 */
export interface SDTField {
  /** Nombre del campo */
  name: string;

  /** Tipo de dato */
  dataType: string;

  /** Longitud (para tipos que aplica) */
  length?: number;

  /** Decimales (para numéricos) */
  decimals?: number;

  /** Si es colección */
  isCollection?: boolean;

  /** Descripción */
  description?: string;

  /** Si es un subnivel (estructura anidada) */
  isLevel?: boolean;

  /** Campos hijos (si es nivel) */
  items?: SDTField[];
}

/**
 * Representa un Structured Data Type (SDT) de GeneXus
 */
export interface SDT extends KBObject {
  type: GXObjectType.StructuredDataType;

  /** Campos del SDT */
  fields: SDTField[];

  /** Si es colección a nivel raíz */
  isCollection?: boolean;

  /** Nombre del item de colección */
  collectionItemName?: string;
}

/**
 * Crea una instancia de SDT desde datos básicos
 */
export function createSDT(
  name: string,
  fields: SDTField[] = [],
  options?: Partial<Omit<SDT, 'name' | 'type' | 'fields'>>
): SDT {
  return {
    name,
    type: GXObjectType.StructuredDataType,
    fields,
    ...options
  };
}

/**
 * Verifica si un objeto es un SDT
 */
export function isSDT(obj: KBObject): obj is SDT {
  return obj.type === GXObjectType.StructuredDataType;
}

/**
 * Obtiene todos los campos de un SDT de forma plana (incluyendo anidados)
 */
export function flattenSDTFields(sdt: SDT, prefix = ''): Array<{ path: string; field: SDTField }> {
  const result: Array<{ path: string; field: SDTField }> = [];

  function processFields(fields: SDTField[], currentPrefix: string) {
    for (const field of fields) {
      const path = currentPrefix ? `${currentPrefix}.${field.name}` : field.name;
      result.push({ path, field });

      if (field.isLevel && field.items) {
        processFields(field.items, path);
      }
    }
  }

  processFields(sdt.fields, prefix);
  return result;
}
