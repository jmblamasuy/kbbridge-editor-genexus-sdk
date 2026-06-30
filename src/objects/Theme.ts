import * as fs from 'fs';
import * as path from 'path';
import { GXObjectType } from '../types/GXObjectType';
import { KBObject } from '../model/KBObject';

/**
 * Clase de tema (ThemeClass)
 */
export interface ThemeClass {
  /** Nombre de la clase */
  name: string;

  /** Descripción */
  description?: string;

  /** Clase padre (si hereda) */
  parentClass?: string;

  /** Propiedades CSS/estilos */
  properties?: Record<string, string>;
}

/**
 * Representa un Theme de GeneXus
 */
export interface Theme extends KBObject {
  type: GXObjectType.Theme;

  /** Clases del tema */
  classes?: ThemeClass[];

  /** Si es tema base */
  isBaseTheme?: boolean;

  /** Tema padre (si hereda) */
  parentTheme?: string;
}

/**
 * Crea una instancia de Theme desde datos básicos
 */
export function createTheme(
  name: string,
  options?: Partial<Omit<Theme, 'name' | 'type'>>
): Theme {
  return {
    name,
    type: GXObjectType.Theme,
    ...options
  };
}

/**
 * Verifica si un objeto es un Theme
 */
export function isTheme(obj: KBObject): obj is Theme {
  return obj.type === GXObjectType.Theme;
}

/**
 * Obtiene todas las clases de tema hijas de una baseClass.
 * Lee los archivos WebThemeClasses.xml o SDThemeClasses.xml de la carpeta Theme Classes.
 *
 * @param kbPath Path a la carpeta Knowledge Base
 * @param baseClass Nombre de la clase base (ej: "Button", "Attribute")
 * @param themeType "idWeb" para Web, "idSD" para Smart Device
 * @returns Array de nombres de clases ordenadas alfabéticamente (incluye la baseClass)
 */
export async function getThemeClasses(
  kbPath: string,
  baseClass: string,
  themeType: 'idWeb' | 'idSD'
): Promise<string[]> {
  const result: string[] = [];

  // Incluir la propia baseClass
  result.push(baseClass);

  // Determinar archivo XML según themeType
  const xmlFileName = themeType === 'idWeb'
    ? 'WebThemeClasses.xml'
    : 'SDThemeClasses.xml';

  // Construir path: {kbPath}/../Theme Classes/{xmlFileName}
  const themeClassesPath = path.join(kbPath, '..', 'Theme Classes', xmlFileName);

  console.log(`[getThemeClasses] kbPath: ${kbPath}`);
  console.log(`[getThemeClasses] themeClassesPath: ${themeClassesPath}`);
  console.log(`[getThemeClasses] baseClass: ${baseClass}`);

  // Verificar si el archivo existe
  if (!fs.existsSync(themeClassesPath)) {
    console.warn(`[getThemeClasses] Archivo no encontrado: ${themeClassesPath}`);
    return result;
  }

  try {
    // Leer contenido del archivo
    const content = fs.readFileSync(themeClassesPath, 'utf-8');
    console.log(`[getThemeClasses] Archivo leído, tamaño: ${content.length} bytes`);

    // Buscar el GxBaseClass correspondiente
    // Patrón: <GxBaseClass Name="baseClass">...</GxBaseClass>
    const baseClassRegex = new RegExp(
      `<GxBaseClass[^>]*Name\\s*=\\s*"${escapeRegex(baseClass)}"[^>]*>([\\s\\S]*?)</GxBaseClass>`,
      'i'
    );
    const baseClassMatch = content.match(baseClassRegex);

    if (baseClassMatch) {
      const baseClassContent = baseClassMatch[1];
      console.log(`[getThemeClasses] GxBaseClass "${baseClass}" encontrado, contenido: ${baseClassContent.length} chars`);

      // Extraer todos los GxClass dentro de este GxBaseClass
      // Patrón: <GxClass Name="className" ... />
      const gxClassRegex = /<GxClass[^>]*Name\s*=\s*"([^"]+)"[^>]*\/?>/gi;
      let match;
      let count = 0;

      while ((match = gxClassRegex.exec(baseClassContent)) !== null) {
        const className = match[1];
        if (className && !result.includes(className)) {
          result.push(className);
          count++;
        }
      }
      console.log(`[getThemeClasses] GxClass encontrados: ${count}`);
    } else {
      console.warn(`[getThemeClasses] GxBaseClass "${baseClass}" NO encontrado en el archivo`);
    }

    // Ordenar alfabéticamente
    result.sort((a, b) => a.localeCompare(b));

  } catch (error) {
    console.error(`[getThemeClasses] Error leyendo archivo: ${error}`);
  }

  console.log(`[getThemeClasses] Total clases retornadas: ${result.length}`);
  return result;
}

/**
 * Escapa caracteres especiales de regex
 */
function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
