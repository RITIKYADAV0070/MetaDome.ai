/* ============================================================
   MetaDome AI Room Designer — app.js
   ============================================================ */

// ---- DATA ----
const FURNITURE_CATALOG = [
  { id:'sofa',      name:'Sectional Sofa', emoji:'🛋️', category:'seating', w:100, h:60,  price:'$899' },
  { id:'armchair',  name:'Armchair',       emoji:'🪑', category:'seating', w:55,  h:55,  price:'$349' },
  { id:'dining',    name:'Dining Chair',   emoji:'💺', category:'seating', w:45,  h:45,  price:'$199' },
  { id:'ctable',    name:'Coffee Table',   emoji:'🪵', category:'tables',  w:80,  h:50,  price:'$449' },
  { id:'dtable',    name:'Dining Table',   emoji:'🍽️', category:'tables',  w:100, h:70,  price:'$699' },
  { id:'desk',      name:'Work Desk',      emoji:'🖥️', category:'tables',  w:90,  h:50,  price:'$599' },
  { id:'bookshelf', name:'Bookshelf',      emoji:'📚', category:'storage', w:70,  h:30,  price:'$399' },
  { id:'wardrobe',  name:'Wardrobe',       emoji:'🚪', category:'storage', w:80,  h:40,  price:'$799' },
  { id:'tv',        name:'TV Cabinet',     emoji:'📺', category:'storage', w:90,  h:35,  price:'$549' },
  { id:'plant',     name:'Large Plant',    emoji:'🌿', category:'decor',   w:40,  h:40,  price:'$89'  },
  { id:'rug',       name:'Area Rug',       emoji:'🟫', category:'decor',   w:120, h:80,  price:'$249' },
  { id:'art',       name:'Wall Art',       emoji:'🖼️', category:'decor',   w:50,  h:50,  price:'$199' },
  { id:'lamp',      name:'Floor Lamp',     emoji:'💡', category:'lighting', w:35,  h:35,  price:'$149' },
  { id:'ceiling',   name:'Ceiling Light',  emoji:'🔆', category:'lighting', w:40,  h:40,  price:'$299' },
  { id:'bedframe',  name:'Bed Frame',      emoji:'🛏️', category:'seating', w:110, h:80,  price:'$999' },
];

const WALL_COLORS = {
  back: [
    { color:'#F5F0EB', name:'Ivory' },
    { color:'#E8E0D5', name:'Linen' },
    { color:'#D4C5B0', name:'Sand' },
    { color:'#C9B8A8', name:'Taupe' },
    { color:'#B5C4C1', name:'Sage' },
    { color:'#9DB5B2', name:'Mist' },
    { color:'#A8C0C0', name:'Cloud' },
    { color:'#C4B5C9', name:'Lavender' },
    { color:'#2C3E50', name:'Navy' },
    { color:'#1A1A2E', name:'Midnight' },
    { color:'#2D4A3E', name:'Forest' },
    { color:'#4A2D2D', name:'Brick' },
  ],
  floor: [
    { color:'#C9A87C', name:'Oak' },
    { color:'#8B6914', name:'Walnut' },
    { color:'#D4B896', name:'Pine' },
    { color:'#5C4033', name:'Mahogany' },
    { color:'#E8E0D5', name:'Marble' },
    { color:'#9E9E9E', name:'Concrete' },
    { color:'#607D8B', name:'Slate' },
    { color:'#F5F5F5', name:'White' },
    { color:'#1A1A1A', name:'Ebony' },
    { color:'#8D6E63', name:'Terracotta' },
  ]
};

const FLOOR_TEXTURES = [
  { id:'wood',      label:'Hardwood', css:'repeating-linear-gradient(90deg,#C9A87C 0px,#C9A87C 18px,#B8955C 18px,#B8955C 20px)' },
  { id:'tile',      label:'Ceramic Tile', css:'repeating-conic-gradient(#E8E0D5 0% 25%,#D4C8BA 0% 50%) 0 0 / 40px 40px' },
  { id:'marble',    label:'Marble', css:'linear-gradient(135deg,#f5f5f5 0%,#e0ddd8 40%,#f0ede8 60%,#ddd9d4 100%)' },
  { id:'concrete',  label:'Concrete', css:'linear-gradient(145deg,#9E9E9E,#bbb)' },
  { id:'carpet',    label:'Carpet', css:'repeating-linear-gradient(0deg,#8B7355 0px,#9E8668 2px,#8B7355 4px)' },
  { id:'herring',   label:'Herringbone', css:'repeating-linear-gradient(45deg,#C9A87C 0,#C9A87C 10px,#B8955C 10px,#B8955C 14px,transparent 14px,transparent 20px),repeating-linear-gradient(-45deg,#C9A87C 0,#C9A87C 10px,#B8955C 10px,#B8955C 14px,transparent 14px,transparent 20px)' },
];

const WALL_TEXTURES = [
  { id:'flat',    label:'Flat Paint', css:null },
  { id:'linen',   label:'Linen',     css:'repeating-linear-gradient(90deg,rgba(0,0,0,0.03) 0px,transparent 1px,transparent 4px)' },
  { id:'plaster', label:'Plaster',   css:'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'200\' height=\'200\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'200\' height=\'200\' filter=\'url(%23n)\' opacity=\'0.08\'/%3E%3C/svg%3E")' },
  { id:'brick',   label:'Exposed Brick', css:'repeating-linear-gradient(180deg,rgba(0,0,0,0.1) 0px,transparent 2px,transparent 22px,rgba(0,0,0,0.1) 22px),repeating-linear-gradient(90deg,rgba(0,0,0,0.07) 0px,transparent 2px,transparent 52px,rgba(0,0,0,0.07) 52px)' },
];

