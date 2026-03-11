/**
 * main.js — App entry point.
 * Bootstraps the splash screen, initialises all panels,
 * and registers global keyboard shortcuts.
 * MetaDome AI Room Designer
 */

document.addEventListener('DOMContentLoaded', () => {
  _initSplash();
  buildFurnitureGrid('all');
  buildColorSwatches('back');
  buildTextureGrid('back');
  updateLighting();
  initSliderGradients();
  _registerKeyboard();
  _registerRoomClickOut();
});

// ─── Splash Screen ────────────────────────────────────────────────────────────

function _initSplash() {
  // Generate floating particles
  const particleContainer = document.getElementById('splash-particles');
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = [
      `left:${Math.random() * 100}%`,
      `animation-delay:${Math.random() * 4}s`,
      `animation-duration:${3 + Math.random() * 4}s`,
      `opacity:${0.3 + Math.random() * 0.5}`,
      `background:hsl(${240 + Math.random() * 60},80%,70%)`,
    ].join(';');
    particleContainer.appendChild(p);
  }

  // Cycle loading text
  const loadingSteps = [
    'Initializing AI Engine...',
    'Loading Design Assets...',
    'Building Room Canvas...',
    'Warming Up Suggestions...',
    'Ready! ✨',
  ];
  let stepIndex = 0;
  const loadingText = document.getElementById('loading-text');
  const stepInterval = setInterval(() => {
    stepIndex++;
    if (stepIndex < loadingSteps.length) {
      loadingText.textContent = loadingSteps[stepIndex];
    }
  }, 500);

  // Dismiss splash and reveal app
  setTimeout(() => {
    clearInterval(stepInterval);
    const splash = document.getElementById('splash-screen');
    splash.classList.add('fade-out');
    setTimeout(() => {
      splash.style.display = 'none';
      const app = document.getElementById('app');
      app.style.display        = 'flex';
      app.style.flexDirection  = 'column';
      app.style.height         = '100vh';
      showNotification('🏠 Welcome to MetaDome AI Room Designer!', 'success');
    }, 600);
  }, 2800);
}

// ─── Global keyboard shortcuts ────────────────────────────────────────────────

function _registerKeyboard() {
  document.addEventListener('keydown', e => {
    // Ctrl/Cmd + Z → Undo
    if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
      e.preventDefault();
      undoAction();
    }
    // Delete → remove selected item
    if (e.key === 'Delete' && state.selectedId) {
      deleteItem(state.selectedId);
    }
    // Escape → deselect
    if (e.key === 'Escape') {
      deselectItem();
    }
  });
}

// ─── Click outside room → deselect ───────────────────────────────────────────

function _registerRoomClickOut() {
  document.getElementById('room').addEventListener('mousedown', e => {
    if (!e.target.closest('.placed-item')) deselectItem();
  });
}
