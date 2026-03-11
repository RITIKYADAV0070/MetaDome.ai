/**
 * state.js — Centralized application state store.
 * All modules read/write from this single source of truth.
 * MetaDome AI Room Designer
 */

const state = {
  // Placed furniture items array
  placedItems: [],

  // Currently selected item ID
  selectedId: null,

  // Auto-increment ID counter for placed items
  nextId: 1,

  // Drag tracking — catalog drag
  draggingCatalogId: null,

  // Drag tracking — placed item drag
  draggingPlacedId: null,
  dragOffsetX: 0,
  dragOffsetY: 0,

  // Surface selection (back | left | floor)
  currentWall: 'back',

  // Grid / snap settings
  gridVisible: false,
  snapToGrid: false,
  snapSize: 50,

  // Undo history stack (stores JSON snapshots)
  history: [],

  // Lighting state
  brightness: 75,
  warmth: 50,

  // Wall & floor surface colors
  wallColors: {
    back: '#F5F0EB',
    left: '#EDE8E1',
  },

  // Applied textures per surface
  wallTextures: {
    back: 'flat',
    left: 'flat',
  },

  floorColor: '#C9A87C',
  floorTexture: 'wood',

  // Current view mode (design | ai)
  currentMode: 'design',
};
