/**
 * inspector.js — Item selection, movement, rotation, resize, delete.
 * Handles all interactions on already-placed furniture items.
 * MetaDome AI Room Designer
 */

// ─── Selection ───────────────────────────────────────────────────────────────

function selectItem(id) {
  document.querySelectorAll('.placed-item').forEach(el => el.classList.remove('selected'));
  state.selectedId = id;
  const el = document.getElementById(id);
  if (el) el.classList.add('selected');
  document.getElementById('panel-inspector').style.display = 'block';
  _refreshInspector();
}

function deselectItem() {
  document.querySelectorAll('.placed-item').forEach(el => el.classList.remove('selected'));
  state.selectedId = null;
  document.getElementById('panel-inspector').style.display = 'none';
}

/** Rebuild the inspector panel content for the selected item */
function _refreshInspector() {
  if (!state.selectedId) return;
  const item = state.placedItems.find(i => i.id === state.selectedId);
  if (!item) return;

  document.getElementById('inspector-content').innerHTML = `
    <div class="inspector-emoji">${item.emoji}</div>
    <div class="inspector-item-name">${item.name}</div>
    <div class="inspector-prop"><span>Position</span><span>${Math.round(item.x)}, ${Math.round(item.y)}</span></div>
    <div class="inspector-prop"><span>Size</span><span>${Math.round(item.w)} × ${Math.round(item.h)} px</span></div>
    <div class="inspector-prop"><span>Rotation</span><span>${item.rotation}°</span></div>
    <div class="inspector-rotate-row">
      <button class="rotate-btn" onclick="rotateItem('${item.id}', -45)">↺ -45°</button>
      <button class="rotate-btn" onclick="rotateItem('${item.id}',  90)">↻ 90°</button>
      <button class="rotate-btn" onclick="rotateItem('${item.id}', 180)">⟳ Flip</button>
    </div>
    <button class="delete-item-btn" onclick="deleteItem('${item.id}')">🗑 Remove Item</button>
  `;
}

// ─── Move (drag placed item) ──────────────────────────────────────────────────

function startMovePlacedItem(e, id) {
  // Ignore clicks on the resize handle or control buttons
  if (e.target.classList.contains('resize-handle') ||
      e.target.classList.contains('item-ctrl-btn')) return;

  e.stopPropagation();
  selectItem(id);

  const el   = document.getElementById(id);
  const rect = el.getBoundingClientRect();
  state.draggingPlacedId = id;
  state.dragOffsetX = e.clientX - rect.left;
  state.dragOffsetY = e.clientY - rect.top;

  document.addEventListener('mousemove', _movePlacedItem);
  document.addEventListener('mouseup',   _stopMovePlacedItem);
}

function _movePlacedItem(e) {
  if (!state.draggingPlacedId) return;
  const item     = state.placedItems.find(i => i.id === state.draggingPlacedId);
  const room     = document.getElementById('room');
  const roomRect = room.getBoundingClientRect();

  let nx = e.clientX - roomRect.left - state.dragOffsetX;
  let ny = e.clientY - roomRect.top  - state.dragOffsetY;

  if (state.snapToGrid) {
    nx = Math.round(nx / state.snapSize) * state.snapSize;
    ny = Math.round(ny / state.snapSize) * state.snapSize;
  }

  nx = Math.max(0, Math.min(nx, roomRect.width  - item.w));
  ny = Math.max(0, Math.min(ny, roomRect.height - item.h));

  item.x = nx;
  item.y = ny;

  const el = document.getElementById(item.id);
  el.style.left = nx + 'px';
  el.style.top  = ny + 'px';
  _refreshInspector();
}

function _stopMovePlacedItem() {
  state.draggingPlacedId = null;
  document.removeEventListener('mousemove', _movePlacedItem);
  document.removeEventListener('mouseup',   _stopMovePlacedItem);
}

// ─── Resize ───────────────────────────────────────────────────────────────────

function initResizeHandle(id) {
  const handle = document.getElementById('rh_' + id);
  if (!handle) return;

  handle.addEventListener('mousedown', e => {
    e.stopPropagation();
    e.preventDefault();

    const item   = state.placedItems.find(i => i.id === id);
    const startX = e.clientX;
    const startY = e.clientY;
    const origW  = item.w;
    const origH  = item.h;

    const onMove = ev => {
      item.w = Math.max(40, origW + ev.clientX - startX);
      item.h = Math.max(40, origH + ev.clientY - startY);
      const el = document.getElementById(id);
      el.style.width  = item.w + 'px';
      el.style.height = item.h + 'px';
    };

    const onUp = () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup',   onUp);
      updateStats();
    };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup',   onUp);
  });
}

// ─── Rotate ───────────────────────────────────────────────────────────────────

function rotateItem(id, deg) {
  const item = state.placedItems.find(i => i.id === id);
  if (!item) return;
  item.rotation = (item.rotation + deg + 360) % 360;
  document.getElementById(id).style.transform = `rotate(${item.rotation}deg)`;
  _refreshInspector();
}

// ─── Duplicate ────────────────────────────────────────────────────────────────

function duplicateItem(id) {
  const item = state.placedItems.find(i => i.id === id);
  if (!item) return;
  placeFurniture(item.catalogId, item.x + item.w + 10 + item.w / 2, item.y + item.h / 2);
}

// ─── Delete ───────────────────────────────────────────────────────────────────

function deleteItem(id) {
  saveHistory();
  state.placedItems = state.placedItems.filter(i => i.id !== id);

  const el = document.getElementById(id);
  if (el) {
    el.style.transition = 'all 0.2s';
    el.style.transform  = (el.style.transform || '') + ' scale(0)';
    el.style.opacity    = '0';
    setTimeout(() => el.remove(), 200);
  }

  if (state.selectedId === id) {
    state.selectedId = null;
    document.getElementById('panel-inspector').style.display = 'none';
  }

  updateStats();
  showToast('Item removed');
}

function clearRoom() {
  saveHistory();
  state.placedItems = [];
  document.querySelectorAll('.placed-item').forEach(el => el.remove());
  deselectItem();
  updateStats();
  showNotification('🧹 Room cleared!', 'warning');
}
