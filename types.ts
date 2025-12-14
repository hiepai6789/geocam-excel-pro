export interface GeoLocationData {
  latitude: number;
  longitude: number;
  accuracy: number;
  heading: number | null;
  address?: string;
}

export interface CapturedImage {
  id: string;
  dataUrl: string; // Base64
  timestamp: Date;
  location?: GeoLocationData;
  overlayConfig: OverlayConfig;
}

export type OverlayLayoutMode = 'TOP_SPLIT' | 'BOTTOM_SPLIT' | 'DIAGONAL_TL_BR' | 'DIAGONAL_BL_TR';

export interface OverlayConfig {
  showDate: boolean;
  showCoords: boolean;
  showAddress: boolean;
  showCompass: boolean;
  showMap: boolean;
  layoutMode: OverlayLayoutMode;
}

export interface ExcelMapping {
  cellAddress: string; // e.g., "B2"
  imageId: string | null;
}

export enum AppMode {
  CAMERA = 'CAMERA',
  GALLERY = 'GALLERY',
  EXCEL_MAP = 'EXCEL_MAP',
  AI_STUDIO = 'AI_STUDIO'
}

export enum CameraZoom {
  WIDE = 1,
  NORMAL = 1.5,
  TELE = 2.5
}