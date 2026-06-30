/**
 * Interfaz mínima que describe un nodo XML de backing.
 * XmlNode del visual-editor satisface esta interfaz estructuralmente (duck typing).
 */
export interface PatternXmlNode {
  tag: string;
  attributes: Record<string, string>;
  children: PatternXmlNode[];
  text?: string;
}

/**
 * Representa un elemento (nodo) dentro de una instancia de pattern.
 * Equivalente a PatternInstanceElement en el SDK de GeneXus (C#).
 *
 * Mantiene una referencia interna al nodo XML subyacente (backing node),
 * de forma que los métodos de mutación (reorderChildren, removeChild, addChild, etc.)
 * se reflejan automáticamente en el árbol XML.
 *
 * Esto permite que los Contextual Commands (como SortVariables) muten directamente
 * el PatternInstanceElement y el visual-editor solo necesite serializar el XML resultante.
 */
export class PatternInstanceElement {

  /** Tag/nombre del elemento XML */
  tag: string;

  /**
   * ElementType del XML de definición del pattern.
   * Es diferente del tag: el tag es el nombre del nodo en el XML de instancia,
   * mientras que elementType es el tipo definido en PXWorkWithInstance.xml.
   */
  elementType?: string;

  /**
   * Atributos del elemento (propiedades).
   * Se inicializa como COPIA del backing node para no contaminar el XML
   * con DefaultValues del schema. Para sincronizar cambios con el backing node
   * usar setAttribute().
   */
  attributes: Record<string, string>;

  /** Elementos hijos */
  children: PatternInstanceElement[];

  /** Elemento padre (undefined si es raíz) */
  parent?: PatternInstanceElement;

  /** Path desde la raíz como array de índices */
  path: number[];

  /** Índice dentro del padre */
  index: number;

  /** Contenido de texto del elemento (si tiene) */
  text?: string;

  /** Referencia al nodo XML subyacente */
  private _backingNode?: PatternXmlNode;

  /**
   * Constructor
   * @param backingNode Nodo XML subyacente (XmlNode del visual-editor)
   * @param parent Elemento padre
   * @param index Índice dentro del padre
   * @param path Path desde la raíz como array de índices
   */
  constructor(
    backingNode: PatternXmlNode,
    parent: PatternInstanceElement | undefined,
    index: number,
    path: number[]
  ) {
    this._backingNode = backingNode;
    this.tag = backingNode.tag;
    this.attributes = { ...backingNode.attributes };
    this.text = backingNode.text;
    this.parent = parent;
    this.index = index;
    this.path = path;
    this.children = [];
  }

  // ===== Acceso al backing node =====

  /** Indica si tiene un nodo XML subyacente */
  get hasBackingNode(): boolean {
    return this._backingNode !== undefined;
  }

  /** Obtiene el backing node (para uso interno del visual-editor) */
  getBackingNode(): PatternXmlNode | undefined {
    return this._backingNode;
  }

  // ===== Métodos de mutación (sincronizan PIE + XmlNode) =====

  /**
   * Reordena los hijos según un array de nuevos índices.
   * Muta AMBOS árboles (PIE y XmlNode) si hay backing node.
   *
   * @param newOrder Array donde newOrder[i] = índice original del hijo que va en posición i
   */
  reorderChildren(newOrder: number[]): void {
    const origPIE = [...this.children];
    this.children = newOrder.map(i => origPIE[i]);

    if (this._backingNode) {
      const origXml = [...this._backingNode.children];
      this._backingNode.children = newOrder.map(i => origXml[i]);
    }

    this._updateChildIndices();
  }

  /**
   * Elimina un hijo por referencia.
   * Muta AMBOS árboles si hay backing node.
   */
  removeChild(child: PatternInstanceElement): boolean {
    const idx = this.children.indexOf(child);
    if (idx === -1) return false;

    this.children.splice(idx, 1);

    if (this._backingNode && child._backingNode) {
      const xmlIdx = this._backingNode.children.indexOf(child._backingNode);
      if (xmlIdx !== -1) {
        this._backingNode.children.splice(xmlIdx, 1);
      }
    }

    child.parent = undefined;
    this._updateChildIndices();
    return true;
  }

  /**
   * Agrega un hijo en la posición indicada (o al final).
   * Muta AMBOS árboles si hay backing node.
   */
  addChild(child: PatternInstanceElement, insertIndex?: number): void {
    const idx = insertIndex !== undefined ? insertIndex : this.children.length;
    this.children.splice(idx, 0, child);
    child.parent = this;

    if (this._backingNode && child._backingNode) {
      this._backingNode.children.splice(idx, 0, child._backingNode);
    }

    this._updateChildIndices();
  }

  /**
   * Establece un atributo, sincronizando con el backing node.
   */
  setAttribute(name: string, value: string): void {
    this.attributes[name] = value;
    if (this._backingNode) {
      this._backingNode.attributes[name] = value;
    }
  }

  // ===== Métodos de navegación (absorbidos de PatternInstanceNavigator) =====

  /**
   * Obtiene el valor de un atributo del elemento
   */
  getAttribute(name: string): string | undefined {
    return this.attributes[name];
  }

  /**
   * Obtiene todos los hijos con el tag especificado
   */
  getChildrenByTag(childTag: string): PatternInstanceElement[] {
    return this.children.filter(child => child.tag === childTag);
  }

