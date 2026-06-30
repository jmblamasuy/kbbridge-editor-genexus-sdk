/**
 * Plataformas de generación de GeneXus
 * Equivalente a GxPlatform en PXToolsHelper (C#)
 */
export enum Platform {
  /** Todas las plataformas */
  All = 'All',

  /** Web Desktop (navegador tradicional) */
  WebDesktop = 'WebDesktop',

  /** Web Responsive (diseño adaptativo) */
  WebResponsive = 'WebResponsive',

  /** Smart Devices (Android, iOS) */
  SmartDevices = 'SmartDevices'
}

/**
 * Información de una plataforma
 */
export interface PlatformInfo {
  /** Identificador de la plataforma */
  id: Platform;

  /** Nombre para mostrar */
  displayName: string;

  /** Descripción */
  description: string;

  /** Si genera para web */
  isWeb: boolean;

  /** Si genera para móvil */
  isMobile: boolean;
}

/**
 * Información de todas las plataformas
 */
export const PLATFORM_INFO: Record<Platform, PlatformInfo> = {
  [Platform.All]: {
    id: Platform.All,
    displayName: 'All Platforms',
    description: 'Configuration shared by all platforms',
    isWeb: true,
    isMobile: true
  },
  [Platform.WebDesktop]: {
    id: Platform.WebDesktop,
    displayName: 'Web Desktop',
    description: 'Traditional web browser applications',
    isWeb: true,
    isMobile: false
  },
  [Platform.WebResponsive]: {
    id: Platform.WebResponsive,
    displayName: 'Web Responsive',
    description: 'Responsive web applications',
    isWeb: true,
    isMobile: false
  },
  [Platform.SmartDevices]: {
    id: Platform.SmartDevices,
    displayName: 'Smart Devices',
    description: 'Native mobile applications (Android, iOS)',
    isWeb: false,
    isMobile: true
  }
};

/**
 * Verifica si una plataforma genera para web
 */
export function isWebPlatform(platform: Platform): boolean {
  return platform === Platform.All ||
         platform === Platform.WebDesktop ||
         platform === Platform.WebResponsive;
}

/**
 * Verifica si una plataforma genera para móvil
 */
export function isMobilePlatform(platform: Platform): boolean {
  return platform === Platform.All ||
         platform === Platform.SmartDevices;
}

/**
 * Obtiene las plataformas específicas (excluyendo All)
 */
export function getSpecificPlatforms(): Platform[] {
  return [Platform.WebDesktop, Platform.WebResponsive, Platform.SmartDevices];
}
