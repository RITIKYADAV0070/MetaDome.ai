/**
 * furniture.js — Furniture catalog rendering, drag & drop,
 * placement on the room canvas, and catalog filtering.
 * MetaDome AI Room Designer
 */

/** Render the furniture catalog grid, optionally filtered */
function buildFurnitureGrid(category) {
  const grid  = document.getElementById('furniture-grid');
  const query = document.getElementById('furniture-search').value.toLowerCase();

  const items = FURNITURE_CATALOG.filter(f =>
    (category === 'all' || f.category === category) &&
    (f.name.toLowerCase().includes(query) || f.category.includes(query))
  );

  grid.innerHTML = items.map(f => `
    <div class="furniture-item"
         id="cat-${f.id}"
         draggable="true"
         onmousedown="startCatalogDrag(event, '${f.id}')"
         title="${f.name} — Drag to place">
      <div class="furniture-emoji">${f.emoji}</div>
      <div class="furniture-name">${f.name}</div>
      <div class="furniture-size">${f.w}×${f.h}cm</div>
      <div class="furniture-price">${f.price}</div>
    </div>
  `).join('');
}

/** Filter by category chip click */
function filterCategory(cat, btn) {
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  buildFurnitureGrid(cat);
}

/** Filter by search input */
function filterFurniture() {
  buildFurnitureGrid('all');
}

// ─── Catalog Drag (mouse-based ghost drag) ───────────────────────────────────

let _catalogDragGhost = null;

function startCatalogDrag(e, id) {
  if (e.button !== 0) return;
  e.preventDefault();

  state.draggingCatalogId = id;
  const def = FURNITURE_CATALOG.find(f => f.id === id);

  // Create a floating emoji ghost that follows the cursor
  _catalogDragGhost = document.createElement('div');
  _catalogDragGhost.style.cssText =
    'position:fixed;pointer-events:none;z-index:9000;font-size:36px;opacity:0.85;transform:scale(1.2);';
  _catalogDragGhost.textContent = def.emoji;
  document.body.appendChild(_catalogDragGhost);

  _moveCatalogGhost(e);
  document.addEventListener('mousemove', _moveCatalogGhost);
  document.addEventListener('mouseup', _endCatalogDrag);
  document.getElementById('drop-zone').classList.add('drag-over');
}

function _moveCatalogGhost(e) {
  if (!_catalogDragGhost) return;
  _catalogDragGhost.style.left = (e.clientX - 20) + 'px';
  _catalogDragGhost.style.top  = (e.clientY - 20) + 'px';
}

function _endCatalogDrag(e) {
  document.removeEventListener('mousemove', _moveCatalogGhost);
  document.removeEventListener('mouseup', _endCatalogDrag);
  document.getElementById('drop-zone').classList.remove('drag-over');

  if (_catalogDragGhost) {
    _catalogDragGhost.remove();
    _catalogDragGhost = null;
  }

  if (!state.draggingCatalogId) return;

  const room     = document.getElementById('room');
  const roomRect = room.getBoundingClientRect();
  const x = e.clientX - roomRect.left;
  const y = e.clientY - roomRect.top;

  // Only place if released inside the room
  if (x > 0 && x < roomRect.width && y > 0 && y < roomRect.height) {
    placeFurniture(state.draggingCatalogId, x, y);
  }
  state.draggingCatalogId = null;
}

// ─── HTML5 drag fallback ─────────────────────────────────────────────────────

function onDragOver(e) {
  e.preventDefault();
  e.dataTransfer.dropEffect = 'copy';
}
function onDragLeave(e) {
  e.currentTarget.classList.remove('drag-over');
}
function onDrop(e) {
  e.preventDefault();
  const id = e.dataTransfer.getData('text/plain');
  if (!id) return;
  const room = document.getElementById('room');
  const rect = room.getBoundingClientRect();
  placeFurniture(id, e.clientX - rect.left, e.clientY - rect.top);
}

// ─── Place furniture on the canvas ──────────────────────────────────────────

function placeFurniture(catalogId, dropX, dropY) {
  const def = FURNITURE_CATALOG.find(f => f.id === catalogId);
  if (!def) return;

  saveHistory();

  let x = dropX - def.w / 2;
  let y = dropY - def.h / 2;

  if (state.snapToGrid) {
    x = Math.round(x / state.snapSize) * state.snapSize;
    y = Math.round(y / state.snapSize) * state.snapSize;
  }

  const item = {
    id: 'item_' + (state.nextId++),
    catalogId,
    name:     def.name,
    emoji:    def.emoji,
    x:        Math.max(0, x),
    y:        Math.max(0, y),
    w:        def.w,
    h:        def.h,
    rotation: 0,
  };

  state.placedItems.push(item);
  renderPlacedItem(item);
  updateStats();
  showToast(`${def.emoji} ${def.name} placed!`);
  showNotification(`✅ ${def.name} added to your room`, 'success');
}

/** Build and append a placed-item DOM element */
function renderPlacedItem(item) {
  const dropZone = document.querySelector('#room .drop-zone');
  const el = document.createElement('div');
  el.className  = 'placed-item';
  el.id         = item.id;
  el.style.cssText = `left:${item.x}px;top:${item.y}px;width:${item.w}px;height:${item.h}px;transform:rotate(${item.rotation}deg);`;

  el.innerHTML = `
    <div class="item-controls">
      <button class="item-ctrl-btn" onclick="rotateItem('${item.id}', -45)" title="Rotate left">↺</button>
      <button class="item-ctrl-btn" onclick="rotateItem('${item.id}',  45)" title="Rotate right">↻</button>
      <button class="item-ctrl-btn" onclick="duplicateItem('${item.id}')"   title="Duplicate">⊕</button>
      <button class="item-ctrl-btn danger" onclick="deleteItem('${item.id}')" title="Delete">✕</button>
    </div>
    <div class="item-emoji">${item.emoji}</div>
    <div class="item-label">${item.name}</div>
    <div class="resize-handle" id="rh_${item.id}"></div>
  `;

  el.addEventListener('mousedown', e => startMovePlacedItem(e, item.id));
  dropZone.appendChild(el);
  initResizeHandle(item.id);
}
