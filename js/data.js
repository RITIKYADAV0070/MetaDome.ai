/**
 * data.js — Static data: Furniture catalog, color palettes,
 * floor/wall textures, and AI suggestions database.
 * MetaDome AI Room Designer
 */

const FURNITURE_CATALOG = [
  { id: 'sofa',      name: 'Sectional Sofa', emoji: '🛋️', category: 'seating',  w: 100, h: 60,  price: '$899'  },
  { id: 'armchair',  name: 'Armchair',       emoji: '🪑', category: 'seating',  w: 55,  h: 55,  price: '$349'  },
  { id: 'dining',    name: 'Dining Chair',   emoji: '💺', category: 'seating',  w: 45,  h: 45,  price: '$199'  },
  { id: 'ctable',    name: 'Coffee Table',   emoji: '🪵', category: 'tables',   w: 80,  h: 50,  price: '$449'  },
  { id: 'dtable',    name: 'Dining Table',   emoji: '🍽️', category: 'tables',   w: 100, h: 70,  price: '$699'  },
  { id: 'desk',      name: 'Work Desk',      emoji: '🖥️', category: 'tables',   w: 90,  h: 50,  price: '$599'  },
  { id: 'bookshelf', name: 'Bookshelf',      emoji: '📚', category: 'storage',  w: 70,  h: 30,  price: '$399'  },
  { id: 'wardrobe',  name: 'Wardrobe',       emoji: '🚪', category: 'storage',  w: 80,  h: 40,  price: '$799'  },
  { id: 'tv',        name: 'TV Cabinet',     emoji: '📺', category: 'storage',  w: 90,  h: 35,  price: '$549'  },
  { id: 'plant',     name: 'Large Plant',    emoji: '🌿', category: 'decor',    w: 40,  h: 40,  price: '$89'   },
  { id: 'rug',       name: 'Area Rug',       emoji: '🟫', category: 'decor',    w: 120, h: 80,  price: '$249'  },
  { id: 'art',       name: 'Wall Art',       emoji: '🖼️', category: 'decor',    w: 50,  h: 50,  price: '$199'  },
  { id: 'lamp',      name: 'Floor Lamp',     emoji: '💡', category: 'lighting', w: 35,  h: 35,  price: '$149'  },
  { id: 'ceiling',   name: 'Ceiling Light',  emoji: '🔆', category: 'lighting', w: 40,  h: 40,  price: '$299'  },
  { id: 'bedframe',  name: 'Bed Frame',      emoji: '🛏️', category: 'seating',  w: 110, h: 80,  price: '$999'  },
];

const WALL_COLORS = {
  back: [
    { color: '#F5F0EB', name: 'Ivory'     },
    { color: '#E8E0D5', name: 'Linen'     },
    { color: '#D4C5B0', name: 'Sand'      },
    { color: '#C9B8A8', name: 'Taupe'     },
    { color: '#B5C4C1', name: 'Sage'      },
    { color: '#9DB5B2', name: 'Mist'      },
    { color: '#A8C0C0', name: 'Cloud'     },
    { color: '#C4B5C9', name: 'Lavender'  },
    { color: '#2C3E50', name: 'Navy'      },
    { color: '#1A1A2E', name: 'Midnight'  },
    { color: '#2D4A3E', name: 'Forest'    },
    { color: '#4A2D2D', name: 'Brick'     },
  ],
  floor: [
    { color: '#C9A87C', name: 'Oak'        },
    { color: '#8B6914', name: 'Walnut'     },
    { color: '#D4B896', name: 'Pine'       },
    { color: '#5C4033', name: 'Mahogany'   },
    { color: '#E8E0D5', name: 'Marble'     },
    { color: '#9E9E9E', name: 'Concrete'   },
    { color: '#607D8B', name: 'Slate'      },
    { color: '#F5F5F5', name: 'White'      },
    { color: '#1A1A1A', name: 'Ebony'      },
    { color: '#8D6E63', name: 'Terracotta' },
  ],
};