const AI_SUGGESTIONS_DB = {
  'modern minimalist': [
    { title:'Zen Minimal', match:97, desc:'Clean lines and open spaces define this serene retreat. Neutral whites and warm grays create a calming backdrop for carefully curated pieces.', wall:'#F8F6F3', floor:'wood', palette:['#F8F6F3','#E8E2DB','#C4B5A0','#4A4A4A','#8B7355'], furniture:['Sectional Sofa','Coffee Table','Floor Lamp','Large Plant','Area Rug'], mood:{b:85,w:40}, detail:{style:'Modern Minimalist', budget:'$2,800',size:'Medium',lighting:'Natural'} },
    { title:'Nordic White', match:93, desc:'Scandinavian purity meets modern functionality. White dominates with accent wood tones — effortlessly sophisticated.', wall:'#FFFFFF', floor:'wood', palette:['#FFFFFF','#F0EDE8','#D4C5A9','#2C2C2C','#6B8E7F'], furniture:['Sectional Sofa','Bookshelf','Large Plant','Ceiling Light','Area Rug'], mood:{b:90,w:30}, detail:{style:'Nordic White', budget:'$3,100',size:'Large',lighting:'Bright'} },
    { title:'Warm Minimal', match:88, desc:'Minimalism softened with earthy warmth. Sand tones and natural textures invite you to breathe and unwind.', wall:'#EDE8E1', floor:'herring', palette:['#EDE8E1','#C9B8A8','#8B7355','#3D3D3D','#A8C0C0'], furniture:['Armchair','Coffee Table','Floor Lamp','Wall Art','Large Plant'], mood:{b:75,w:55}, detail:{style:'Warm Minimal', budget:'$1,900',size:'Small',lighting:'Warm'} },
    { title:'Stone & Steel', match:84, desc:'Industrial minimalism with a soft touch. Concrete accents meet warm textiles for an urban sanctuary feel.', wall:'#D8D5D0', floor:'concrete', palette:['#D8D5D0','#9E9E9E','#4A4A4A','#8B7355','#607D8B'], furniture:['Work Desk','Bookshelf','Floor Lamp','Armchair','Large Plant'], mood:{b:70,w:35}, detail:{style:'Stone & Steel', budget:'$2,400',size:'Medium',lighting:'Cool'} },
    { title:'Mono Chrome', match:80, desc:'A bold monochromatic statement. One color, every shade — creating depth and drama through tone alone.', wall:'#F5F5F5', floor:'marble', palette:['#F5F5F5','#E0E0E0','#9E9E9E','#616161','#212121'], furniture:['Sectional Sofa','TV Cabinet','Ceiling Light','Area Rug','Wall Art'], mood:{b:80,w:20}, detail:{style:'Mono Chrome', budget:'$3,500',size:'Large',lighting:'Neutral'} },
  ],
  'cozy scandinavian': [
    { title:'Hygge Haven', match:96, desc:'The Danish art of coziness brought to life. Warm wood, soft textiles and gentle lighting create an intimate embrace.', wall:'#F2EDE5', floor:'wood', palette:['#F2EDE5','#D4C5A9','#8B6914','#4A3728','#9DB5B2'], furniture:['Sectional Sofa','Coffee Table','Floor Lamp','Area Rug','Large Plant'], mood:{b:65,w:70}, detail:{style:'Hygge', budget:'$2,600',size:'Medium',lighting:'Warm'} },
    { title:'Forest Cabin', match:91, desc:'Bring the outdoors inside. Deep greens, natural pine and earthy textures recreate the serenity of a woodland escape.', wall:'#2D4A3E', floor:'wood', palette:['#2D4A3E','#4A6741','#C9A87C','#F2EDE5','#8B6914'], furniture:['Armchair','Bookshelf','Floor Lamp','Large Plant','Area Rug'], mood:{b:55,w:75}, detail:{style:'Forest', budget:'$2,100',size:'Small',lighting:'Warm'} },
    { title:'Winter White', match:87, desc:'Crisp white like fresh snow, warmed by natural fibers and candlelight tones. Pure Scandinavian serenity.', wall:'#FFFFFF', floor:'pine', palette:['#FFFFFF','#F0EDE8','#E8D5C0','#C9A87C','#4A4A4A'], furniture:['Bed Frame','Floor Lamp','Large Plant','Wall Art','Area Rug'], mood:{b:80,w:60}, detail:{style:'Winter White', budget:'$3,000',size:'Large',lighting:'Neutral'} },
    { title:'Clay & Rye', match:82, desc:'Earthy clay walls pair with rye-colored wood for a tactile, grounded Nordic experience.', wall:'#C9B8A8', floor:'herring', palette:['#C9B8A8','#8B7355','#4A3728','#D4C5A9','#9DB5B2'], furniture:['Dining Table','Dining Chair','Floor Lamp','Large Plant','Wall Art'], mood:{b:70,w:65}, detail:{style:'Clay & Rye', budget:'$2,300',size:'Medium',lighting:'Warm'} },
    { title:'Blue Dusk', match:77, desc:'Inspired by Nordic twilight — cool slate blues with natural wood accents and soft ambient lighting.', wall:'#B5C4C1', floor:'wood', palette:['#B5C4C1','#9DB5B2','#607D8B','#F2EDE5','#8B7355'], furniture:['Sectional Sofa','Coffee Table','Ceiling Light','Area Rug','Large Plant'], mood:{b:60,w:45}, detail:{style:'Blue Dusk', budget:'$2,700',size:'Medium',lighting:'Cool'} },
  ],
  'bold maximalist': [
    { title:'Royal Velvet', match:95, desc:'Embrace abundance with lush jewel tones and layered textures. Emerald, gold, and deep plum coexist in opulent harmony.', wall:'#1A1A2E', floor:'marble', palette:['#1A1A2E','#4A1942','#8B4513','#DAA520','#2D4A3E'], furniture:['Sectional Sofa','Wardrobe','Ceiling Light','Wall Art','Area Rug'], mood:{b:50,w:80}, detail:{style:'Royal Maximalist', budget:'$5,500',size:'Large',lighting:'Dramatic'} },
    { title:'Tropical Baroque', match:90, desc:'An explosion of botanical prints and bold tropical colors. Maximalist joy through vivid plants and patterned textiles.', wall:'#2D4A3E', floor:'terracotta', palette:['#2D4A3E','#DAA520','#C0392B','#F0C040','#8B4513'], furniture:['Armchair','Coffee Table','Large Plant','Wall Art','Floor Lamp'], mood:{b:75,w:40}, detail:{style:'Tropical', budget:'$3,800',size:'Medium',lighting:'Warm'} },
    { title:'Art Deco Gold', match:88, desc:'The glamour of the 1920s reimagined. Geometric patterns, brass accents and rich burgundy create timeless drama.', wall:'#4A2D2D', floor:'marble', palette:['#4A2D2D','#DAA520','#1A1A1A','#F5F0EB','#8B4513'], furniture:['Dining Table','Dining Chair','Ceiling Light','Wall Art','Area Rug'], mood:{b:60,w:70}, detail:{style:'Art Deco', budget:'$6,200',size:'Large',lighting:'Dramatic'} },
    { title:'Eclectic Mix', match:83, desc:'No rules, all personality. A curated collection of beloved objects from different eras and cultures in one vibrant space.', wall:'#C4B5C9', floor:'carpet', palette:['#C4B5C9','#DAA520','#C0392B','#2D4A3E','#8B4513'], furniture:['Sectional Sofa','Bookshelf','Floor Lamp','Wall Art','Large Plant'], mood:{b:70,w:50}, detail:{style:'Eclectic', budget:'$4,100',size:'Medium',lighting:'Mixed'} },
    { title:'Maximalist Canvas', match:78, desc:'Every wall a painting, every corner a story. Bold statement art and rich color create a gallery-like atmosphere.', wall:'#2C3E50', floor:'wood', palette:['#2C3E50','#E74C3C','#F39C12','#27AE60','#9B59B6'], furniture:['Armchair','Bookshelf','Floor Lamp','Wall Art','Area Rug'], mood:{b:55,w:60}, detail:{style:'Gallery', budget:'$3,600',size:'Medium',lighting:'Dramatic'} },
  ],
  'industrial chic': [
    { title:'Urban Loft', match:94, desc:'Raw steel meets warm wood in this quintessential industrial space. Exposed brick, factory windows, and leather accents define modern city living.', wall:'#3D3D3D', floor:'concrete', palette:['#3D3D3D','#8B7355','#B0BEC5','#4A3728','#9E9E9E'], furniture:['Work Desk','Bookshelf','Armchair','Floor Lamp','Area Rug'], mood:{b:45,w:30}, detail:{style:'Industrial Loft', budget:'$3,400',size:'Large',lighting:'Cool'} },
    { title:'Factory Fresh', match:89, desc:'Clean industrial lines softened by textile warmth. A working space that doubles as a stylish living area.', wall:'#607D8B', floor:'concrete', palette:['#607D8B','#455A64','#8B7355','#F5F0EB','#9E9E9E'], furniture:['Dining Table','TV Cabinet','Floor Lamp','Wall Art','Ceiling Light'], mood:{b:55,w:25}, detail:{style:'Factory', budget:'$2,900',size:'Medium',lighting:'Neutral'} },
    { title:'Dark Steel', match:85, desc:'Monochromatic dark palette with metallic accents. Sleek, powerful, and unapologetically masculine.', wall:'#1A1A1A', floor:'concrete', palette:['#1A1A1A','#2C2C2C','#607D8B','#9E9E9E','#8B7355'], furniture:['Sectional Sofa','Bookshelf','Ceiling Light','Area Rug','Work Desk'], mood:{b:35,w:20}, detail:{style:'Dark Industrial', budget:'$3,100',size:'Large',lighting:'Minimal'} },
    { title:'Warm Factory', match:80, desc:'Industrial bones with a warm heart. Edison bulbs, worn leather, and reclaimed wood soften the raw aesthetic.', wall:'#4A3728', floor:'wood', palette:['#4A3728','#8B7355','#DAA520','#3D3D3D','#B0A090'], furniture:['Armchair','Coffee Table','Floor Lamp','Wall Art','Large Plant'], mood:{b:50,w:75}, detail:{style:'Warm Industrial', budget:'$2,700',size:'Medium',lighting:'Warm'} },
    { title:'Pipe Dream', match:76, desc:'Exposed pipe detailing and raw metal create authentic industrial character, balanced by soft textiles and natural plants.', wall:'#9E9E9E', floor:'herring', palette:['#9E9E9E','#607D8B','#4A3728','#C9A87C','#1A1A1A'], furniture:['Work Desk','Bookshelf','Large Plant','Floor Lamp','Area Rug'], mood:{b:60,w:35}, detail:{style:'Pipe & Wood', budget:'$2,400',size:'Small',lighting:'Mixed'} },
  ],
  'biophilic nature': [
    { title:'Living Forest', match:96, desc:'Bring the forest inside. Lush botanical layering, organic materials, and nature-inspired colors create a living, breathing sanctuary.', wall:'#2D4A3E', floor:'wood', palette:['#2D4A3E','#4A6741','#8B6914','#C9A87C','#A8C0BB'], furniture:['Armchair','Coffee Table','Large Plant','Floor Lamp','Area Rug'], mood:{b:65,w:60}, detail:{style:'Biophilic', budget:'$2,900',size:'Medium',lighting:'Natural'} },
    { title:'Earthy Oasis', match:92, desc:'Terracotta, clay, and sand tones echo the earth. Stone textures and organic forms ground this space in natural beauty.', wall:'#C9A880', floor:'terracotta', palette:['#C9A880','#8B6914','#4A3728','#2D4A3E','#D4C5A9'], furniture:['Dining Table','Large Plant','Ceiling Light','Area Rug','Wall Art'], mood:{b:70,w:65}, detail:{style:'Earth Oasis', budget:'$2,500',size:'Medium',lighting:'Warm'} },
    { title:'Bamboo Zen', match:88, desc:'Japanese wabi-sabi meets tropical bamboo. Minimal, natural, and deeply peaceful with green accents that calm the mind.', wall:'#B5C4B1', floor:'wood', palette:['#B5C4B1','#8B9E7D','#C9A87C','#4A6741','#F5F0EB'], furniture:['Armchair','Coffee Table','Large Plant','Wall Art','Area Rug'], mood:{b:75,w:55}, detail:{style:'Bamboo Zen', budget:'$2,200',size:'Small',lighting:'Natural'} },
    { title:'Desert Bloom', match:83, desc:'The warm palette of a desert sunrise — terracotta, sage, and bleached bone — with cactus textures and handcrafted details.', wall:'#D4A574', floor:'terracotta', palette:['#D4A574','#8B6914','#9DB5B2','#C9A87C','#4A6741'], furniture:['Sectional Sofa','Large Plant','Floor Lamp','Area Rug','Wall Art'], mood:{b:80,w:60}, detail:{style:'Desert Bloom', budget:'$2,700',size:'Medium',lighting:'Warm'} },
    { title:'River Stone', match:79, desc:'Smooth stone textures and cool water tones create a spa-like tranquility. Nature distilled to its purest elements.', wall:'#A8C0BB', floor:'slate', palette:['#A8C0BB','#607D8B','#9E9E9E','#F5F0EB','#4A6741'], furniture:['Bed Frame','Large Plant','Ceiling Light','Area Rug','Armchair'], mood:{b:70,w:40}, detail:{style:'River Stone', budget:'$3,100',size:'Large',lighting:'Natural'} },
  ],
  'art deco luxury': [
    { title:'Gatsby Gold', match:97, desc:'The golden age of glamour reimagined. Black lacquer, gilded edges, and geometric opulence speak to a timeless luxury.', wall:'#1A1A2E', floor:'marble', palette:['#1A1A2E','#DAA520','#F5F0EB','#4A1942','#8B4513'], furniture:['Dining Table','Dining Chair','Ceiling Light','Wall Art','Area Rug'], mood:{b:55,w:75}, detail:{style:'Art Deco', budget:'$7,500',size:'Large',lighting:'Dramatic'} },
    { title:'Champagne Suite', match:92, desc:'Champagne tones and brushed brass create an understated luxury. Geometric motifs in every detail — subtly extraordinary.', wall:'#F0D5A0', floor:'marble', palette:['#F0D5A0','#DAA520','#F5F0EB','#C9A87C','#4A3728'], furniture:['Sectional Sofa','Coffee Table','Floor Lamp','Wall Art','Area Rug'], mood:{b:75,w:80}, detail:{style:'Champagne', budget:'$6,000',size:'Large',lighting:'Warm'} },
    { title:'Midnight Velvet', match:88, desc:'Deep jewel tones wrapped in velvet luxury. Emerald, sapphire, and onyx create a space fit for royalty.', wall:'#1A2E4A', floor:'marble', palette:['#1A2E4A','#2D4A3E','#DAA520','#C4B5C9','#8B4513'], furniture:['Armchair','Bookshelf','Ceiling Light','Wall Art','Area Rug'], mood:{b:45,w:80}, detail:{style:'Midnight Velvet', budget:'$5,800',size:'Medium',lighting:'Dramatic'} },
    { title:'Palm Beach Deco', match:84, desc:'Sun-drenched Art Deco inspired by 1940s Florida. Coral, turquoise, and tropical accents make luxury feel effortless.', wall:'#C4B5C9', floor:'marble', palette:['#C4B5C9','#9DB5B2','#DAA520','#D4A574','#F5F0EB'], furniture:['Dining Table','Armchair','Large Plant','Ceiling Light','Area Rug'], mood:{b:85,w:50}, detail:{style:'Palm Beach', budget:'$5,200',size:'Large',lighting:'Bright'} },
    { title:'Black Onyx', match:79, desc:'A bold statement in black, white and gold. Geometry is form and decoration — dramatic, confident, unforgettable.', wall:'#1A1A1A', floor:'marble', palette:['#1A1A1A','#F5F5F5','#DAA520','#9E9E9E','#4A4A4A'], furniture:['TV Cabinet','Sectional Sofa','Ceiling Light','Wall Art','Area Rug'], mood:{b:40,w:60}, detail:{style:'Black Onyx', budget:'$6,800',size:'Large',lighting:'Dramatic'} },
  ],
};

