import { OverlayConfig } from './types';

export const EXCEL_CELL_PADDING = 5; // Pixels padding inside Excel cell

export const DEFAULT_OVERLAY_CONFIG: OverlayConfig = {
  showDate: true,
  showCoords: true,
  showAddress: true,
  showCompass: true,
  showMap: true,
  layoutMode: 'BOTTOM_SPLIT', // Info Bottom-Left, Map Bottom-Right
};

// Mock map style for the "Mini map" if real API not available for image generation
export const MAP_PLACEHOLDER_COLOR = '#2a2a2a';