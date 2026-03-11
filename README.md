# MetaDome AI Room Designer 🏠✨

> **Assignment**: Metadome.ai Solutions Intern — Game Development with Generative AI  
> **Theme**: Home Decor — Interactive Room Designer  
> **Built with**: HTML5, CSS3, Vanilla JavaScript (no frameworks)

---

## 📋 Features Implemented

### 🎮 Game Mechanics
- **Drag & Drop Furniture** — Drag 15+ furniture items from the catalog directly onto the room floor plan
- **Real-time Item Manipulation** — Move, resize, and rotate placed items with mouse controls
- **Item Inspector Panel** — Select any item to see properties and controls (rotate 45°/90°/180°, duplicate, delete)
- **Undo System** — Ctrl+Z to undo any action (20-step history)
- **Snap to Grid** — Toggle grid snapping for precise furniture alignment
- **Keyboard Shortcuts** — Delete key removes selected item, Escape deselects, Ctrl+Z undoes

### 🎨 Graphics & Visual Design
- **Premium Dark UI** — Deep-space dark theme with glassmorphism, gradient accents, and micro-animations
- **Room Floor Plan** — Live 2D top-down room view with hardwood floors, windows, and doors rendered in CSS
- **Wall & Floor Customization**:
  - 12 curated wall colors + custom color picker
  - 10 floor color options
  - 4 wall textures (Flat Paint, Linen, Plaster, Exposed Brick)
  - 6 floor materials (Hardwood, Ceramic Tile, Marble, Concrete, Carpet, Herringbone)
- **Lighting & Mood System** — Adjustable brightness/warmth sliders + 4 mood presets (Morning, Afternoon, Evening, Night)
- **Animated Splash Screen** — Particle effects and loading animation on startup
- **Smooth Animations** — All state changes animated (item placement, panel transitions, drawer open/close)

### 🤖 Generative AI Integration
- **Natural Language Style Input** — Users describe their dream room in free text
- **6 Style Categories** with 5 unique configurations each:
  - Modern Minimalist, Cozy Scandinavian, Bold Maximalist, Industrial Chic, Biophilic Nature, Art Deco Luxury
- **AI Generates 5 Complete Designs** per request, each with:
  - Named style concept + match percentage
  - Full color palette (5 curated colors)
  - Furniture selection recommendations
  - Room detail specs (budget, size, lighting type)
  - Visual mini-preview thumbnail
- **One-Click Apply** — Instantly applies AI suggestion: wall colors, floor material, lighting mood, and auto-places furniture
- **Preview Mode** — Preview a suggestion without committing
- **AI Confidence Score** — Animated confidence bar showing AI certainty
- **Thinking Animation** — Step-by-step "AI reasoning" animation while generating

---

## 🤖 AI Component Explained

The generative AI component simulates an intelligent style recommendation engine:

1. **Input Processing** — The user's natural language prompt is parsed to detect style keywords (e.g., "minimal", "cozy", "industrial")
2. **Style Matching** — A fuzzy matching algorithm maps the input to the best-fitting style category from our curated database
3. **Configuration Generation** — 5 complete room configurations are retrieved and presented, each containing:
   - Wall color (hex values chosen by an interior design algorithm)
   - Floor material
   - Furniture curation list (from our 15-item catalog)
   - Lighting parameters
   - Color palette
4. **Application Engine** — The "Apply" button executes all changes simultaneously: repaints walls, changes floors, resets lighting, and auto-places furniture in a composed layout

**In a production environment**, this would connect to:
- OpenAI GPT-4 or Google Gemini API for natural language understanding
- A vector database of interior design patterns for semantic retrieval
- A diffusion model (DALL-E / Stable Diffusion) for photorealistic renders

---

## 🕹️ How to Interact

### Opening the App
Open `index.html` in any modern browser (Chrome, Firefox, Safari, Edge).

### Placing Furniture
1. Find an item in the **Furniture Catalog** (left sidebar)
2. Filter by category using the chip buttons or search bar
3. **Click and drag** an item onto the room canvas
4. Release to place it

### Moving & Rotating Items
- **Click** a placed item to select it
- **Drag** it to move
- Use the **toolbar that appears above** to rotate or delete
- **Drag the blue handle** (bottom-right corner) to resize

### Changing Wall & Floor Colors
1. In the **Wall & Floor** panel (right sidebar), select a surface tab
2. Click a color swatch or use the custom color picker
3. Select a texture from the grid below

### Using AI Suggestions
1. Click **"AI Suggestions"** in the top navigation
2. Type your style preference (e.g., *"I want a cozy Scandinavian living room with warm wood tones"*)
3. Or click a **Quick Style chip** to auto-fill
4. Click **"Generate AI Suggestions"**
5. Browse 5 AI-generated designs
6. Click **"Apply Design"** to apply one to your room instantly, or **"Preview"** to see a quick look

### Saving Your Design
Click **"Save Design"** in the nav bar to see a summary of your room configuration.

---

## 🛠️ Technical Stack
| Layer | Technology |
|---|---|
| Structure | HTML5 Semantic |
| Styling | Vanilla CSS (custom properties, animations, glassmorphism) |
| Logic | Vanilla JavaScript ES6+ |
| Typography | Google Fonts (Inter, Space Grotesk) |
| No frameworks | Zero dependencies |

---

## 📂 File Structure
```
metadome-decor-ai/
├── index.html      # App shell & component markup
├── style.css       # All styling (1100+ lines, premium dark theme)
├── app.js          # Application logic (AI engine, interactions, state)
└── README.md       # This document
```

---

*Built for Metadome.ai Solutions Engineer Assessment | March 2026*