// ---- STATE ----
const state = {
  placedItems: [],
  selectedId: null,
  nextId: 1,
  draggingCatalogId: null,
  draggingPlacedId: null,
  dragOffsetX: 0,
  dragOffsetY: 0,
  currentWall: 'back',
  gridVisible: false,
  snapToGrid: false,
  snapSize: 50,
  history: [],
  brightness: 75,
  warmth: 50,
  wallColors: { back: '#F5F0EB', left: '#EDE8E1' },
  wallTextures: { back: 'flat', left: 'flat' },
  floorColor: '#C9A87C',
  floorTexture: 'wood',
  currentMode: 'design',
};

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  initSplash();
  buildFurnitureGrid('all');
  buildColorSwatches('back');
  buildTextureGrid('back');
  updateLighting();
  initSliderGradients();
});

function initSplash() {
  // Particles
  const container = document.getElementById('splash-particles');
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `left:${Math.random()*100}%;animation-delay:${Math.random()*4}s;animation-duration:${3+Math.random()*4}s;opacity:${0.3+Math.random()*0.5};background:hsl(${240+Math.random()*60},80%,70%)`;
    container.appendChild(p);
  }
  // Loading steps
  const steps = ['Initializing AI Engine...','Loading Design Assets...','Building 3D Room…','Warming Up Suggestions...','Ready! ✨'];
  let si = 0;
  const lt = document.getElementById('loading-text');
  const iv = setInterval(() => {
    si++;
    if (si < steps.length) lt.textContent = steps[si];
  }, 500);
  setTimeout(() => {
    clearInterval(iv);
    const splash = document.getElementById('splash-screen');
    splash.classList.add('fade-out');
    setTimeout(() => {
      splash.style.display = 'none';
      document.getElementById('app').style.display = 'flex';
      document.getElementById('app').style.flexDirection = 'column';
      document.getElementById('app').style.height = '100vh';
      showNotification('🏠 Welcome to MetaDome AI Room Designer!', 'success');
    }, 600);
  }, 2800);
}