  /**
   * Obtiene el primer hijo con el tag especificado
   */
  getFirstChildByTag(childTag: string): PatternInstanceElement | null {
    return this.children.find(child => child.tag === childTag) || null;
  }

  /**
   * Obtiene todos los descendientes con el tag especificado (búsqueda recursiva)
   */
  findDescendants(tag: string): PatternInstanceElement[] {
    const results: PatternInstanceElement[] = [];

    function search(el: PatternInstanceElement) {
      if (el.tag === tag) {
        results.push(el);
      }
      for (const child of el.children) {
        search(child);
      }
    }

    for (const child of this.children) {
      search(child);
    }

    return results;
  }

  /**
   * Verifica si el elemento tiene un ancestro con el tag especificado
   */
  hasAncestor(ancestorTag: string): boolean {
    let current = this.parent;
    while (current) {
      if (current.tag === ancestorTag) {
        return true;
      }
      current = current.parent;
    }
    return false;
  }

  /**
   * Obtiene el primer ancestro con el tag especificado
   */
  findAncestor(ancestorTag: string): PatternInstanceElement | null {
    let current = this.parent;
    while (current) {
      if (current.tag === ancestorTag) {
        return current;
      }
      current = current.parent;
    }
    return null;
  }

  /**
   * Encuentra un elemento descendiente por path (array de índices de hijos)
   */
  findByPath(path: number[]): PatternInstanceElement | null {
    let current: PatternInstanceElement = this;

    for (const idx of path) {
      if (!current.children || idx >= current.children.length) {
        return null;
      }
      current = current.children[idx];
    }

    return current;
  }

  /**
   * Obtiene el "nivel" actual (para patterns como PXWorkWith).
   * Busca el ancestro "level" más cercano.
   */
  getCurrentLevel(): PatternInstanceElement | null {
    if (this.tag === 'level') {
      return this;
    }
    return this.findAncestor('level');
  }

  /**
   * Obtiene la transacción asociada al nivel actual
   */
  getCurrentTransaction(): string | null {
    const level = this.getCurrentLevel();
    return level ? level.getAttribute('transaction') || level.getAttribute('Transaction') || null : null;
  }

  /**
   * Verifica una expresión tipo XPath simplificada.
   * Soporta: self::*, ancestor::*, parent::*
   * Ejemplo: "self::*[@type='Work With']" o "ancestor::level[@transaction='Customer']"
   */
  evaluateCondition(condition: string): boolean {
    const selfMatch = condition.match(/^self::\*\[@(\w+)=['"](.+)['"]\]$/);
    if (selfMatch) {
      const [, attrName, attrValue] = selfMatch;
      return this.attributes[attrName] === attrValue;
    }

    const ancestorMatch = condition.match(/^ancestor::(\w+)\[@(\w+)=['"](.+)['"]\]$/);
    if (ancestorMatch) {
      const [, ancestorTag, attrName, attrValue] = ancestorMatch;
      const ancestor = this.findAncestor(ancestorTag);
      return ancestor ? ancestor.attributes[attrName] === attrValue : false;
    }

    const parentMatch = condition.match(/^parent::(\w+)\[@(\w+)=['"](.+)['"]\]$/);
    if (parentMatch) {
      const [, parentTag, attrName, attrValue] = parentMatch;
      const p = this.parent;
      return p && p.tag === parentTag ? p.attributes[attrName] === attrValue : false;
    }

    // Si no coincide con ningún patrón conocido, retornar true (mostrar por defecto)
    console.warn(`[PatternInstanceElement] Condición no reconocida: ${condition}`);
    return true;
  }

  // ===== Métodos internos =====

  /** Actualiza los índices y paths de los hijos después de una mutación */
  private _updateChildIndices(): void {
    this.children.forEach((child, i) => {
      child.index = i;
      child.path = [...this.path, i];
    });
  }
}

/**
 * Información de una instancia de pattern completa
 */
export interface PatternInstance {
  /** Nombre de la instancia */
  name: string;

  /** Tipo de pattern (PXWorkWith, PXParameterRequest, etc.) */
  instanceType: string;

  /** Propiedades de la instancia (del header) */
  properties: Record<string, string>;

  /** Elemento raíz del árbol XML */
  rootElement: PatternInstanceElement;

  /** Path al archivo .gxPattern */
  filePath: string;
}

/**
 * Formatea un caption reemplazando placeholders {0}, {1}, etc. con valores de atributos.
 *
 * Ejemplo: formatCaption("Level ({0})", "description", { description: "Cliente" })
 *          -> "Level (Cliente)"
 *
 * @param captionTemplate Template con placeholders {0}, {1}, etc.
 * @param captionParameters Nombres de atributos separados por ";" que reemplazan los placeholders
 * @param attributes Mapa de atributos del elemento
 */
export function formatCaption(
  captionTemplate: string,
  captionParameters: string | undefined,
  attributes: Record<string, string>
): string {
  if (!captionParameters) {
    return captionTemplate;
  }

  const params = captionParameters.split(';').map(p => p.trim());
  let result = captionTemplate;

  params.forEach((param, index) => {
    const value = attributes[param] || '';
    result = result.replace(`{${index}}`, value);
  });

  return result;
}
