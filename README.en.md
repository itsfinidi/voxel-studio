<div align="center">

# 🇪🇸 Voxel Studio 8.0 — Live-Gravity 3×3×3 Spain Rubik's Cube · Touch Raycast & Native 9:16

### Modular assembling fine pixel-art 3D dioramas & living Rubik's Cube (Pure Native WebGL2 · 0 Dependencies)

**18 Cities (162 animated tiles) · Live Local-Gravity Traffic & Ships on all 6 Cube Faces · Direct 3D Raycast Touch/Mouse Drag Twisting · Native 9:16 Portrait (`540×960 ×2 = 1080×1920`) · 6 Climates · Daily Cube · 0 libraries**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-16a34a?style=for-the-badge)](https://itsfinidi.github.io/voxel-studio/)
[![Español](https://img.shields.io/badge/Idioma-Espa%C3%B1ol-c60b1e?style=for-the-badge)](README.md)
[![English](https://img.shields.io/badge/Language-English-1d4ed8?style=for-the-badge)](README.en.md)

[![JavaScript](https://img.shields.io/badge/JavaScript-ES%20Modules-f7df1e?style=flat-square&logo=javascript&logoColor=000)](src/webgl-voxel.js)
[![WebGL2](https://img.shields.io/badge/Engine-Pure%20WebGL2%20v8%20Live%20Gravity%20+%203D%20Raycast%20+%209:16-8b5cf6?style=flat-square)](#engine-architecture-v80)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0-22c55e?style=flat-square)](#quick-start)
[![Modular Cities](https://img.shields.io/badge/Cities-18%20Cities%20·%20162%20Tiles%20·%203%20Cubes-f97316?style=flat-square)](#modular-cities-18--3×3--162-tiles)
[![License: MIT](https://img.shields.io/badge/License-MIT-0ea5e9?style=flat-square)](LICENSE)

<br>

![Voxel Studio 8.0 — Live-Gravity 3×3×3 Spain Rubik's Cube with boats, traffic, and fountains running sideways on all 6 faces](assets/rubik-espana-hero.png)

![Voxel Studio 8.0 — 6-Climate Rubik's Cube with night headlights, sunny Ronda, and winter snow twisted together](assets/rubik-6-climas.png)

<p align="center">
  <img src="assets/rubik-vertical-9x16.png" width="44%" alt="Voxel Studio 8.0 — Native 1080×1920 portrait render with zero blurry bars" />
  <img src="assets/rubik-climas-9x16.png" width="44%" alt="Voxel Studio 8.0 — Native 1080×1920 6-Climate Rubik Cube" />
</p>

![Voxel Studio 7.0 — 4 Brand-New Cities in native 1920×1080: Ronda, Salamanca, Málaga and Mérida](assets/nuevas-4-ciudades-v7.png)

![Voxel Studio 7.0 — Interactive Pixel-Art Spain Map with 18 cities (Mainland, Balearic & Canary Islands) and 162 tiles](assets/mapa-espana-18.png)

![Voxel Studio 7.0 — Real-time local-space Winter Snow shader across all 6 rotated cube faces](assets/rubik-nieve-invierno.png)

![Voxel Studio 7.0 — Nighttime Rubik's Cube with 3D streetlamps and fireworks](assets/rubik-noche-fuegos.png)

*Native `1920×1080` captures exported directly from the engine (`📷`) — zero external sprites or libraries.*

</div>

---

## ✨ What's New in v8.0 — Live 6-Face Gravity, Direct Touch Twist & Native 9:16

- **Live Local-Gravity Actors on All 6 Cube Faces:** cars, ferries, sailboats, surfers, spinning windmills, Ronda's waterfall, fountains, and the Mount Teide cable car animate in real time glued to each face's own gravity (including glowing night headlights in `6 Climates` mode) — even mid-turn!
- **Direct 3D Raycast Touch/Mouse Drag Twisting:** grab any tile on the Rubik's Cube and drag in any direction to physically twist that exact row or column; drag outside the cube to orbit 360°.
- **Native `9:16` Vertical Mobile Mode (`📱 9:16` or `?aspect=9x16`):** true native integer WebGL2 rendering at `540×960 ×2 = 1080×1920` (or `360×640 ×3` in Retro) with automatic portrait framing and full-screen vertical WebM/PNG export — zero blurred bars.

---

## ✨ What's New in v7.0 — Rubik's Cube Edition (18 Cities · 162 Tiles · 3 Full Cubes)

- **Playable 3×3×3 Spain Rubik's Cube (`🧊 Cubo` or press `C`, `src/rubik.js`):**
  - True 26-cubie integer-matrix simulation, beveled dark metallic seams, **elastic micro-expansion + tactile overshoot** during 90° slice turns (so tall towers clear neighbors smoothly), and procedural mechanical Web Audio *clack* SFX.
  - **6 Curated Cubes:** `v7 New & Islands`, `6 Climates` (each face carries its own Day, Night, or Winter Snow atmosphere that travels with every tile as you twist!), `Cube 1 Classics`, `Cube 2 History & North`, `6 Biomes` (classic color-grouped faces), and **`🧩 Daily Spain Cube`** (deterministic date-seeded 5-move puzzle with move counter, timer & shareable X score).
  - **Interactive Controls + Auto-Solve + Land in Drone (`🚁 Dron`) + 6s Loop Recorder (`🔁 6s`):** scramble, watch animated auto-solve, dive straight from the top face into a 3D Drone Tour of that city, or record a seamless 6-second 1080p 60 fps WebM loop.
- **4 Brand-New Spanish Cities (bringing the total to 18 cities = 3 complete Rubik's Cubes with zero repeats):**
  - **Ronda (`RON` · Andalusia):** Multi-tier Puente Nuevo spanning the dramatic El Tajo gorge with live waterfall, whitewashed cliff-hanging houses, circular Maestranza bullring, Alameda del Tajo, Palacio de Mondragón, Santa María la Mayor, Puente Viejo, Arab Baths & Serranía.
  - **Salamanca (`SAL` · Castile & León):** Golden Villamayor sandstone Plaza Mayor, Old & New Cathedrals (Torre del Gallo), Casa de las Conchas & Clerecía twin towers, University facade with the green frog easter egg, Roman Bridge over the Tormes, Art Nouveau **Casa Lis** stained-glass villa, Huerto de Calixto y Melibea, San Esteban & Torre del Clavero.
  - **Málaga (`MLG` · Costa del Sol):** Moorish Alcazaba & Roman Theater, Gibralfaro Castle, «La Manquita» Cathedral, Muelle Uno with the colorful **Centre Pompidou Cube** (a cube inside the Rubik's Cube!), La Farola lighthouse & Malagueta Beach, Palmera de las Sorpresas harbor, Calle Larios lights, Atarazanas stained-glass market & La Concepción Botanical Garden.
  - **Mérida (`MER` · Extremadura):** Monumental Roman Theater with two-tier Corinthian colonnade, Roman Amphitheater, Temple of Diana, striped granite-and-brick **Acueducto de los Milagros** topped with nesting storks, Guadiana Roman Bridge, Moorish Alcazaba, Calatrava's Lusitania Bridge, Arch of Trajan & National Museum of Roman Art.
- **Minimalist Studio Backdrop (`Estudio`) + Local-Space Snow Shader:** clean off-white studio backdrop with soft contact shadow beneath the floating cube, 3-point cube lighting, and zero-swim local-space textures & winter snow across all 6 rotated cube faces.

---

## 🗺️ Modular Cities (18 × 3×3 · 162 Tiles)

- **Ronda (`RON`, v7.0)** · **Salamanca (`SAL`, v7.0)** · **Málaga (`MLG`, v7.0)** · **Mérida (`MER`, v7.0)** · **Segovia (`SEG`, v6.0)** · **Córdoba (`COR`, v6.0)** · **Palma (`PMI`, v6.0)** · **Tenerife (`TFN`, v6.0)** · **Zaragoza (`ZAZ`, v5.0)** · **Santiago (`SCQ`, v5.0)** · **San Sebastián (`DON`, v4.0)** · **Toledo (`TOL`, v4.0)** · **Valencia (`VLC`, v3.0)** · **Granada (`GRX`, v3.0)** · **Seville (`SEV`, v2.2)** · **Bilbao (`BIO`, v2.2)** · **Barcelona (`BCN`, v2.1)** · **Madrid (`MAD`, v2.0)** + all **8 classic v1 dioramas**.

---

## 🚀 Engine Architecture (v8.0)

- **100% custom native WebGL2 renderer (`src/webgl-voxel.js` + `src/rubik.js`, zero libraries):** integer fine pixel art (`960×540 ×2 = 1920×1080`, `GL_NEAREST`), per-tile `mat4` transforms + local-space procedural materials & winter snow + per-tile atmosphere overrides (`uTileMood`), `2048×2048` shadow map, 3-buffer MRT post-pass (15 architectural materials + 5 live GLSL retro palette shaders + minimalist Studio backdrop), planar 3D water reflections, live lightning storms, 64 distance-prioritized 3D point lights, 18-city Spain Map (`src/spain-map.js`), and procedural Web Audio (`src/audio.js`).

---

## ⚡ Quick Start

```bash
git clone https://github.com/itsfinidi/voxel-studio.git
cd voxel-studio
python3 serve.py
```

Open **http://127.0.0.1:5310/** in your browser.

---

## 📄 License

Licensed under **MIT**. See [LICENSE](LICENSE). Built by **finidi dev** (`@itsfinidi`).