function initSliderGradients() {
  document.querySelectorAll('.styled-slider').forEach(s => {
    const update = () => {
      const pct = ((s.value - s.min) / (s.max - s.min)) * 100;
      s.style.setProperty('--val', pct + '%');
    };
    update();
    s.addEventListener('input', update);
  });
}

// ---- MODE SWITCHING ----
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

// ---- FURNITURE GRID ----
function buildFurnitureGrid(category) {
  const grid = document.getElementById('furniture-grid');
  const query = document.getElementById('furniture-search').value.toLowerCase();
  const items = FURNITURE_CATALOG.filter(f =>
    (category === 'all' || f.category === category) &&
    (f.name.toLowerCase().includes(query) || f.category.includes(query))
  );
  grid.innerHTML = items.map(f => `
    <div class="furniture-item" id="cat-${f.id}" draggable="true"
      onmousedown="startCatalogDrag(event,'${f.id}')"
      title="${f.name} — Drag to place">
      <div class="furniture-emoji">${f.emoji}</div>
      <div class="furniture-name">${f.name}</div>
      <div class="furniture-size">${f.w}×${f.h}cm</div>
      <div class="furniture-price">${f.price}</div>
    </div>
  `).join('');
}

function filterCategory(cat, btn) {
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  buildFurnitureGrid(cat);
}

