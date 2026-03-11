/**
 * room.js — Wall/floor customization and lighting controls.
 * Handles color swatches, texture application, and mood presets.
 * MetaDome AI Room Designer
 */

// ─── Wall / Floor surface selector ───────────────────────────────────────────

function selectWall(surface, btn) {
  state.currentWall = surface;
  document.querySelectorAll('.wall-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  buildColorSwatches(surface);
  buildTextureGrid(surface);
}

// ─── Color Swatches ───────────────────────────────────────────────────────────

function buildColorSwatches(surface) {
  const colors    = surface === 'floor' ? WALL_COLORS.floor : WALL_COLORS.back;
  const container = document.getElementById('color-presets-wall');
  const current   = surface === 'floor' ? state.floorColor : (state.wallColors[surface] || '#F5F0EB');

  container.innerHTML = colors.map(c => `
    <div class="color-swatch ${c.color === current ? 'active' : ''}"
         style="background:${c.color}"
         title="${c.name}"
         onclick="applyWallColor('${c.color}', this)">
      <span class="swatch-name">${c.name}</span>
    </div>
  `).join('');

  document.getElementById('custom-color-picker').value = current;
}

function applyWallColor(color, swatchEl) {
  // Update active swatch highlight
  if (swatchEl) {
    document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
    swatchEl.classList.add('active');
  }

  const surface = state.currentWall;

  if (surface === 'floor') {
    state.floorColor = color;
    _applyFloorStyle();
  } else if (surface === 'back') {
    state.wallColors.back = color;
    document.getElementById('wall-back').style.background = color;
  } else if (surface === 'left') {
    state.wallColors.left = color;
    document.getElementById('wall-left').style.background = color;
  }

  document.getElementById('custom-color-picker').value = color;
  showToast('🎨 Color applied!');
}

function applyCustomColor(color) {
  applyWallColor(color, null);
}

// ─── Texture Grid ─────────────────────────────────────────────────────────────

function buildTextureGrid(surface) {
  const textures  = surface === 'floor' ? FLOOR_TEXTURES : WALL_TEXTURES;
  const container = document.getElementById('texture-grid');
  const current   = surface === 'floor'
    ? state.floorTexture
    : (state.wallTextures[surface] || 'flat');

  container.innerHTML = textures.map(t => `
    <button class="texture-btn ${t.id === current ? 'active' : ''}"
            onclick="applyTexture('${t.id}', this)">
      <div class="texture-preview" style="background:${t.css || state.wallColors[surface] || '#F5F0EB'};"></div>
      ${t.label}
    </button>
  `).join('');
}

function applyTexture(texId, btn) {
  document.querySelectorAll('.texture-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  const surface = state.currentWall;

  if (surface === 'floor') {
    state.floorTexture = texId;
    _applyFloorStyle();
  } else {
    state.wallTextures[surface] = texId;
    const tex = WALL_TEXTURES.find(t => t.id === texId);
    const wallEl = document.getElementById('wall-' + surface);
    wallEl.style.backgroundImage = tex && tex.css ? tex.css : 'none';
  }
  showToast('✨ Texture applied!');
}

/** Internal — re-render the floor element based on current state */
function _applyFloorStyle() {
  const tex   = FLOOR_TEXTURES.find(t => t.id === state.floorTexture);
  const floor = document.getElementById('floor');
  if (tex) {
    floor.style.background = tex.css;
    floor.style.opacity    = '0.7';
  } else {
    floor.style.background = state.floorColor;
  }
}

// ─── Room Size Sliders ────────────────────────────────────────────────────────

function updateRoomSize() {
  const w = document.getElementById('room-width').value;
  const h = document.getElementById('room-height').value;
  const room = document.getElementById('room');
  room.style.width  = w + 'px';
  room.style.height = h + 'px';
  const mW = Math.round(w / 100 * 2 + 3);
  const mH = Math.round(h / 100 * 2 + 3);
  document.getElementById('room-size').textContent = `${mW}m × ${mH}m`;
  updateStats();
}

// ─── Lighting ─────────────────────────────────────────────────────────────────

function updateLighting() {
  const b = parseInt(document.getElementById('brightness-slider').value);
  const w = parseInt(document.getElementById('warmth-slider').value);
  state.brightness = b;
  state.warmth     = w;
  const room = document.getElementById('room');
  const sepia = w > 50 ? `sepia(${((w - 50) / 100).toFixed(2)})` : '';
  room.style.filter = `brightness(${(b / 75).toFixed(2)}) ${sepia}`;
}

function applyMood(mood) {
  const presets = {
    morning:   { b: 80, w: 65 },
    afternoon: { b: 90, w: 40 },
    evening:   { b: 55, w: 80 },
    night:     { b: 30, w: 70 },
  };
  const preset = presets[mood];
  document.getElementById('brightness-slider').value = preset.b;
  document.getElementById('warmth-slider').value      = preset.w;
  initSliderGradients();
  updateLighting();
  document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('active'));
  event.target.classList.add('active');
  showToast(`${mood.charAt(0).toUpperCase() + mood.slice(1)} mood applied`);
}

// ─── Toolbar actions ──────────────────────────────────────────────────────────

function toggleGrid() {
  state.gridVisible = !state.gridVisible;
  document.getElementById('floor-grid').classList.toggle('visible', state.gridVisible);
  document.getElementById('grid-btn').classList.toggle('active',    state.gridVisible);
}

function toggleSnapToGrid() {
  state.snapToGrid = !state.snapToGrid;
  document.getElementById('snap-btn').classList.toggle('active', state.snapToGrid);
  showToast(state.snapToGrid ? '🧲 Snap to grid ON' : 'Snap to grid OFF');
}