const FLOOR_TEXTURES = [
  { id: 'wood',     label: 'Hardwood',     css: 'repeating-linear-gradient(90deg,#C9A87C 0px,#C9A87C 18px,#B8955C 18px,#B8955C 20px)' },
  { id: 'tile',     label: 'Ceramic Tile', css: 'repeating-conic-gradient(#E8E0D5 0% 25%,#D4C8BA 0% 50%) 0 0 / 40px 40px' },
  { id: 'marble',   label: 'Marble',       css: 'linear-gradient(135deg,#f5f5f5 0%,#e0ddd8 40%,#f0ede8 60%,#ddd9d4 100%)' },
  { id: 'concrete', label: 'Concrete',     css: 'linear-gradient(145deg,#9E9E9E,#bbb)' },
  { id: 'carpet',   label: 'Carpet',       css: 'repeating-linear-gradient(0deg,#8B7355 0px,#9E8668 2px,#8B7355 4px)' },
  { id: 'herring',  label: 'Herringbone',  css: 'repeating-linear-gradient(45deg,#C9A87C 0,#C9A87C 10px,#B8955C 10px,#B8955C 14px,transparent 14px,transparent 20px),repeating-linear-gradient(-45deg,#C9A87C 0,#C9A87C 10px,#B8955C 10px,#B8955C 14px,transparent 14px,transparent 20px)' },
];

const WALL_TEXTURES = [
  { id: 'flat',    label: 'Flat Paint',    css: null },
  { id: 'linen',   label: 'Linen',         css: 'repeating-linear-gradient(90deg,rgba(0,0,0,0.03) 0px,transparent 1px,transparent 4px)' },
  { id: 'plaster', label: 'Plaster',       css: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'200\' height=\'200\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'200\' height=\'200\' filter=\'url(%23n)\' opacity=\'0.08\'/%3E%3C/svg%3E")' },
  { id: 'brick',   label: 'Exposed Brick', css: 'repeating-linear-gradient(180deg,rgba(0,0,0,0.1) 0px,transparent 2px,transparent 22px,rgba(0,0,0,0.1) 22px),repeating-linear-gradient(90deg,rgba(0,0,0,0.07) 0px,transparent 2px,transparent 52px,rgba(0,0,0,0.07) 52px)' },
];

/**
 * AI Suggestions database — 6 style families, 5 configs each.
 * In production this would come from an LLM API call.
 */
