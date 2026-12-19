<div align="center">

# 🇪🇸 Voxel Studio 8.0 — Cubo de Rubik 3×3×3 Vivo · 18 Ciudades · Arrastre Táctil 3D & 9:16 Nativo

### Dioramas modulares ensamblables y Cubo de Rubik 3D jugable con gravedad local viva (WebGL2 nativo · 0 dependencias)

**18 Ciudades (162 piezas animadas) · Gravedad local viva en las 6 caras del Cubo · Arrastra cualquier cara para girar capas (Raycasting 3D) · Formato móvil 9:16 nativo (`540×960 ×2 = 1080×1920`) · 6 Climas · Reto Diario · 0 librerías**

[![Demo en vivo](https://img.shields.io/badge/Demo%20en%20vivo-GitHub%20Pages-16a34a?style=for-the-badge)](https://itsfinidi.github.io/voxel-studio/)
[![Español](https://img.shields.io/badge/Idioma-Espa%C3%B1ol-c60b1e?style=for-the-badge)](README.md)
[![English](https://img.shields.io/badge/Language-English-1d4ed8?style=for-the-badge)](README.en.md)

[![JavaScript](https://img.shields.io/badge/JavaScript-ES%20Modules-f7df1e?style=flat-square&logo=javascript&logoColor=000)](src/webgl-voxel.js)
[![WebGL2](https://img.shields.io/badge/Motor-WebGL2%20v8%20Gravedad%206%20Caras%20+%20Raycast%203D%20+%209:16-8b5cf6?style=flat-square)](#arquitectura-del-motor-v80)
[![Zero Dependencies](https://img.shields.io/badge/Dependencias-0-22c55e?style=flat-square)](#inicio-rápido)
[![Modular Cities](https://img.shields.io/badge/Ciudades-18%20Ciudades%20·%20162%20Tiles%20·%203%20Cubos-f97316?style=flat-square)](#ciudades-modulares-disponibles-18--3×3--162-piezas)
[![License: MIT](https://img.shields.io/badge/Licencia-MIT-0ea5e9?style=flat-square)](LICENSE)

<br>

![Voxel Studio 8.0 — Cubo de Rubik 3×3×3 vivo con gravedad local en las 6 caras (barcos, coches y fuentes en vertical!)](assets/rubik-espana-hero.png)

![Voxel Studio 8.0 — Cubo 6 Climas con tráfico nocturno y nieve en las 6 caras simultáneamente](assets/rubik-6-climas.png)

<p align="center">
  <img src="assets/rubik-vertical-9x16.png" width="44%" alt="Voxel Studio 8.0 — Render vertical móvil nativo 1080×1920 sin bandas" />
  <img src="assets/rubik-climas-9x16.png" width="44%" alt="Voxel Studio 8.0 — Cubo 6 Climas en vertical 1080×1920 nativo" />
</p>

![Voxel Studio 7.0 — 4 nuevas ciudades en resolución nativa 1920×1080: Ronda, Salamanca, Málaga y Mérida](assets/nuevas-4-ciudades-v7.png)

![Voxel Studio 7.0 — Mapa Interactivo de España en Pixel Art con 18 ciudades (Península, Baleares y Canarias) y 162 piezas](assets/mapa-espana-18.png)

![Voxel Studio 7.0 — Shader de Nieve en espacio local sobre las 6 caras del Cubo de Rubik](assets/rubik-nieve-invierno.png)

![Voxel Studio 7.0 — Cubo de Rubik nocturno con luces 3D y fuegos artificiales](assets/rubik-noche-fuegos.png)

*Capturas nativas `1920×1080` exportadas directamente desde el motor (`📷`) sin sprites ni librerías externas.*

</div>

---

## ✨ Novedades en v8.0 — Cubo Vivo, Raycasting 3D Táctil y 9:16 Nativo

- **Gravedad local viva en las 6 caras del Cubo de Rubik:** coches, ferries, veleros, surfistas, molinos giratorios, fuentes, cascada del Tajo y el teleférico del Teide se animan en tiempo real pegados a cada cara del cubo (incluyendo faros nocturnos en el modo `6 Climas`), ¡incluso en mitad de un giro de 90°!
- **Arrastre táctil 3D directo sobre el Cubo (Raycasting):** toca o haz clic sobre cualquier casilla y arrastra en la dirección deseada para girar físicamente esa fila o columna con el gesto; arrastra fuera del cubo para orbitar la cámara 360°.
- **Modo Vertical Móvil Nativo `9:16` (`📱 9:16` o `?aspect=9x16`):** renderizado entero nativo `540×960 ×2 = 1080×1920` (o `360×640 ×3` en Retro) con encuadre vertical automático para móvil y grabación directa 1080×1920 sin bandas borrosas.

---

## ✨ Novedades en v7.0 — Edición Cubo de Rubik (18 Ciudades · 162 Piezas · 3 Cubos)

- **Cubo de Rubik 3×3×3 100 % jugable (`🧊 Cubo` o tecla `C`, `src/rubik.js`):**
  - 26 cubies reales con matrices enteras exactas, ranuras metálicas biseladas, **micro-expansión elástica + rebote mecánico** al girar capas (evitando colisiones entre torres altas) y sonido táctil *clack* procedural en Web Audio.
  - **6 temáticas / cubos curados:** `v7 Nuevas & Islas`, `6 Climas` (cada cara fija Día, Noche o Invierno Nieve y el clima viaja con cada tile al girar!), `Cubo 1 Clásicos`, `Cubo 2 Historia & Norte`, `6 Biomas` (por color dominante) y **`🧩 Reto Diario` (Daily Spain Cube)** con mezcla determinista por fecha, contador de movimientos/tiempo y resumen compartible para X.
  - **Controles táctiles + Auto-Solve + Aterrizar en Dron (`🚁 Dron`) + Loop 6 s (`🔁 6s`):** mezcla y resuelve animado paso a paso, aterriza directamente desde la cara superior del cubo al Tour Dron 3D de esa ciudad o graba un bucle WebM 1080p perfecto de 6 segundos.
- **4 nuevas ciudades (completando 18 ciudades = 3 Cubos de Rubik exactos sin repetir ciudad):**
  - **Ronda (`RON` · Andalucía):** Puente Nuevo de triple nivel sobre el desfiladero del Tajo con cascada viva, Casas Colgadas en cal blanca, Real Maestranza circular, Alameda del Tajo, Palacio de Mondragón, Santa María la Mayor, Puente Viejo & Arco de Felipe V, Baños Árabes y Serranía & Almocábar.
  - **Salamanca (`SAL` · Castilla y León):** Plaza Mayor barroca en arenisca dorada de Villamayor, Catedral Nueva & Vieja (Torre del Gallo), Casa de las Conchas & Clerecía, Universidad con *easter egg* de la rana, Puente Romano sobre el Tormes, **Casa Lis** con vidrieras Art Nouveau (`MAT_STAINED_GLASS`), Huerto de Calixto y Melibea, San Esteban y Torre del Clavero.
  - **Málaga (`MLG` · Costa del Sol):** Alcazaba & Teatro Romano, Castillo de Gibralfaro, Catedral «La Manquita», Muelle Uno con **El Cubo multicolor del Centre Pompidou** (un cubo dentro del Cubo!), La Farola & Playa de La Malagueta, Palmera de las Sorpresas & Puerto, Calle Larios con arcos de luces, Mercado de Atarazanas y Jardín de La Concepción.
  - **Mérida (`MER` · Extremadura):** Teatro Romano con doble columnata corintia, Anfiteatro Romano, Templo de Diana, **Acueducto de los Milagros** de granito y ladrillo con cigüeñas en los nidos, Puente Romano sobre el Guadiana, Alcazaba Árabe, Puente Lusitania de Calatrava, Arco de Trajano y Museo Nacional de Arte Romano.
- **Fondo Estudio Minimalista (`Estudio`), texturas y nieve en espacio local 3D:** nuevo fondo de estudio claro con sombra de contacto bajo el cubo flotante, iluminación 3 puntos en modo cubo y shader de nieve procedural que respeta las 6 orientaciones rotadas sin deslizarse.

---

## 🗺️ Ciudades modulares disponibles (18 × 3×3 · 162 piezas)

1. **Ronda (`RON`, v7.0)** · 2. **Salamanca (`SAL`, v7.0)** · 3. **Málaga (`MLG`, v7.0)** · 4. **Mérida (`MER`, v7.0)**
5. **Segovia (`SEG`, v6.0)** · 6. **Córdoba (`COR`, v6.0)** · 7. **Palma de Mallorca (`PMI`, v6.0)** · 8. **Tenerife (`TFN`, v6.0)**
9. **Zaragoza (`ZAZ`, v5.0)** · 10. **Santiago de Compostela (`SCQ`, v5.0)** · 11. **San Sebastián (`DON`, v4.0)** · 12. **Toledo (`TOL`, v4.0)**
13. **Valencia (`VLC`, v3.0)** · 14. **Granada (`GRX`, v3.0)** · 15. **Sevilla (`SEV`, v2.2)** · 16. **Bilbao (`BIO`, v2.2)** · 17. **Barcelona (`BCN`, v2.1)** · 18. **Madrid (`MAD`, v2.0)**

*(Además, los **8 dioramas clásicos v1** siguen accesibles en `v1`.)*

---

## 🚀 Arquitectura del motor v8.0

- **WebGL2 nativo 100 % propio (`src/webgl-voxel.js` + `src/rubik.js`, 0 dependencias):**
  - Render entero `960×540` (`×2 = 1920×1080`, `HD`) o `640×360` (`×3`, `Retro`) con `GL_NEAREST`, *texel snapping* ortográfico y matrices `mat4` completas por tile para el Cubo de Rubik 3×3×3.
  - Texturizado y acumulación de nieve en **espacio local por tile** + anulación de atmósfera por cara (`uTileMood`) para combinar Día, Noche e Invierno simultáneamente en un mismo cubo.
  - Mapa de sombras `2048×2048`, pipeline MRT (15 materiales + 5 filtros retro GLSL: Game Boy, PICO-8, Endesga 32, CRT Ámbar, Postal 1920), reflejos planares en tablero plano, tormenta con relámpagos 3D, 64 luces puntuales priorizadas, mapa interactivo de 18 ciudades (`src/spain-map.js`), multi-touch móvil y audio procedural Web Audio (`src/audio.js`).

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
