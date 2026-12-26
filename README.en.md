<div align="center">

# 🇪🇸 Voxel Studio 10.0 — Ultra HD Miniature Engine · 24 Cities (4 Cubes) · Underground X-Ray · Street Walk · STL/GLB

### Modular 3D Spanish city dioramas & living 3×3×3 Rubik's Cube with a native 1080p Ultra HD WebGL2 engine, underground cutaway, 1st-person street walk & 3D export (0 dependencies)

**24 Cities (216 tiles = 4 complete Rubik's Cubes) · Smooth 1080p Ultra HD Miniature Renderer + Live Split Pixel Comparator · Underground / X-Ray Cutaway (live Madrid Metro + Teide magma) · 1st-Person Street Walk (`WASD`) · Binary `.STL` & `.GLB` Export · Native 9:16 · 0 libraries**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-16a34a?style=for-the-badge)](https://itsfinidi.github.io/voxel-studio/)
[![Español](https://img.shields.io/badge/Idioma-Espa%C3%B1ol-c60b1e?style=for-the-badge)](README.md)
[![English](https://img.shields.io/badge/Language-English-1d4ed8?style=for-the-badge)](README.en.md)

[![JavaScript](https://img.shields.io/badge/JavaScript-ES%20Modules-f7df1e?style=flat-square&logo=javascript&logoColor=000)](src/webgl-voxel.js)
[![WebGL2](https://img.shields.io/badge/Engine-Pure%20WebGL2%20v10%20Ultra%20HD%20+%20X--Ray%20+%20STL/GLB-8b5cf6?style=flat-square)](#engine-architecture-v100)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0-22c55e?style=flat-square)](#quick-start)
[![Modular Cities](https://img.shields.io/badge/Cities-24%20Cities%20·%20216%20Tiles%20·%204%20Cubes-f97316?style=flat-square)](#modular-cities-24--3×3--216-tiles--4-cubes)
[![License: MIT](https://img.shields.io/badge/License-MIT-0ea5e9?style=flat-square)](LICENSE)

<br>

![Voxel Studio 10.0 — Live Split-Screen Pixel Retro vs 1080p Ultra HD Miniature comparator over Cádiz](assets/split-ultra-vs-pixel.png)

![Voxel Studio 10.0 — Ultra HD Rubik's Cube #4 featuring the 6 brand-new Spanish cities](assets/rubik-cubo4-v10.png)

![Voxel Studio 10.0 — Underground / 3D Geological X-Ray cutaway in Madrid with live Metro trains](assets/madrid-subsuelo-xray.png)

![Voxel Studio 10.0 — Underground / 3D Geological X-Ray cutaway in Tenerife revealing Mount Teide's glowing magma chamber](assets/tenerife-subsuelo-magma.png)

![Voxel Studio 10.0 — Street-Level 1st-Person Walk approaching León Cathedral](assets/leon-paseo-calle.png)

![Voxel Studio 10.0 — 3D Drone with Tilt-Shift miniature lens in Cuenca (Hanging Houses & San Pablo Bridge)](assets/cuenca-ultra-dron.png)

![Voxel Studio 10.0 — Interactive Spain Map with 24 cities (Mainland, Balearic & Canary Islands) and 216 tiles](assets/mapa-espana-24.png)

<p align="center">
  <img src="assets/rubik-vertical-9x16.png" width="44%" alt="Voxel Studio — Native 1080×1920 portrait render with zero blurry bars" />
  <img src="assets/rubik-climas-9x16.png" width="44%" alt="Voxel Studio — Native 1080×1920 6-Climate Rubik Cube" />
</p>

*Native `1920×1080` captures exported directly from the engine (`📷`) — zero external sprites or libraries.*

</div>

---

## ✨ What's New in v10.0 — Ultra HD Miniature Engine, Underground X-Ray, Street Walk, STL/GLB & 24 Cities

- **Smooth `1920×1080` Ultra HD Miniature Renderer (`Ultra` by default — zero pixelation):**
  - Soft **4K (`4096×4096`) 9-tap PCF shadows**, sky/ground hemisphere lighting + **Fresnel & material specular**, **8-direction SSAO**, organic water ripples with linear planar reflection, soft bloom, **FXAA**, optional **Tilt-Shift** miniature depth of field (`🔍 Maqueta`), and **ACES Filmic** tone mapping.
  - Refined architectural geometry: 12-segment arches, smoother domes, multi-tier organic trees, lintel+sill windows, and diagonal beams/cables (`beam`).
  - Switchable in 1 click between `Ultra` (`1920×1080`), `Pixel` (`960×540`), and `Retro` (`640×360`).
- **Live Split-Screen Comparator (`🌓 Split`):** interactive 2-pass real-time curtain comparing **Pixel Retro** on the left against **Ultra HD Miniature** on the right.
- **Underground / 3D Geological Cutaway (`🚇 Subsuelo` or press `X`):** lifts the city to reveal subterranean strata and live underground activity — **animated Metro tunnels & trains** under Madrid, Barcelona, Valencia, Seville, and Bilbao; a **glowing volcanic magma chamber** under Mount Teide in Tenerife; and Roman galleries, cisterns, and crypts in historic cities.
- **Street-Level 1st-Person Walk (`🚶 Paseo` or press `P`):** explore city monuments from eye level with `WASD`/arrow keys, mouse look, and optional autopilot.
- **Zero-Dependency Binary 3D Exporter (`📦 .STL` & `🧊 .GLB`, `src/exporter3d.js`):** export any 3×3 city or full 3×3×3 Rubik's Cube straight from the browser — ready for **3D printing** (millimeter-scale `.STL`) or **Blender / Unity / Three.js** (glTF 2.0 `.GLB` with vertex normals and linear vertex colors).
- **6 Brand-New Spanish Cities (completing 24 cities · 216 tiles = 4 full Rubik's Cubes with zero repeats):**
  - **Cuenca (`CUE` · Castile-La Mancha):** Hanging Houses over the Huécar gorge, iron San Pablo Bridge, Gothic Cathedral, Plaza Mayor, Mangana Tower, Ciudad Encantada & Parador.
  - **Cádiz (`CAD` · Andalusia):** Golden-domed Cathedral by Campo del Sur, La Caleta Beach & La Palma Spa, San Sebastián & Santa Catalina Castles, Tavira Tower, Falla Theater, cable-stayed 1812 Bridge & Puerta de Tierra.
  - **Oviedo (`OVD` · Asturias):** Pre-Romanesque Santa María del Naranco & San Miguel de Lillo, San Salvador Cathedral spire, Plaza del Fontán, Campoamor Theater, San Francisco Park, Calatrava Palace & Gascona cider boulevard.
  - **Alicante (`ALC` · Valencian Community):** Santa Bárbara Castle atop Mount Benacantil, wavy mosaic Explanada de España, Postiguet Beach, Santa Cruz Quarter, Marina, San Nicolás Co-Cathedral & Tabarca Island.
  - **León (`LEN` · Castile & León):** Gothic Cathedral with glowing stained glass (`MAT_STAINED_GLASS`), Gaudí's Casa Botines, San Isidoro Basilica, San Marcos Hostal, colorful MUSAC facade, Barrio Húmedo & Roman Wall.
  - **Cáceres (`CAC` · Extremadura):** Bujaco Tower & Plaza Mayor, Arco de la Estrella, Santa María Co-Cathedral, Veletas Palace & Almohad cistern, Golfines Palace, San Jorge Square & stork-crowned Almohad walls.

---

## ✨ Core Features (v7.0 – v8.0)

- **Living 3×3×3 Spain Rubik's Cube (`🧊 Cubo` or press `C`, `src/rubik.js`):** 26 real cubies, live local-gravity traffic/ships/fountains/cable car on all 6 faces (even upside down and mid-twist!), direct 3D raycast touch/mouse drag twisting, 4 curated Cubes + `6 Climates` + `🧩 Daily Spain Cube` + `Auto-Solve`.
- **Native `9:16` Vertical Mobile Mode (`📱 9:16` or `?aspect=9x16`):** true native `1080×1920` portrait rendering with zero blurred bars and direct recording.
- **Atmospheres, Palettes & Procedural Audio:** Day, Sunset, Night (3D lamps & fireworks), Rain, 3D Lightning Storms, local-space Winter Snow, 5 live GLSL retro palettes, and Web Audio SFX (`src/audio.js`).

---

## 🗺️ Modular Cities (24 × 3×3 · 216 Tiles · 4 Cubes)

- **Cuenca (`CUE`, v10)** · **Cádiz (`CAD`, v10)** · **Oviedo (`OVD`, v10)** · **Alicante (`ALC`, v10)** · **León (`LEN`, v10)** · **Cáceres (`CAC`, v10)** · **Ronda (`RON`, v7)** · **Salamanca (`SAL`, v7)** · **Málaga (`MLG`, v7)** · **Mérida (`MER`, v7)** · **Segovia (`SEG`, v6)** · **Córdoba (`COR`, v6)** · **Palma (`PMI`, v6)** · **Tenerife (`TFN`, v6)** · **Zaragoza (`ZAZ`, v5)** · **Santiago (`SCQ`, v5)** · **San Sebastián (`DON`, v4)** · **Toledo (`TOL`, v4)** · **Valencia (`VLC`, v3)** · **Granada (`GRX`, v3)** · **Seville (`SEV`, v2.2)** · **Bilbao (`BIO`, v2.2)** · **Barcelona (`BCN`, v2.1)** · **Madrid (`MAD`, v2.0)** + all **8 classic v1 dioramas**.

---

## 🚀 Engine Architecture (v10.0)

- **100% custom native WebGL2 renderer (`src/webgl-voxel.js`, `src/rubik.js`, `src/exporter3d.js`, zero libraries):**
  - Dual rendering profile: **Ultra HD Miniature** (`1920×1080` / `1080×1920` with 4K 9-tap PCF shadows, 8-dir SSAO, hemisphere + Fresnel/specular shading, smooth bloom, FXAA, Tilt-Shift & ACES Filmic) + **Fine Pixel Art** (`960×540 ×2` / `640×360 ×3` with `GL_NEAREST`) + real-time 2-pass **Split-Screen comparator**.
  - Per-tile `mat4` transforms, X-Ray underground cutaway (`uCutaway`), 1st-person street camera (`eyePos`/`lookTarget`), 6-face live local gravity, 24-city interactive Spain Map (`src/spain-map.js`), binary `.STL`/`.GLB` exporter (`src/exporter3d.js`), and procedural Web Audio (`src/audio.js`).

---

## ⚡ Quick Start

Zero `npm install`, zero build step — just a static local server:

```bash
git clone https://github.com/itsfinidi/voxel-studio.git
cd voxel-studio
python3 serve.py
```

Open **http://127.0.0.1:5310/** in your browser.

---

## 📄 License

Licensed under **MIT**. See [LICENSE](LICENSE). Built by **finidi dev** (`@itsfinidi`).
