<div align="center">

# 🇪🇸 Voxel Studio 10.0 — Maqueta Ultra HD · 24 Ciudades (4 Cubos) · Subsuelo · Paseo 1.ª Persona · STL/GLB

### Dioramas modulares y Cubo de Rubik 3×3×3 vivo con motor WebGL2 Maqueta Ultra HD 1080p, corte geológico de subsuelo, paseo a pie de calle y exportación 3D nativa (0 dependencias)

**24 Ciudades (216 piezas = 4 Cubos completos) · Motor Maqueta Ultra HD 1080p sin pixelado + Comparador Split en vivo · Modo Subsuelo / X-Ray (Metro de Madrid vivo + magma del Teide) · Paseo 1.ª persona (`WASD`) · Exportación binaria `.STL` y `.GLB` · 9:16 nativo · 0 librerías**

[![Demo en vivo](https://img.shields.io/badge/Demo%20en%20vivo-GitHub%20Pages-16a34a?style=for-the-badge)](https://itsfinidi.github.io/voxel-studio/)
[![Español](https://img.shields.io/badge/Idioma-Espa%C3%B1ol-c60b1e?style=for-the-badge)](README.md)
[![English](https://img.shields.io/badge/Language-English-1d4ed8?style=for-the-badge)](README.en.md)

[![JavaScript](https://img.shields.io/badge/JavaScript-ES%20Modules-f7df1e?style=flat-square&logo=javascript&logoColor=000)](src/webgl-voxel.js)
[![WebGL2](https://img.shields.io/badge/Motor-WebGL2%20v10%20Ultra%20HD%20+%20Subsuelo%20+%20STL/GLB-8b5cf6?style=flat-square)](#arquitectura-del-motor-v100)
[![Zero Dependencies](https://img.shields.io/badge/Dependencias-0-22c55e?style=flat-square)](#inicio-rápido)
[![Modular Cities](https://img.shields.io/badge/Ciudades-24%20Ciudades%20·%20216%20Tiles%20·%204%20Cubos-f97316?style=flat-square)](#ciudades-modulares-disponibles-24--3×3--216-piezas)
[![License: MIT](https://img.shields.io/badge/Licencia-MIT-0ea5e9?style=flat-square)](LICENSE)

<br>

![Voxel Studio 10.0 — Comparador en vivo Pixel Retro vs Maqueta Ultra HD 1080p sobre Cádiz](assets/split-ultra-vs-pixel.png)

![Voxel Studio 10.0 — Cubo de Rubik #4 Ultra HD con las 6 nuevas ciudades de España](assets/rubik-cubo4-v10.png)

![Voxel Studio 10.0 — Modo Subsuelo / Corte Geológico 3D en Madrid con túneles y trenes de Metro en marcha](assets/madrid-subsuelo-xray.png)

![Voxel Studio 10.0 — Modo Subsuelo / Corte Geológico 3D en Tenerife mostrando la cámara de magma bajo el Teide](assets/tenerife-subsuelo-magma.png)

![Voxel Studio 10.0 — Modo Paseo a Pie de Calle en primera persona hacia la Catedral de León](assets/leon-paseo-calle.png)

![Voxel Studio 10.0 — Dron 3D con lente Tilt-Shift en Cuenca (Casas Colgadas y Puente de San Pablo)](assets/cuenca-ultra-dron.png)

![Voxel Studio 10.0 — Mapa Interactivo de España con 24 ciudades (Península, Baleares y Canarias) y 216 piezas](assets/mapa-espana-24.png)

<p align="center">
  <img src="assets/rubik-vertical-9x16.png" width="44%" alt="Voxel Studio — Render vertical móvil nativo 1080×1920 sin bandas" />
  <img src="assets/rubik-climas-9x16.png" width="44%" alt="Voxel Studio — Cubo 6 Climas en vertical 1080×1920 nativo" />
</p>

*Capturas nativas `1920×1080` exportadas directamente desde el motor (`📷`) sin sprites ni librerías externas.*

</div>

---

## ✨ Novedades en v10.0 — Maqueta Ultra HD, Subsuelo, Paseo, STL/GLB y 24 Ciudades (4 Cubos)

- **Motor Maqueta Ultra HD `1920×1080` (`Ultra` por defecto · cero pixelado):**
  - Sombras suaves **4K (`4096×4096`) PCF 9-tap**, iluminación hemisférica cielo/suelo + **Fresnel y brillo especular** por material, oclusión ambiental **SSAO en 8 direcciones**, agua orgánica con reflejo planar suavizado, bloom cinematográfico, **FXAA**, lente opcional **Tilt-Shift** (`🔍 Maqueta`) y tone mapping **ACES Filmic**.
  - Geometría arquitectónica refinada: arcos de 12 dovelas, cúpulas suaves, árboles multi-copa, ventanas con dintel+alféizar y vigas/cables diagonales (`beam`).
  - Alternable en 1 clic con `Pixel` (`960×540`) y `Retro` (`640×360`).
- **Comparador en vivo Split (`🌓 Split`):** deslizador interactivo en pantalla dividida que renderiza en dos pasadas reales **Pixel Retro** a la izquierda y **Maqueta Ultra HD** a la derecha en tiempo real.
- **Modo Subsuelo / Corte Geológico 3D (`🚇 Subsuelo` o tecla `X`):** eleva la ciudad para revelar el estrato geológico y la vida subterránea: **túneles y trenes de Metro en marcha** en Madrid, Barcelona, Valencia, Sevilla y Bilbao; **cámara de magma incandescente y conducto volcánico** bajo el Teide en Tenerife; y galerías romanas, aljibes y criptas históricas en el resto de ciudades.
- **Modo Paseo a Pie de Calle (`🚶 Paseo` o tecla `P`):** cámara en primera persona a ras de calle recorriendo los monumentos con movimiento `WASD`/flechas, giro con ratón y opción de piloto automático.
- **Exportación 3D nativa binaria (`📦 .STL` y `🧊 .GLB`, `src/exporter3d.js`):** exporta cualquier ciudad 3×3 o un Cubo de Rubik 3×3×3 completo directamente desde el navegador (0 librerías) listo para **impresión 3D** (`.STL` en milímetros) o para **Blender / Unity / Three.js** (`.GLB` glTF 2.0 con normales y colores lineales por vértice).
- **6 nuevas ciudades (alcanzando 24 ciudades · 216 piezas = 4 Cubos de Rubik completos sin repetir):**
  - **Cuenca (`CUE` · Castilla-La Mancha):** Casas Colgadas sobre la Hoz del Huécar, Puente metálico de San Pablo, Catedral gótica, Plaza Mayor, Torre de Mangana, Ciudad Encantada, Parador de San Pablo, Hoz del Júcar y Ermita de las Angustias.
  - **Cádiz (`CAD` · Andalucía):** Catedral con cúpula dorada junto al Campo del Sur, Playa de La Caleta y Balneario de La Palma, Castillo de San Sebastián, Castillo de Santa Catalina, Torre Tavira, Gran Teatro Falla, Puente de la Constitución de 1812 (atirantado), Puerta de Tierra y Parque Genovés.
  - **Oviedo (`OVD` · Asturias):** Santa María del Naranco, San Miguel de Lillo, Catedral de San Salvador con aguja gótica, Plaza del Fontán, Teatro Campoamor, Campo de San Francisco, Palacio de Exposiciones de Calatrava, Foncalada y bulevar de la sidra en Gascona.
  - **Alicante (`ALC` · Comunidad Valenciana):** Castillo de Santa Bárbara sobre el monte Benacantil, Explanada de España con mosaico ondulado, Playa del Postiguet, Barrio de Santa Cruz, Puerto Deportivo, Concatedral de San Nicolás, Mercado Central, Luceros y Tabarca.
  - **León (`LEN` · Castilla y León):** Catedral gótica con vidrieras iluminadas (`MAT_STAINED_GLASS`), Casa Botines de Gaudí, Basílica de San Isidoro, Hostal de San Marcos, MUSAC de paneles multicolores, Barrio Húmedo, Plaza Mayor, Muralla Romana y Río Bernesga.
  - **Cáceres (`CAC` · Extremadura):** Torre de Bujaco y Plaza Mayor, Arco de la Estrella, Concatedral de Santa María, Palacio de las Veletas y Aljibe almohade, Torre de los Pozos, Palacio de los Golfines, San Francisco Javier, Plaza de San Jorge y Muralla almohade con cigüeñas.

---

## ✨ Funciones heredadas clave (v7.0 – v8.0)

- **Cubo de Rubik 3×3×3 vivo (`🧊 Cubo` o `C`, `src/rubik.js`):** 26 cubies reales, gravedad local viva en las 6 caras (coches, barcos, fuentes, cascadas y teleférico funcionan incluso boca abajo o en mitad de un giro), arrastre táctil 3D directo (Raycasting), 4 Cubos temáticos + `6 Climas` + `🧩 Reto Diario` + `Auto-Solve`.
- **Modo Vertical Móvil Nativo `9:16` (`📱 9:16` o `?aspect=9x16`):** render nativo `1080×1920` sin bandas borrosas, encuadre móvil automático y grabación directa.
- **Climas, Paletas y Audio:** Día, Tarde, Noche con farolas y fuegos artificiales, Lluvia, Tormenta con relámpagos 3D, Nieve en espacio local 3D, 5 filtros retro GLSL y audio procedural Web Audio (`src/audio.js`).

---

## 🗺️ Ciudades modulares disponibles (24 × 3×3 · 216 piezas · 4 Cubos)

1. **Cuenca (`CUE`, v10)** · 2. **Cádiz (`CAD`, v10)** · 3. **Oviedo (`OVD`, v10)** · 4. **Alicante (`ALC`, v10)** · 5. **León (`LEN`, v10)** · 6. **Cáceres (`CAC`, v10)**
7. **Ronda (`RON`, v7)** · 8. **Salamanca (`SAL`, v7)** · 9. **Málaga (`MLG`, v7)** · 10. **Mérida (`MER`, v7)** · 11. **Segovia (`SEG`, v6)** · 12. **Córdoba (`COR`, v6)**
13. **Palma de Mallorca (`PMI`, v6)** · 14. **Tenerife (`TFN`, v6)** · 15. **Zaragoza (`ZAZ`, v5)** · 16. **Santiago (`SCQ`, v5)** · 17. **San Sebastián (`DON`, v4)** · 18. **Toledo (`TOL`, v4)**
19. **Valencia (`VLC`, v3)** · 20. **Granada (`GRX`, v3)** · 21. **Sevilla (`SEV`, v2.2)** · 22. **Bilbao (`BIO`, v2.2)** · 23. **Barcelona (`BCN`, v2.1)** · 24. **Madrid (`MAD`, v2.0)**

*(Además, los **8 dioramas clásicos v1** siguen accesibles en `v1`.)*

---

## 🚀 Arquitectura del motor v10.0

- **WebGL2 nativo 100 % propio (`src/webgl-voxel.js`, `src/rubik.js`, `src/exporter3d.js`, 0 dependencias):**
  - Doble perfil de renderizado: **Maqueta Ultra HD** (`1920×1080` / `1080×1920` suave con shadow map 4K PCF 9-tap, SSAO 8-dir, Fresnel/especular, bloom, FXAA, Tilt-Shift y ACES Filmic) + **Pixel Art fino** (`960×540 ×2` / `640×360 ×3` con `GL_NEAREST`) y **Split-Screen 2-pass** en tiempo real.
  - Matrices `mat4` por tile, corte geológico X-Ray (`uCutaway`), cámara 1.ª persona (`eyePos`/`lookTarget`), gravedad local en 6 caras del Cubo, mapa interactivo de 24 ciudades (`src/spain-map.js`), exportador binario `.STL`/`.GLB` (`src/exporter3d.js`) y audio procedural Web Audio (`src/audio.js`).

---

## ⚡ Inicio rápido

Sin `npm install` ni compilación. Solo un servidor estático local:

```bash
git clone https://github.com/itsfinidi/voxel-studio.git
cd voxel-studio
python3 serve.py
```

Abre en el navegador: **http://127.0.0.1:5310/**

---

## 📄 Licencia

Distribuido bajo licencia **MIT**. Consulta [LICENSE](LICENSE).

Hecho por **finidi dev** (`@itsfinidi`).