function filterFurniture(q) {
  buildFurnitureGrid('all');
}

// ---- DRAG FROM CATALOG ----
let catalogDragGhost = null;
function startCatalogDrag(e, id) {
  if (e.button !== 0) return;
  e.preventDefault();
  state.draggingCatalogId = id;
  const f = FURNITURE_CATALOG.find(x => x.id === id);
  catalogDragGhost = document.createElement('div');
  catalogDragGhost.style.cssText = `position:fixed;pointer-events:none;z-index:9000;font-size:36px;opacity:0.8;transform:scale(1.2);transition:transform 0.1s;`;
  catalogDragGhost.textContent = f.emoji;
  document.body.appendChild(catalogDragGhost);
  moveCatalogGhost(e);
  document.addEventListener('mousemove', moveCatalogGhost);
  document.addEventListener('mouseup', endCatalogDrag);
  document.getElementById('drop-zone').classList.add('drag-over');
}

function moveCatalogGhost(e) {
  if (!catalogDragGhost) return;
  catalogDragGhost.style.left = (e.clientX - 20) + 'px';
  catalogDragGhost.style.top = (e.clientY - 20) + 'px';
}

function endCatalogDrag(e) {
  document.removeEventListener('mousemove', moveCatalogGhost);
  document.removeEventListener('mouseup', endCatalogDrag);
  document.getElementById('drop-zone').classList.remove('drag-over');
  if (catalogDragGhost) { catalogDragGhost.remove(); catalogDragGhost = null; }
  const room = document.getElementById('room');
  const rect = room.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  if (x > 0 && x < rect.width && y > 0 && y < rect.height && state.draggingCatalogId) {
    placeFurniture(state.draggingCatalogId, x, y);
  }
  state.draggingCatalogId = null;
}

// ---- HTML5 Drag Fallback ----
function onDragOver(e) { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; }
function onDragLeave(e) { e.currentTarget.classList.remove('drag-over'); }
function onDrop(e) {
  e.preventDefault();
  const id = e.dataTransfer.getData('text/plain');
  if (!id) return;
  const room = document.getElementById('room');
  const rect = room.getBoundingClientRect();
  placeFurniture(id, e.clientX - rect.left, e.clientY - rect.top);
}

// ---- PLACE FURNITURE ----
function placeFurniture(catalogId, x, y) {
  const def = FURNITURE_CATALOG.find(f => f.id === catalogId);
  if (!def) return;
  saveHistory();
  const item = {
    id: 'item_' + (state.nextId++),
    catalogId,
    name: def.name,
    emoji: def.emoji,
    x: Math.max(0, x - def.w/2),
    y: Math.max(0, y - def.h/2),
    w: def.w,
    h: def.h,
    rotation: 0,
  };
  if (state.snapToGrid) {
    item.x = Math.round(item.x / state.snapSize) * state.snapSize;
    item.y = Math.round(item.y / state.snapSize) * state.snapSize;
  }
  state.placedItems.push(item);
  renderPlacedItem(item);
  updateStats();
  showToast(`${def.emoji} ${def.name} placed!`);
  showNotification(`✅ ${def.name} added to your room`, 'success');
}

function renderPlacedItem(item) {
  const room = document.getElementById('room');
  const el = document.createElement('div');
  el.className = 'placed-item';
  el.id = item.id;
  el.style.cssText = `left:${item.x}px;top:${item.y}px;width:${item.w}px;height:${item.h}px;transform:rotate(${item.rotation}deg);`;
  el.innerHTML = `
    <div class="item-controls">
      <button class="item-ctrl-btn" onclick="rotateItem('${item.id}',-45)" title="Rotate left">↺</button>
      <button class="item-ctrl-btn" onclick="rotateItem('${item.id}',45)" title="Rotate right">↻</button>
      <button class="item-ctrl-btn" onclick="duplicateItem('${item.id}')" title="Duplicate">⊕</button>
      <button class="item-ctrl-btn danger" onclick="deleteItem('${item.id}')" title="Delete">✕</button>
    </div>
    <div class="item-emoji">${item.emoji}</div>
    <div class="item-label">${item.name}</div>
    <div class="resize-handle" id="rh_${item.id}"></div>
  `;
  el.addEventListener('mousedown', e => startMovePlacedItem(e, item.id));
  room.querySelector('.drop-zone').appendChild(el);
  initResizeHandle(item.id);
}

// ---- MOVE PLACED ITEMS ----
function startMovePlacedItem(e, id) {
  if (e.target.classList.contains('resize-handle') || e.target.classList.contains('item-ctrl-btn')) return;
  e.stopPropagation();
  selectItem(id);
  const item = state.placedItems.find(i => i.id === id);
  const el = document.getElementById(id);
  const rect = el.getBoundingClientRect();
  state.draggingPlacedId = id;
  state.dragOffsetX = e.clientX - rect.left;
  state.dragOffsetY = e.clientY - rect.top;
  document.addEventListener('mousemove', movePlacedItem);
  document.addEventListener('mouseup', stopMovePlacedItem);
}

