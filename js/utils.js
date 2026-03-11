/**
 * utils.js — Shared utility functions.
 * Toast notifications, undo/redo history, delay helper.
 * MetaDome AI Room Designer
 */

/** Show a small in-canvas toast message */
function showToast(msg) {
  const toast = document.getElementById('action-toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 2000);
}

/** Push a desktop-style notification to the bottom-right stack */
function showNotification(msg, type = 'info') {
  const stack = document.getElementById('notification-stack');
  const el = document.createElement('div');
  el.className = `notification ${type}`;
  el.innerHTML = `<span>${msg}</span>`;
  stack.appendChild(el);
  setTimeout(() => {
    el.classList.add('fade-out');
    setTimeout(() => el.remove(), 300);
  }, 3500);
}

/** Save a deep-clone of current placed items to history */
function saveHistory() {
  state.history.push(JSON.stringify(state.placedItems.map(i => ({ ...i }))));
  if (state.history.length > 20) state.history.shift();
}

/** Undo the last placement / delete / clear action */
function undoAction() {
  if (!state.history.length) {
    showToast('Nothing to undo');
    return;
  }
  const prev = JSON.parse(state.history.pop());
  document.querySelectorAll('.placed-item').forEach(el => el.remove());
  state.placedItems = prev;
  prev.forEach(item => renderPlacedItem(item));
  deselectItem();
  updateStats();
  showToast('↩ Undo');
}

/** Promisified setTimeout — used for AI animation sequencing */
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/** Update room stats counters in the sidebar */
function updateStats() {
  document.getElementById('items-count').textContent = state.placedItems.length;
  const room = document.getElementById('room');
  const totalArea = room.offsetWidth * room.offsetHeight;
  const usedArea  = state.placedItems.reduce((sum, i) => sum + i.w * i.h, 0);
  const pct = Math.min(100, Math.round((usedArea / totalArea) * 100));
  document.getElementById('space-used').textContent = pct + '%';
}

/** Sync styled-slider gradient fill to current value */
function initSliderGradients() {
  document.querySelectorAll('.styled-slider').forEach(slider => {
    const syncGradient = () => {
      const pct = ((slider.value - slider.min) / (slider.max - slider.min)) * 100;
      slider.style.setProperty('--val', pct + '%');
    };
    syncGradient();
    slider.addEventListener('input', syncGradient);
  });
}
