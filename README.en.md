<div align="center">

# 🇪🇸 Voxel Studio 6.0 — 14 Cities of Spain, Live Retro Palettes, Storms & Drone Tours

### Modular assembling fine pixel-art 3D dioramas (Pure Native WebGL2 · 0 Dependencies)

**14 Cities (126 animated tiles) · Mainland, Balearic & Canary Islands · Live GLSL Retro Palettes · 3D Lightning Storms · Guided Drone Tours · Mega Spain 4×4 · 0 libraries**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-16a34a?style=for-the-badge)](https://finididevsp.github.io/voxel-studio/)
[![Español](https://img.shields.io/badge/Idioma-Espa%C3%B1ol-c60b1e?style=for-the-badge)](README.md)
[![English](https://img.shields.io/badge/Language-English-1d4ed8?style=for-the-badge)](README.en.md)

[![JavaScript](https://img.shields.io/badge/JavaScript-ES%20Modules-f7df1e?style=flat-square&logo=javascript&logoColor=000)](src/webgl-voxel.js)
[![WebGL2](https://img.shields.io/badge/Engine-Pure%20WebGL2%20v6%20Retro%20+%20Storm%20+%20Drone-8b5cf6?style=flat-square)](#engine-architecture-v60)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0-22c55e?style=flat-square)](#quick-start)
[![Modular Cities](https://img.shields.io/badge/Cities-14%20Cities%20·%20126%20Tiles-f97316?style=flat-square)](#modular-cities-14--3×3--126-tiles)
[![License: MIT](https://img.shields.io/badge/License-MIT-0ea5e9?style=flat-square)](LICENSE)

<br>

![Voxel Studio 6.0 — Interactive Pixel-Art Spain Map with 14 cities (Mainland, Balearic & Canary Islands) and 126 modular tiles](assets/mapa-espana-14.png)

![Voxel Studio 6.0 — Live GLSL Retro Palettes: Game Boy DMG, PICO-8, Endesga 32 and Postal 1920](assets/paletas-retro-4x.png)

![Voxel Studio 6.0 — Segovia 3×3 at Golden Hour (Roman Aqueduct, fairytale Alcázar on the cliff, Cathedral, Casa de los Picos & Guadarrama)](assets/segovia-tarde-3x3.png)

![Voxel Studio 6.0 — Córdoba 3×3 at Golden Hour (Mezquita-Catedral, Roman Bridge over the Guadalquivir, Flower Patios & Alcázar)](assets/cordoba-tarde-3x3.png)

![Voxel Studio 6.0 — Palma de Mallorca 3×3 (La Seu Cathedral reflected in Parc de la Mar, circular Bellver Castle, Es Jonquet windmills & Sóller Tram)](assets/palma-dia-3x3.png)

![Voxel Studio 6.0 — Tenerife 3×3 (Auditorio de Tenerife sculptural wave, Mount Teide volcano & cable car, Drago Milenario, La Laguna & Las Teresitas)](assets/tenerife-tarde-3x3.png)

*Native `1920×1080` captures exported directly from the engine (`📷`) — zero external sprites or libraries.*

</div>

---

## ✨ What's New in v6.0 — Mega Update (14 Cities · 126 Tiles · Engine v6)

- **4 Brand-New Cities (debuting Balearic Islands, Canary Islands & Castile and León):**
  - **Segovia (`SEG`):** Double-tier Roman Aqueduct, fairytale Alcázar perched over the Eresma confluence, Gothic Cathedral with glowing stained glass, Casa de los Picos diamond-stone facade, Medieval Walls, Plaza Mayor bandstand, Vera Cruz templars church, Pradera de San Marcos & Guadarrama/La Granja fountains.
  - **Córdoba (`COR`):** Mezquita-Catedral with Patio de los Naranjos and signature red-and-white arches, Roman Bridge over the reflecting Guadalquivir, Calahorra Tower, rotating Albolafia waterwheel, Alcázar reflecting pools, whitewashed Patios with blue azulejo tiles & flower pots, Medina Azahara, Corredera & Roman Temple.
  - **Palma de Mallorca (`PMI` · Balearic Islands):** La Seu Cathedral with Gothic flying buttresses and glowing rose window reflected in Parc de la Mar, Spain's only circular castle (Bellver Castle), Almudaina Palace, spinning Es Jonquet windmills, La Lonja, Marina with sailboats & ferry, Turquoise Cove & Portopí Lighthouse, and Serra de Tramuntana with the wooden Sóller Tram.
  - **Tenerife (`TFN` · Canary Islands):** Auditorio de Tenerife with a continuous sculptural white wave arching over the Atlantic, snow-capped Mount Teide volcano (Spain's highest peak) with animated cable car & Roques de García, Drago Milenario, colorful colonial La Laguna, Plaza de España lake, Black Castle, Port ferry, Las Teresitas beach with surfer & Anaga Lighthouse.
- **Live GLSL Retro Palettes (`🎨`):** switch any 3D city on the fly to **Game Boy DMG (4-color)**, **PICO-8 (16-color)**, **Endesga 32**, **Amber CRT**, or **Postal 1920 Sepia** with real-time Bayer 4×4 dithering.
- **Real 3D Storm Engine (`⛈`):** jagged pixel-art lightning bolts in the sky, directional flash lighting across buildings, animated raindrop rings on water surfaces, and procedural Web Audio thunder.
- **Guided Drone Tours (`▶ Tour` or press `T`):** automatic smooth waypoint flights through each city's landmarks in real 3D perspective, with depth-adaptive outline thresholds.
- **3 New Spanish Architectural Shader Materials:** glazed ceramic tiles (`MAT_AZULEJO`), multicolored leaded stained glass (`MAT_STAINED_GLASS`), and warm Mediterranean whitewash (`MAT_WHITEWASH`).
- **Smart 64-Light Distance Prioritization, Ortho Texel Snapping, Themed Map Routes & Mobile Multi-Touch:** Mega Spain `4×4` dynamically prioritizes the 64 closest lights to camera; the 14-city Spain Map adds one-click themed mixes (*Medieval* / *Islands*) plus pinch-to-zoom and two-finger rotate on mobile.

<div align="center">

![Voxel Studio 6.0 — Live Storm in Tenerife with pixel-art lightning bolt, rain water ripples and glowing Auditorio](assets/tenerife-tormenta.png)

![Voxel Studio 6.0 — Mega Spain 4×4 at night uniting all 14 cities with prioritized 3D lighting and fireworks](assets/mega-espana-14-4x4.png)

</div>

---

## 🗺️ Modular Cities (14 × 3×3 · 126 Tiles)

- **Segovia (`SEG`, v6.0)** · **Córdoba (`COR`, v6.0)** · **Palma (`PMI`, v6.0)** · **Tenerife (`TFN`, v6.0)** · **Zaragoza (`ZAZ`, v5.0)** · **Santiago de Compostela (`SCQ`, v5.0)** · **San Sebastián (`DON`, v4.0)** · **Toledo (`TOL`, v4.0)** · **Valencia (`VLC`, v3.0)** · **Granada (`GRX`, v3.0)** · **Seville (`SEV`, v2.2)** · **Bilbao (`BIO`, v2.2)** · **Barcelona (`BCN`, v2.1)** · **Madrid (`MAD`, v2.0)** + all **8 classic v1 dioramas**.

---

## 🚀 Engine Architecture (v6.0)

- **100% custom native WebGL2 renderer (`src/webgl-voxel.js`, zero libraries):** integer fine pixel art (`960×540 ×2 = 1920×1080`, `GL_NEAREST`) with ortho texel snapping, dual Orthographic + Real 3D Perspective Drone & Guided Tour camera, adaptive `2048×2048` shadow map, 3-buffer MRT post-pass (15 architectural materials + 5 live GLSL retro palette shaders), planar 3D water reflections with rain ripples, live lightning storms, 64 distance-prioritized 3D point lights, 24h solar timelapse, 14-city Spain Map (`src/spain-map.js`), multi-touch mobile controls, and procedural Web Audio (`src/audio.js`).

---

## ⚡ Quick Start

```bash
git clone https://github.com/FinidiDevSp/voxel-studio.git
cd voxel-studio
python3 serve.py
```

Open **http://127.0.0.1:5310/** in your browser.

---

## 📄 License

Licensed under **MIT**. See [LICENSE](LICENSE). Built by **finidi dev** (`@itsfinidi`).