function movePlacedItem(e) {
  if (!state.draggingPlacedId) return;
  const item = state.placedItems.find(i => i.id === state.draggingPlacedId);
  const room = document.getElementById('room');
  const roomRect = room.getBoundingClientRect();
  let nx = e.clientX - roomRect.left - state.dragOffsetX;
  let ny = e.clientY - roomRect.top - state.dragOffsetY;
  if (state.snapToGrid) {
    nx = Math.round(nx / state.snapSize) * state.snapSize;
    ny = Math.round(ny / state.snapSize) * state.snapSize;
  }
  nx = Math.max(0, Math.min(nx, roomRect.width - item.w));
  ny = Math.max(0, Math.min(ny, roomRect.height - item.h));
  item.x = nx; item.y = ny;
  const el = document.getElementById(item.id);
  el.style.left = nx + 'px';
  el.style.top = ny + 'px';
  updateInspector();
}

function stopMovePlacedItem() {
  state.draggingPlacedId = null;
  document.removeEventListener('mousemove', movePlacedItem);
  document.removeEventListener('mouseup', stopMovePlacedItem);
}

// ---- RESIZE ----
function initResizeHandle(id) {
  const handle = document.getElementById('rh_' + id);
  if (!handle) return;
  handle.addEventListener('mousedown', e => {
    e.stopPropagation(); e.preventDefault();
    const item = state.placedItems.find(i => i.id === id);
    const startX = e.clientX, startY = e.clientY;
    const startW = item.w, startH = item.h;
    const onMove = ev => {
      item.w = Math.max(40, startW + ev.clientX - startX);
      item.h = Math.max(40, startH + ev.clientY - startY);
      const el = document.getElementById(id);
      el.style.width = item.w + 'px';
      el.style.height = item.h + 'px';
    };
    const onUp = () => { document.removeEventListener('mousemove', onMove); document.removeEventListener('mouseup', onUp); updateStats(); };
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  });
}

// ---- SELECT / DESELECT ----
function selectItem(id) {
  document.querySelectorAll('.placed-item').forEach(e => e.classList.remove('selected'));
  state.selectedId = id;
  const el = document.getElementById(id);
  if (el) el.classList.add('selected');
  document.getElementById('panel-inspector').style.display = 'block';
  updateInspector();
}

function deselectItem() {
  document.querySelectorAll('.placed-item').forEach(e => e.classList.remove('selected'));
  state.selectedId = null;
  document.getElementById('panel-inspector').style.display = 'none';
}

