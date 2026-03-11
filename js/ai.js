/**
 * ai.js — Generative AI suggestion engine.
 * Handles prompt parsing, thinking animation, suggestion
 * rendering, and one-click design application.
 * MetaDome AI Room Designer
 */

// ─── Mode Switching ───────────────────────────────────────────────────────────

function switchMode(mode) {
  state.currentMode = mode;
  document.querySelectorAll('.mode-tab').forEach(t => t.classList.remove('active'));
  const drawer = document.getElementById('ai-drawer');

  if (mode === 'ai') {
    document.getElementById('tab-ai').classList.add('active');
    drawer.classList.add('open');
  } else {
    document.getElementById('tab-design').classList.add('active');
    drawer.classList.remove('open');
  }
}

// ─── Quick style chip ─────────────────────────────────────────────────────────

function setQuickStyle(style) {
  document.getElementById('style-prompt').value =
    `I love ${style} interiors — bring that aesthetic vibrantly to life in my room.`;
}

// ─── Style key resolver ───────────────────────────────────────────────────────

/**
 * Fuzzy-match the user's prompt against our style database keys.
 * In production this would be an embedding similarity search or an LLM call.
 */
function _resolveStyleKey(prompt) {
  const lower = prompt.toLowerCase();
  const keys  = Object.keys(AI_SUGGESTIONS_DB);

  // Exact multi-word match first
  const exact = keys.find(k => lower.includes(k));
  if (exact) return exact;

  // Partial single-word match
  const partial = keys.find(k => k.split(' ').some(word => lower.includes(word)));
  if (partial) return partial;

  // Fallback: random style
  return keys[Math.floor(Math.random() * keys.length)];
}

// ─── Main generation flow ─────────────────────────────────────────────────────

async function generateSuggestions() {
  const prompt = document.getElementById('style-prompt').value.trim();
  if (!prompt) {
    showNotification('Please describe your style first!', 'warning');
    return;
  }

  const styleKey  = _resolveStyleKey(prompt);
  const btn       = document.getElementById('btn-generate');
  const thinkBox  = document.getElementById('ai-thinking');
  const sugGrid   = document.getElementById('suggestions-grid');

  btn.disabled = true;
  document.getElementById('generate-btn-text').textContent = 'Generating...';
  sugGrid.style.display   = 'none';
  thinkBox.style.display  = 'block';

  // Animate the 4-step thinking sequence
  await _runThinkingAnimation();

  thinkBox.style.display = 'none';

  // Render suggestion cards
  const suggestions = AI_SUGGESTIONS_DB[styleKey];
  _renderSuggestions(suggestions);

  btn.disabled = false;
  document.getElementById('generate-btn-text').textContent = 'Generate AI Suggestions';
  showNotification(`✨ Generated 5 AI designs for "${styleKey}"!`, 'success');

  // Animate confidence bar
  const conf = 75 + Math.floor(Math.random() * 22);
  document.getElementById('confidence-pct').textContent = conf + '%';
  setTimeout(() => {
    document.getElementById('confidence-fill').style.width = conf + '%';
  }, 100);
}

async function _runThinkingAnimation() {
  const stepIds = ['step-1', 'step-2', 'step-3', 'step-4'];
  stepIds.forEach(id => { document.getElementById(id).className = 'thinking-step'; });

  for (let i = 0; i < stepIds.length; i++) {
    await delay(600 + Math.random() * 400);
    if (i > 0) document.getElementById(stepIds[i - 1]).className = 'thinking-step done';
    document.getElementById(stepIds[i]).className = 'thinking-step active';
  }
  await delay(700);
  document.getElementById(stepIds[stepIds.length - 1]).className = 'thinking-step done';
  await delay(300);
}

// ─── Render Suggestion Cards ──────────────────────────────────────────────────