const AI_SUGGESTIONS_DB = {
  'modern minimalist': [
    { title: 'Zen Minimal',   match: 97, desc: 'Clean lines and open spaces define this serene retreat. Neutral whites and warm grays create a calming backdrop for carefully curated pieces.', wall: '#F8F6F3', floor: 'wood',     palette: ['#F8F6F3','#E8E2DB','#C4B5A0','#4A4A4A','#8B7355'], furniture: ['Sectional Sofa','Coffee Table','Floor Lamp','Large Plant','Area Rug'],  mood: { b: 85, w: 40 }, detail: { style: 'Modern Minimalist', budget: '$2,800', size: 'Medium', lighting: 'Natural'  } },
    { title: 'Nordic White',  match: 93, desc: 'Scandinavian purity meets modern functionality. White dominates with accent wood tones — effortlessly sophisticated.',                          wall: '#FFFFFF',  floor: 'wood',     palette: ['#FFFFFF','#F0EDE8','#D4C5A9','#2C2C2C','#6B8E7F'],    furniture: ['Sectional Sofa','Bookshelf','Large Plant','Ceiling Light','Area Rug'],      mood: { b: 90, w: 30 }, detail: { style: 'Nordic White',       budget: '$3,100', size: 'Large',  lighting: 'Bright'   } },
    { title: 'Warm Minimal',  match: 88, desc: 'Minimalism softened with earthy warmth. Sand tones and natural textures invite you to breathe and unwind.',                                   wall: '#EDE8E1',  floor: 'herring',  palette: ['#EDE8E1','#C9B8A8','#8B7355','#3D3D3D','#A8C0C0'],    furniture: ['Armchair','Coffee Table','Floor Lamp','Wall Art','Large Plant'],            mood: { b: 75, w: 55 }, detail: { style: 'Warm Minimal',       budget: '$1,900', size: 'Small',  lighting: 'Warm'     } },
    { title: 'Stone & Steel', match: 84, desc: 'Industrial minimalism with a soft touch. Concrete accents meet warm textiles for an urban sanctuary feel.',                                   wall: '#D8D5D0',  floor: 'concrete', palette: ['#D8D5D0','#9E9E9E','#4A4A4A','#8B7355','#607D8B'],    furniture: ['Work Desk','Bookshelf','Floor Lamp','Armchair','Large Plant'],              mood: { b: 70, w: 35 }, detail: { style: 'Stone & Steel',      budget: '$2,400', size: 'Medium', lighting: 'Cool'     } },
    { title: 'Mono Chrome',   match: 80, desc: 'A bold monochromatic statement. One color, every shade — creating depth and drama through tone alone.',                                       wall: '#F5F5F5',  floor: 'marble',   palette: ['#F5F5F5','#E0E0E0','#9E9E9E','#616161','#212121'],    furniture: ['Sectional Sofa','TV Cabinet','Ceiling Light','Area Rug','Wall Art'],       mood: { b: 80, w: 20 }, detail: { style: 'Mono Chrome',        budget: '$3,500', size: 'Large',  lighting: 'Neutral'  } },
  ],
  'cozy scandinavian': [
    { title: 'Hygge Haven',  match: 96, desc: 'The Danish art of coziness brought to life. Warm wood, soft textiles and gentle lighting create an intimate embrace.',                        wall: '#F2EDE5', floor: 'wood',    palette: ['#F2EDE5','#D4C5A9','#8B6914','#4A3728','#9DB5B2'], furniture: ['Sectional Sofa','Coffee Table','Floor Lamp','Area Rug','Large Plant'], mood: { b: 65, w: 70 }, detail: { style: 'Hygge',        budget: '$2,600', size: 'Medium', lighting: 'Warm'    } },
    { title: 'Forest Cabin', match: 91, desc: 'Bring the outdoors inside. Deep greens, natural pine and earthy textures recreate the serenity of a woodland escape.',                       wall: '#2D4A3E', floor: 'wood',    palette: ['#2D4A3E','#4A6741','#C9A87C','#F2EDE5','#8B6914'], furniture: ['Armchair','Bookshelf','Floor Lamp','Large Plant','Area Rug'],          mood: { b: 55, w: 75 }, detail: { style: 'Forest',       budget: '$2,100', size: 'Small',  lighting: 'Warm'    } },
    { title: 'Winter White', match: 87, desc: 'Crisp white like fresh snow, warmed by natural fibers and candlelight tones. Pure Scandinavian serenity.',                                  wall: '#FFFFFF', floor: 'wood',    palette: ['#FFFFFF','#F0EDE8','#E8D5C0','#C9A87C','#4A4A4A'], furniture: ['Bed Frame','Floor Lamp','Large Plant','Wall Art','Area Rug'],         mood: { b: 80, w: 60 }, detail: { style: 'Winter White', budget: '$3,000', size: 'Large',  lighting: 'Neutral' } },
    { title: 'Clay & Rye',   match: 82, desc: 'Earthy clay walls pair with rye-colored wood for a tactile, grounded Nordic experience.',                                                   wall: '#C9B8A8', floor: 'herring', palette: ['#C9B8A8','#8B7355','#4A3728','#D4C5A9','#9DB5B2'], furniture: ['Dining Table','Dining Chair','Floor Lamp','Large Plant','Wall Art'],  mood: { b: 70, w: 65 }, detail: { style: 'Clay & Rye',   budget: '$2,300', size: 'Medium', lighting: 'Warm'    } },
    { title: 'Blue Dusk',    match: 77, desc: 'Inspired by Nordic twilight — cool slate blues with natural wood accents and soft ambient lighting.',                                        wall: '#B5C4C1', floor: 'wood',    palette: ['#B5C4C1','#9DB5B2','#607D8B','#F2EDE5','#8B7355'], furniture: ['Sectional Sofa','Coffee Table','Ceiling Light','Area Rug','Large Plant'], mood: { b: 60, w: 45 }, detail: { style: 'Blue Dusk',    budget: '$2,700', size: 'Medium', lighting: 'Cool'    } },
  ],
  'bold maximalist': [
    { title: 'Royal Velvet',      match: 95, desc: 'Embrace abundance with lush jewel tones and layered textures. Emerald, gold, and deep plum coexist in opulent harmony.',     wall: '#1A1A2E', floor: 'marble', palette: ['#1A1A2E','#4A1942','#8B4513','#DAA520','#2D4A3E'], furniture: ['Sectional Sofa','Wardrobe','Ceiling Light','Wall Art','Area Rug'],       mood: { b: 50, w: 80 }, detail: { style: 'Royal Maximalist', budget: '$5,500', size: 'Large',  lighting: 'Dramatic' } },
    { title: 'Tropical Baroque',  match: 90, desc: 'An explosion of botanical prints and bold tropical colors. Maximalist joy through vivid plants and patterned textiles.',     wall: '#2D4A3E', floor: 'carpet', palette: ['#2D4A3E','#DAA520','#C0392B','#F0C040','#8B4513'], furniture: ['Armchair','Coffee Table','Large Plant','Wall Art','Floor Lamp'],          mood: { b: 75, w: 40 }, detail: { style: 'Tropical',          budget: '$3,800', size: 'Medium', lighting: 'Warm'     } },
    { title: 'Art Deco Gold',     match: 88, desc: 'The glamour of the 1920s reimagined. Geometric patterns, brass accents and rich burgundy create timeless drama.',           wall: '#4A2D2D', floor: 'marble', palette: ['#4A2D2D','#DAA520','#1A1A1A','#F5F0EB','#8B4513'], furniture: ['Dining Table','Dining Chair','Ceiling Light','Wall Art','Area Rug'],     mood: { b: 60, w: 70 }, detail: { style: 'Art Deco',          budget: '$6,200', size: 'Large',  lighting: 'Dramatic' } },
    { title: 'Eclectic Mix',      match: 83, desc: 'No rules, all personality. A curated collection from different eras and cultures in one vibrant space.',                    wall: '#C4B5C9', floor: 'carpet', palette: ['#C4B5C9','#DAA520','#C0392B','#2D4A3E','#8B4513'], furniture: ['Sectional Sofa','Bookshelf','Floor Lamp','Wall Art','Large Plant'],      mood: { b: 70, w: 50 }, detail: { style: 'Eclectic',          budget: '$4,100', size: 'Medium', lighting: 'Mixed'    } },
    { title: 'Maximalist Canvas', match: 78, desc: 'Every wall a painting, every corner a story. Bold statement art and rich color create a gallery-like atmosphere.',         wall: '#2C3E50', floor: 'wood',   palette: ['#2C3E50','#E74C3C','#F39C12','#27AE60','#9B59B6'], furniture: ['Armchair','Bookshelf','Floor Lamp','Wall Art','Area Rug'],                mood: { b: 55, w: 60 }, detail: { style: 'Gallery',           budget: '$3,600', size: 'Medium', lighting: 'Dramatic' } },
  ],
  'industrial chic': [
    { title: 'Urban Loft',   match: 94, desc: 'Raw steel meets warm wood. Exposed brick, factory windows, and leather accents define modern city living.',           wall: '#3D3D3D', floor: 'concrete', palette: ['#3D3D3D','#8B7355','#B0BEC5','#4A3728','#9E9E9E'], furniture: ['Work Desk','Bookshelf','Armchair','Floor Lamp','Area Rug'],          mood: { b: 45, w: 30 }, detail: { style: 'Industrial Loft',  budget: '$3,400', size: 'Large',  lighting: 'Cool'    } },
    { title: 'Factory Fresh', match: 89, desc: 'Clean industrial lines softened by textile warmth. A working space that doubles as a stylish living area.',          wall: '#607D8B', floor: 'concrete', palette: ['#607D8B','#455A64','#8B7355','#F5F0EB','#9E9E9E'], furniture: ['Dining Table','TV Cabinet','Floor Lamp','Wall Art','Ceiling Light'],  mood: { b: 55, w: 25 }, detail: { style: 'Factory',          budget: '$2,900', size: 'Medium', lighting: 'Neutral' } },
    { title: 'Dark Steel',   match: 85, desc: 'Monochromatic dark palette with metallic accents. Sleek, powerful, and unapologetically bold.',                       wall: '#1A1A1A', floor: 'concrete', palette: ['#1A1A1A','#2C2C2C','#607D8B','#9E9E9E','#8B7355'], furniture: ['Sectional Sofa','Bookshelf','Ceiling Light','Area Rug','Work Desk'],  mood: { b: 35, w: 20 }, detail: { style: 'Dark Industrial',  budget: '$3,100', size: 'Large',  lighting: 'Minimal' } },
    { title: 'Warm Factory', match: 80, desc: 'Industrial bones with a warm heart. Edison bulbs, worn leather, and reclaimed wood soften the raw aesthetic.',        wall: '#4A3728', floor: 'wood',     palette: ['#4A3728','#8B7355','#DAA520','#3D3D3D','#B0A090'],   furniture: ['Armchair','Coffee Table','Floor Lamp','Wall Art','Large Plant'],     mood: { b: 50, w: 75 }, detail: { style: 'Warm Industrial',  budget: '$2,700', size: 'Medium', lighting: 'Warm'    } },
    { title: 'Pipe Dream',   match: 76, desc: 'Exposed pipe detailing and raw metal create authentic industrial character, balanced by soft textiles and plants.',   wall: '#9E9E9E', floor: 'herring',  palette: ['#9E9E9E','#607D8B','#4A3728','#C9A87C','#1A1A1A'],   furniture: ['Work Desk','Bookshelf','Large Plant','Floor Lamp','Area Rug'],      mood: { b: 60, w: 35 }, detail: { style: 'Pipe & Wood',      budget: '$2,400', size: 'Small',  lighting: 'Mixed'   } },
  ],
  'biophilic nature': [
    { title: 'Living Forest', match: 96, desc: 'Bring the forest inside. Lush botanical layering, organic materials, and nature-inspired colors create a living sanctuary.',      wall: '#2D4A3E', floor: 'wood',    palette: ['#2D4A3E','#4A6741','#8B6914','#C9A87C','#A8C0BB'], furniture: ['Armchair','Coffee Table','Large Plant','Floor Lamp','Area Rug'],          mood: { b: 65, w: 60 }, detail: { style: 'Biophilic',    budget: '$2,900', size: 'Medium', lighting: 'Natural' } },
    { title: 'Earthy Oasis',  match: 92, desc: 'Terracotta, clay, and sand tones echo the earth. Stone textures and organic forms ground this space in natural beauty.',         wall: '#C9A880', floor: 'tile',    palette: ['#C9A880','#8B6914','#4A3728','#2D4A3E','#D4C5A9'], furniture: ['Dining Table','Large Plant','Ceiling Light','Area Rug','Wall Art'],       mood: { b: 70, w: 65 }, detail: { style: 'Earth Oasis', budget: '$2,500', size: 'Medium', lighting: 'Warm'    } },
    { title: 'Bamboo Zen',    match: 88, desc: 'Japanese wabi-sabi meets tropical bamboo. Minimal, natural, and deeply peaceful with green accents that calm the mind.',        wall: '#B5C4B1', floor: 'wood',    palette: ['#B5C4B1','#8B9E7D','#C9A87C','#4A6741','#F5F0EB'], furniture: ['Armchair','Coffee Table','Large Plant','Wall Art','Area Rug'],            mood: { b: 75, w: 55 }, detail: { style: 'Bamboo Zen', budget: '$2,200', size: 'Small',  lighting: 'Natural' } },
    { title: 'Desert Bloom',  match: 83, desc: 'The warm palette of a desert sunrise — terracotta, sage, and bleached bone — with handcrafted details.',                        wall: '#D4A574', floor: 'tile',    palette: ['#D4A574','#8B6914','#9DB5B2','#C9A87C','#4A6741'], furniture: ['Sectional Sofa','Large Plant','Floor Lamp','Area Rug','Wall Art'],       mood: { b: 80, w: 60 }, detail: { style: 'Desert',      budget: '$2,700', size: 'Medium', lighting: 'Warm'    } },
    { title: 'River Stone',   match: 79, desc: 'Smooth stone textures and cool water tones create a spa-like tranquility. Nature distilled to its purest elements.',            wall: '#A8C0BB', floor: 'concrete', palette: ['#A8C0BB','#607D8B','#9E9E9E','#F5F0EB','#4A6741'], furniture: ['Bed Frame','Large Plant','Ceiling Light','Area Rug','Armchair'],      mood: { b: 70, w: 40 }, detail: { style: 'River Stone', budget: '$3,100', size: 'Large',  lighting: 'Natural' } },
  ],
  'art deco luxury': [
    { title: 'Gatsby Gold',      match: 97, desc: 'The golden age of glamour reimagined. Black lacquer, gilded edges, and geometric opulence speak to a timeless luxury.',          wall: '#1A1A2E', floor: 'marble', palette: ['#1A1A2E','#DAA520','#F5F0EB','#4A1942','#8B4513'], furniture: ['Dining Table','Dining Chair','Ceiling Light','Wall Art','Area Rug'],     mood: { b: 55, w: 75 }, detail: { style: 'Art Deco',       budget: '$7,500', size: 'Large',  lighting: 'Dramatic' } },
    { title: 'Champagne Suite',  match: 92, desc: 'Champagne tones and brushed brass create an understated luxury. Geometric motifs in every detail — subtly extraordinary.',      wall: '#F0D5A0', floor: 'marble', palette: ['#F0D5A0','#DAA520','#F5F0EB','#C9A87C','#4A3728'], furniture: ['Sectional Sofa','Coffee Table','Floor Lamp','Wall Art','Area Rug'],     mood: { b: 75, w: 80 }, detail: { style: 'Champagne',     budget: '$6,000', size: 'Large',  lighting: 'Warm'     } },
    { title: 'Midnight Velvet',  match: 88, desc: 'Deep jewel tones wrapped in velvet luxury. Emerald, sapphire, and onyx create a space fit for royalty.',                        wall: '#1A2E4A', floor: 'marble', palette: ['#1A2E4A','#2D4A3E','#DAA520','#C4B5C9','#8B4513'], furniture: ['Armchair','Bookshelf','Ceiling Light','Wall Art','Area Rug'],           mood: { b: 45, w: 80 }, detail: { style: 'Velvet',        budget: '$5,800', size: 'Medium', lighting: 'Dramatic' } },
    { title: 'Palm Beach Deco',  match: 84, desc: 'Sun-drenched Art Deco inspired by 1940s Florida. Coral, turquoise, and tropical accents make luxury feel effortless.',          wall: '#C4B5C9', floor: 'marble', palette: ['#C4B5C9','#9DB5B2','#DAA520','#D4A574','#F5F0EB'], furniture: ['Dining Table','Armchair','Large Plant','Ceiling Light','Area Rug'],     mood: { b: 85, w: 50 }, detail: { style: 'Palm Beach',    budget: '$5,200', size: 'Large',  lighting: 'Bright'   } },
    { title: 'Black Onyx',       match: 79, desc: 'A bold statement in black, white and gold. Geometry is form and decoration — dramatic, confident, unforgettable.',               wall: '#1A1A1A', floor: 'marble', palette: ['#1A1A1A','#F5F5F5','#DAA520','#9E9E9E','#4A4A4A'], furniture: ['TV Cabinet','Sectional Sofa','Ceiling Light','Wall Art','Area Rug'],   mood: { b: 40, w: 60 }, detail: { style: 'Black Onyx',    budget: '$6,800', size: 'Large',  lighting: 'Dramatic' } },
  ],
};