function updateInspector() {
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
      <button class="rotate-btn" onclick="rotateItem('${item.id}',-45)">↺ -45°</button>
      <button class="rotate-btn" onclick="rotateItem('${item.id}',90)">↻ 90°</button>
      <button class="rotate-btn" onclick="rotateItem('${item.id}',180)">⟳ Flip</button>
    </div>
    <button class="delete-item-btn" onclick="deleteItem('${item.id}')">🗑 Remove Item</button>
  `;
}

function rotateItem(id, deg) {
  const item = state.placedItems.find(i => i.id === id);
  if (!item) return;
  item.rotation = (item.rotation + deg + 360) % 360;
  document.getElementById(id).style.transform = `rotate(${item.rotation}deg)`;
  updateInspector();
}

function duplicateItem(id) {
  const item = state.placedItems.find(i => i.id === id);
  if (!item) return;
  placeFurniture(item.catalogId, item.x + item.w + 10 + item.w/2, item.y + item.h/2);
}

function deleteItem(id) {
  saveHistory();
  state.placedItems = state.placedItems.filter(i => i.id !== id);
  const el = document.getElementById(id);
  if (el) { el.style.transform += ' scale(0)'; el.style.opacity = '0'; el.style.transition = 'all 0.2s'; setTimeout(() => el.remove(), 200); }
  if (state.selectedId === id) { state.selectedId = null; document.getElementById('panel-inspector').style.display = 'none'; }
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

// ---- STATS ----
function updateStats() {
  document.getElementById('items-count').textContent = state.placedItems.length;
  const room = document.getElementById('room');
  const area = room.offsetWidth * room.offsetHeight;
  const used = state.placedItems.reduce((s, i) => s + i.w * i.h, 0);
  document.getElementById('space-used').textContent = Math.min(100, Math.round((used / area) * 100)) + '%';
}

// ---- ROOM SIZE ----
function updateRoomSize() {
  const w = document.getElementById('room-width').value;
  const h = document.getElementById('room-height').value;
  const room = document.getElementById('room');
  room.style.width = w + 'px';
  room.style.height = h + 'px';
  document.getElementById('room-size').textContent = `${Math.round(w/100*2+3)}m × ${Math.round(h/100*2+3)}m`;
  updateStats();
}

// ---- WALL / FLOOR CUSTOMIZER ----
function selectWall(wall, btn) {
  state.currentWall = wall;
  document.querySelectorAll('.wall-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  buildColorSwatches(wall);
  buildTextureGrid(wall);
}

function buildColorSwatches(surface) {
  const colors = surface === 'floor' ? WALL_COLORS.floor : WALL_COLORS.back;
  const container = document.getElementById('color-presets-wall');
  const current = surface === 'floor' ? state.floorColor : state.wallColors[surface] || '#F5F0EB';
  container.innerHTML = colors.map(c => `
    <div class="color-swatch ${c.color === current ? 'active' : ''}" style="background:${c.color}" title="${c.name}"
      onclick="applyWallColor('${c.color}', this)">
      <span class="swatch-name">${c.name}</span>
    </div>
  `).join('');
  document.getElementById('custom-color-picker').value = current;
}

function applyWallColor(color, el) {
  if (el) { document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active')); el.classList.add('active'); }
  const wall = state.currentWall;
  if (wall === 'floor') {
    state.floorColor = color;
    applyFloorStyle();
  } else if (wall === 'back') {
    state.wallColors.back = color;
    document.getElementById('wall-back').style.background = color;
  } else if (wall === 'left') {
    state.wallColors.left = color;
    document.getElementById('wall-left').style.background = color;
  }
  document.getElementById('custom-color-picker').value = color;
  showToast('🎨 Color applied!');
}

function applyCustomColor(color) {
  applyWallColor(color, null);
}

function applyFloorStyle() {
  const t = FLOOR_TEXTURES.find(t => t.id === state.floorTexture);
  const floor = document.getElementById('floor');
  if (t) {
    floor.style.background = t.css;
    floor.style.opacity = '0.7';
  } else {
    floor.style.background = state.floorColor;
  }
}

function buildTextureGrid(surface) {
  const container = document.getElementById('texture-grid');
  const textures = surface === 'floor' ? FLOOR_TEXTURES : WALL_TEXTURES;
  const current = surface === 'floor' ? state.floorTexture : (state.wallTextures[surface] || 'flat');
  container.innerHTML = textures.map(t => `
    <button class="texture-btn ${t.id === current ? 'active' : ''}" onclick="applyTexture('${t.id}', this)">
      <div class="texture-preview" style="background:${t.css || state.wallColors[surface] || '#F5F0EB'};"></div>
      ${t.label}
    </button>
  `).join('');
}

function applyTexture(texId, btn) {
  document.querySelectorAll('.texture-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const wall = state.currentWall;
  if (wall === 'floor') {
    state.floorTexture = texId;
    applyFloorStyle();
  } else {
    state.wallTextures[wall] = texId;
    const t = WALL_TEXTURES.find(x => x.id === texId);
    const wEl = document.getElementById('wall-' + wall);
    if (t && t.css) {
      wEl.style.backgroundImage = t.css;
    } else {
      wEl.style.backgroundImage = 'none';
    }
  }
  showToast('✨ Texture applied!');
}

// ---- LIGHTING ----
function updateLighting() {
  const b = parseInt(document.getElementById('brightness-slider').value);
  const w = parseInt(document.getElementById('warmth-slider').value);
  state.brightness = b; state.warmth = w;
  const overlay = `rgba(${w > 50 ? 255 : 200}, ${Math.round(w > 50 ? 200 + (w-50) : 200)}, ${Math.round(255 - w * 1.5)}, ${(100 - b) * 0.008})`;
  const room = document.getElementById('room');
  room.style.filter = `brightness(${(b / 75).toFixed(2)}) ${w > 50 ? `sepia(${(w-50)/100})` : ''}`;
}

function applyMood(mood) {
  const moods = {
    morning: { b: 80, w: 65 },
    afternoon: { b: 90, w: 40 },
    evening: { b: 55, w: 80 },
    night:   { b: 30, w: 70 },
  };
  const m = moods[mood];
  document.getElementById('brightness-slider').value = m.b;
  document.getElementById('warmth-slider').value = m.w;
  initSliderGradients();
  updateLighting();
  document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('active'));
  event.target.classList.add('active');
  showToast(`${mood.charAt(0).toUpperCase() + mood.slice(1)} mood applied`);
}

// ---- TOOLBAR ----
function toggleGrid() {
  state.gridVisible = !state.gridVisible;
  document.getElementById('floor-grid').classList.toggle('visible', state.gridVisible);
  document.getElementById('grid-btn').classList.toggle('active', state.gridVisible);
}

function toggleSnapToGrid() {
  state.snapToGrid = !state.snapToGrid;
  document.getElementById('snap-btn').classList.toggle('active', state.snapToGrid);
  showToast(state.snapToGrid ? '🧲 Snap to grid ON' : 'Snap to grid OFF');
}

// ---- HISTORY (Undo) ----
function saveHistory() {
  state.history.push(JSON.stringify(state.placedItems.map(i => ({ ...i }))));
  if (state.history.length > 20) state.history.shift();
}

function undoAction() {
  if (!state.history.length) { showToast('Nothing to undo'); return; }
  const prev = JSON.parse(state.history.pop());
  document.querySelectorAll('.placed-item').forEach(e => e.remove());
  state.placedItems = prev;
  prev.forEach(item => renderPlacedItem(item));
  deselectItem();
  updateStats();
  showToast('↩ Undo');
}

// Keyboard shortcuts
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); undoAction(); }
  if (e.key === 'Delete' && state.selectedId) deleteItem(state.selectedId);
  if (e.key === 'Escape') deselectItem();
});

// ---- SAVE ----
function saveDesign() {
  const modal = document.getElementById('save-modal');
  const summary = document.getElementById('saved-summary');
  summary.innerHTML = `
    <div style="font-size:13px;color:var(--text-1);">
      <div style="margin-bottom:6px;"><b>Items placed:</b> ${state.placedItems.length}</div>
      <div style="margin-bottom:6px;"><b>Furniture:</b> ${state.placedItems.map(i => i.name).join(', ') || 'None'}</div>
      <div><b>Wall color:</b> ${state.wallColors.back}</div>
    </div>
  `;
  modal.style.display = 'flex';
  showNotification('💾 Design saved successfully!', 'success');
  document.getElementById('tab-design').classList.add('active');
  document.getElementById('tab-ai').classList.remove('active');
}

// ---- AI SUGGESTIONS ----
function setQuickStyle(style) {
  document.getElementById('style-prompt').value = `I love ${style} interiors — bring that aesthetic vibrantly to life in my room.`;
}

async function generateSuggestions() {
  const prompt = document.getElementById('style-prompt').value.trim();
  if (!prompt) { showNotification('Please describe your style first!', 'warning'); return; }

  // Detect best DB key
  const keys = Object.keys(AI_SUGGESTIONS_DB);
  const match = keys.find(k => prompt.toLowerCase().includes(k.replace(' ',''))) ||
    keys.find(k => k.split(' ').some(w => prompt.toLowerCase().includes(w))) ||
    keys[Math.floor(Math.random() * keys.length)];

  const btn = document.getElementById('btn-generate');
  btn.disabled = true;
  document.getElementById('generate-btn-text').textContent = 'Generating...';
  document.getElementById('suggestions-grid').style.display = 'none';
  document.getElementById('ai-thinking').style.display = 'block';

  // Animate thinking steps
  const stepEls = ['step-1','step-2','step-3','step-4'];
  stepEls.forEach(id => {
    const el = document.getElementById(id);
    el.className = 'thinking-step';
  });

  for (let i = 0; i < stepEls.length; i++) {
    await delay(600 + Math.random() * 400);
    if (i > 0) document.getElementById(stepEls[i-1]).className = 'thinking-step done';
    document.getElementById(stepEls[i]).className = 'thinking-step active';
  }
  await delay(700);
  document.getElementById(stepEls[stepEls.length-1]).className = 'thinking-step done';
  await delay(300);

  document.getElementById('ai-thinking').style.display = 'none';

  // Render suggestions
  const suggestions = AI_SUGGESTIONS_DB[match];
  renderSuggestions(suggestions, match);

  btn.disabled = false;
  document.getElementById('generate-btn-text').textContent = 'Generate AI Suggestions';
  showNotification(`✨ Generated 5 AI designs for "${match}"!`, 'success');

  // Animate confidence bar
  const conf = 75 + Math.floor(Math.random() * 22);
  document.getElementById('confidence-pct').textContent = conf + '%';
  setTimeout(() => {
    document.getElementById('confidence-fill').style.width = conf + '%';
  }, 100);
}

function renderSuggestions(suggestions, style) {
  const container = document.getElementById('suggestions-list');
  container.innerHTML = suggestions.map((s, i) => `
    <div class="suggestion-card" id="sc_${i}" onclick="handleCardClick(${i})">
      <div class="card-preview">
        <div class="card-preview-room" style="background:${s.wall};">
          <div class="card-preview-floor" style="background:${s.wall};opacity:0.3;"></div>
          ${s.furniture.slice(0,3).map(f => {
            const def = FURNITURE_CATALOG.find(x => x.name === f);
            return `<div class="card-preview-furniture">${def ? def.emoji : '🛋️'}</div>`;
          }).join('')}
        </div>
      </div>
      <div class="card-body">
        <div class="card-header-row">
          <div>
            <div class="card-rank">#${i+1} ${i === 0 ? '⭐ Top Pick' : ''}</div>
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
          ${s.palette.map(c => `<div class="palette-dot" style="background:${c}" title="${c}"></div>`).join('')}
          <span class="palette-label">Color Palette</span>
        </div>
        <div class="card-furniture-list">
          ${s.furniture.map(f => `<span class="furniture-tag">${f}</span>`).join('')}
        </div>
        <div class="card-cta-row">
          <button class="btn-apply" id="apply-btn-${i}" onclick="applySuggestion(${i}, event)">✦ Apply Design</button>
          <button class="btn-preview" onclick="previewSuggestion(${i}, event)">👁 Preview</button>
        </div>
      </div>
    </div>
  `).join('');

  document.getElementById('suggestions-grid').style.display = 'block';
  document.getElementById('ai-confidence').style.display = 'flex';
}

function handleCardClick(i) { /* card expansion future */ }

function applySuggestion(i, e) {
  e.stopPropagation();
  const suggestions = getCurrentSuggestions();
  if (!suggestions) return;
  const s = suggestions[i];

  // Apply wall color
  state.wallColors.back = s.wall;
  document.getElementById('wall-back').style.background = s.wall;

  // Apply floor
  const ft = FLOOR_TEXTURES.find(t => t.id === s.floor) || FLOOR_TEXTURES[0];
  state.floorTexture = s.floor || 'wood';
  applyFloorStyle();

  // Apply lighting
  document.getElementById('brightness-slider').value = s.mood.b;
  document.getElementById('warmth-slider').value = s.mood.w;
  initSliderGradients();
  updateLighting();

  // Place suggested furniture
  clearRoom();
  const positions = [
    [80, 80], [200, 80], [350, 80],
    [80, 250], [250, 300]
  ];
  s.furniture.forEach((fname, idx) => {
    const def = FURNITURE_CATALOG.find(f => f.name === fname);
    if (def && positions[idx]) {
      placeFurniture(def.id, positions[idx][0] + def.w/2, positions[idx][1] + def.h/2);
    }
  });

  const btn = document.getElementById(`apply-btn-${i}`);
  btn.textContent = '✅ Applied!';
  btn.classList.add('applied');
  document.getElementById(`sc_${i}`).classList.add('applied');

  showNotification(`✨ "${s.title}" design applied to your room!`, 'success');
  setTimeout(() => switchMode('design'), 1200);
}

function previewSuggestion(i, e) {
  e.stopPropagation();
  const suggestions = getCurrentSuggestions();
  if (!suggestions) return;
  const s = suggestions[i];
  document.getElementById('wall-back').style.background = s.wall;
  document.getElementById('brightness-slider').value = s.mood.b;
  document.getElementById('warmth-slider').value = s.mood.w;
  initSliderGradients();
  updateLighting();
  showNotification(`👁 Previewing "${s.title}"`, 'success');
}

function getCurrentSuggestions() {
  const prompt = document.getElementById('style-prompt').value.trim();
  const keys = Object.keys(AI_SUGGESTIONS_DB);
  const match = keys.find(k => prompt.toLowerCase().includes(k.replace(' ',''))) ||
    keys.find(k => k.split(' ').some(w => prompt.toLowerCase().includes(w))) ||
    keys[0];
  return AI_SUGGESTIONS_DB[match];
}

// ---- UTILITIES ----
function delay(ms) { return new Promise(r => setTimeout(r, ms)); }

function showToast(msg) {
  const t = document.getElementById('action-toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2000);
}

function showNotification(msg, type = 'info') {
  const stack = document.getElementById('notification-stack');
  const n = document.createElement('div');
  n.className = `notification ${type}`;
  n.innerHTML = `<span>${msg}</span>`;
  stack.appendChild(n);
  setTimeout(() => {
    n.classList.add('fade-out');
    setTimeout(() => n.remove(), 300);
  }, 3500);
}

// Click outside to deselect
document.getElementById('room') && document.getElementById('room').addEventListener('mousedown', e => {
  if (e.target.closest('.placed-item')) return;
  deselectItem();
});