function _renderSuggestions(suggestions) {
  const list = document.getElementById('suggestions-list');

  list.innerHTML = suggestions.map((s, i) => {
    const previewFurniture = s.furniture.slice(0, 3).map(fname => {
      const def = FURNITURE_CATALOG.find(f => f.name === fname);
      return `<div class="card-preview-furniture">${def ? def.emoji : '🛋️'}</div>`;
    }).join('');

    const paletteHTML = s.palette
      .map(c => `<div class="palette-dot" style="background:${c}" title="${c}"></div>`)
      .join('');

    const furnitureTags = s.furniture
      .map(f => `<span class="furniture-tag">${f}</span>`)
      .join('');

    return `
      <div class="suggestion-card ${i === 0 ? 'top-pick' : ''}" id="sc_${i}">
        <div class="card-preview">
          <div class="card-preview-room" style="background:${s.wall};">
            <div class="card-preview-floor" style="background:${s.wall};opacity:0.3;"></div>
            ${previewFurniture}
          </div>
        </div>
        <div class="card-body">
          <div class="card-header-row">
            <div>
              <div class="card-rank">#${i + 1} ${i === 0 ? '⭐ Top Pick' : ''}</div>
              <div class="card-title" style="margin-top:4px;">${s.title}</div>
            </div>
            <div class="card-match">${s.match}% match</div>
          </div>
          <div class="card-description">${s.desc}</div>
          <div class="card-details">
            <div class="card-detail-item"><div class="detail-label">Style</div><div class="detail-value">${s.detail.style}</div></div>
            <div class="card-detail-item"><div class="detail-label">Budget</div><div class="detail-value">${s.detail.budget}</div></div>
            <div class="card-detail-item"><div class="detail-label">Room Size</div><div class="detail-value">${s.detail.size}</div></div>
            <div class="card-detail-item"><div class="detail-label">Lighting</div><div class="detail-value">${s.detail.lighting}</div></div>
          </div>
          <div class="card-palette">
            ${paletteHTML}
            <span class="palette-label">Color Palette</span>
          </div>
          <div class="card-furniture-list">${furnitureTags}</div>
          <div class="card-cta-row">
            <button class="btn-apply" id="apply-btn-${i}" onclick="applySuggestion(${i}, event)">✦ Apply Design</button>
            <button class="btn-preview" onclick="previewSuggestion(${i}, event)">👁 Preview</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('suggestions-grid').style.display = 'block';
}

// ─── Apply / Preview ──────────────────────────────────────────────────────────

function applySuggestion(index, e) {
  e.stopPropagation();
  const suggestions = _getCurrentSuggestions();
  if (!suggestions) return;
  const s = suggestions[index];

  // Apply wall color
  state.wallColors.back = s.wall;
  document.getElementById('wall-back').style.background = s.wall;

  // Apply floor texture
  state.floorTexture = s.floor || 'wood';
  document.getElementById('floor').style.background =
    (FLOOR_TEXTURES.find(t => t.id === state.floorTexture) || FLOOR_TEXTURES[0]).css;
  document.getElementById('floor').style.opacity = '0.7';

  // Apply lighting
  document.getElementById('brightness-slider').value = s.mood.b;
  document.getElementById('warmth-slider').value      = s.mood.w;
  initSliderGradients();
  updateLighting();

  // Auto-place suggested furniture
  clearRoom();
  const positions = [[80, 80], [200, 80], [350, 80], [80, 250], [250, 300]];
  s.furniture.forEach((fname, idx) => {
    const def = FURNITURE_CATALOG.find(f => f.name === fname);
    if (def && positions[idx]) {
      placeFurniture(def.id, positions[idx][0] + def.w / 2, positions[idx][1] + def.h / 2);
    }
  });

  // Update button state
  const applyBtn = document.getElementById(`apply-btn-${index}`);
  applyBtn.textContent = '✅ Applied!';
  applyBtn.classList.add('applied');
  document.getElementById(`sc_${index}`).classList.add('applied');

  showNotification(`✨ "${s.title}" applied to your room!`, 'success');
  setTimeout(() => switchMode('design'), 1200);
}

function previewSuggestion(index, e) {
  e.stopPropagation();
  const suggestions = _getCurrentSuggestions();
  if (!suggestions) return;
  const s = suggestions[index];

  // Quick preview — just update wall colour and lighting
  document.getElementById('wall-back').style.background = s.wall;
  document.getElementById('brightness-slider').value    = s.mood.b;
  document.getElementById('warmth-slider').value        = s.mood.w;
  initSliderGradients();
  updateLighting();
  showNotification(`👁 Previewing "${s.title}"`, 'success');
}

/** Resolve which suggestion set is currently active */
function _getCurrentSuggestions() {
  const prompt = document.getElementById('style-prompt').value.trim();
  return AI_SUGGESTIONS_DB[_resolveStyleKey(prompt)] || null;
}

// ─── Save Modal ───────────────────────────────────────────────────────────────

function saveDesign() {
  const summary = document.getElementById('saved-summary');
  summary.innerHTML = `
    <div style="font-size:13px;color:var(--text-1)">
      <div style="margin-bottom:6px"><b>Items placed:</b> ${state.placedItems.length}</div>
      <div style="margin-bottom:6px"><b>Furniture:</b> ${state.placedItems.map(i => i.name).join(', ') || 'None'}</div>
      <div><b>Wall color:</b> ${state.wallColors.back}</div>
    </div>
  `;
  document.getElementById('save-modal').style.display = 'flex';
  showNotification('💾 Design saved successfully!', 'success');
}
