<div align="center">

# 🇪🇸 Voxel Studio 6.0 — 14 Ciudades de España, Paletas Retro, Tormenta & Tour Dron 3D

### Dioramas modulares ensamblables en pixel art 3D fino (WebGL2 nativo · 0 dependencias)

**14 Ciudades (126 piezas animadas) · Península, Baleares y Canarias · Paletas Retro GLSL en vivo · Tormenta con relámpagos 3D · Vuelo Guiado en Dron · Mega España 4×4 · 0 librerías**

[![Demo en vivo](https://img.shields.io/badge/Demo%20en%20vivo-GitHub%20Pages-16a34a?style=for-the-badge)](https://finididevsp.github.io/voxel-studio/)
[![Español](https://img.shields.io/badge/Idioma-Espa%C3%B1ol-c60b1e?style=for-the-badge)](README.md)
[![English](https://img.shields.io/badge/Language-English-1d4ed8?style=for-the-badge)](README.en.md)

[![JavaScript](https://img.shields.io/badge/JavaScript-ES%20Modules-f7df1e?style=flat-square&logo=javascript&logoColor=000)](src/webgl-voxel.js)
[![WebGL2](https://img.shields.io/badge/Motor-WebGL2%20v6%20Retro%20+%20Tormenta%20+%20Dron-8b5cf6?style=flat-square)](#arquitectura-del-motor-v60)
[![Zero Dependencies](https://img.shields.io/badge/Dependencias-0-22c55e?style=flat-square)](#inicio-rápido)
[![Modular Cities](https://img.shields.io/badge/Ciudades-14%20Ciudades%20·%20126%20Tiles-f97316?style=flat-square)](#ciudades-modulares-disponibles-14--3×3--126-piezas)
[![License: MIT](https://img.shields.io/badge/Licencia-MIT-0ea5e9?style=flat-square)](LICENSE)

<br>

![Voxel Studio 6.0 — Mapa Interactivo de España en Pixel Art con 14 ciudades (Península, Baleares y Canarias) y 126 piezas modulares](assets/mapa-espana-14.png)

![Voxel Studio 6.0 — Paletas Retro en tiempo real sobre WebGL2: Game Boy DMG, PICO-8, Endesga 32 y Postal 1920](assets/paletas-retro-4x.png)

![Voxel Studio 6.0 — Segovia 3×3 al atardecer (Acueducto Romano, Alcázar sobre el peñón, Catedral, Casa de los Picos y Sierra de Guadarrama)](assets/segovia-tarde-3x3.png)

![Voxel Studio 6.0 — Córdoba 3×3 al atardecer (Mezquita-Catedral, Puente Romano sobre el Guadalquivir, Patios de flores y Alcázar)](assets/cordoba-tarde-3x3.png)

![Voxel Studio 6.0 — Palma de Mallorca 3×3 (Catedral de La Seu reflejada en Parc de la Mar, Castillo circular de Bellver, Molinos de Es Jonquet y Tranvía de Sóller)](assets/palma-dia-3x3.png)

![Voxel Studio 6.0 — Tenerife 3×3 (Auditorio de Tenerife, Volcán El Teide con Teleférico, Drago Milenario, La Laguna y Playa de Las Teresitas)](assets/tenerife-tarde-3x3.png)

*Capturas nativas `1920×1080` exportadas directamente desde el motor (`📷`) sin sprites ni librerías externas.*

</div>

---

## ✨ Novedades en v6.0 — Mega Actualización (14 Ciudades · 126 Piezas · Motor v6)

- **4 nuevas ciudades (estrenando Baleares, Canarias y Castilla y León):**
  - **Segovia (`SEG`):** Acueducto Romano de doble arquería, Alcázar de Segovia sobre el peñón en la confluencia del Eresma, Catedral con vidrieras góticas, Casa de los Picos, Muralla & Puerta de San Andrés, Plaza Mayor con quiosco, Vera Cruz, Pradera de San Marcos y Sierra de Guadarrama & La Granja.
  - **Córdoba (`COR`):** Mezquita-Catedral con Patio de los Naranjos y arquería bicolor, Puente Romano y Puerta del Puente sobre el Guadalquivir reflectante, Torre de la Calahorra, Molino de la Albolafia con rueda giratoria, Alcázar con estanques, Patios Cordobeses en cal blanca y azulejo azul con macetas, Medina Azahara, Corredera & Templo Romano y Tendillas.
  - **Palma de Mallorca (`PMI` · Islas Baleares):** Catedral de La Seu con arbotantes y Gran Rosetón multicolor reflejada en el Parc de la Mar, Castillo circular de Bellver, Palacio Real de la Almudaina, Molinos de Es Jonquet con aspas giratorias, La Lonja, Paseo Marítimo & Marina, Bahía con ferry y veleros, Cala Turquesa & Faro de Portopí y Serra de Tramuntana con el Tranvía de Sóller.
  - **Tenerife (`TFN` · Islas Canarias):** Auditorio de Tenerife con gran ola blanca escultural continua sobre el Atlántico, Volcán El Teide nevado con Roques de García y Teleférico animado, Drago Milenario de Icod, La Laguna colonial colorida, Plaza de España & Lago, Castillo Negro, Puerto con ferry interinsular, Playa de Las Teresitas con surfista y Macizo de Anaga & Faro de Punta del Hidalgo.
- **Paletas Retro en tiempo real en GLSL (`🎨`):** aplica filtros pixel-art con dithering Bayer 4×4 en vivo a cualquier ciudad 3D: **Game Boy DMG (4 verdes)**, **PICO-8 (16 colores)**, **Endesga 32**, **CRT Ámbar** y **Postal 1920 Sepia**.
- **Motor de Tormenta real (`⛈`):** relámpagos 3D con rayo pixel-art en el cielo, flash direccional sobre la arquitectura, anillos de gotas de lluvia en el agua (`MAT_WATER`) y truenos procedurales sincronizados en Web Audio.
- **Vuelo Guiado en Dron (`▶ Tour` o tecla `T`):** ruta cinematográfica automática entre monumentos para cada ciudad en perspectiva 3D real, con umbrales de contorno adaptativos por profundidad.
- **3 nuevos materiales arquitectónicos en shader:** azulejo/cerámica vidriada (`MAT_AZULEJO`), vidriera gótica multicolor emisiva (`MAT_STAINED_GLASS`) y cal blanca andaluza/mediterránea (`MAT_WHITEWASH`).
- **Priorización inteligente de las 64 luces 3D, *texel snapping*, rutas temáticas en el Mapa y multi-touch móvil:** en `Mega España 4×4` se seleccionan dinámicamente las 64 luces más cercanas a cámara; el Mapa de España incluye las 14 ciudades (con recuadro interactivo de Canarias y rutas *Medieval* / *Islas*), más gestos *pinch-to-zoom* y giro con 2 dedos en móvil.

<div align="center">

![Voxel Studio 6.0 — Tormenta en Tenerife con relámpago 3D en vivo, anillos de lluvia en el mar y Auditorio iluminado](assets/tenerife-tormenta.png)

![Voxel Studio 6.0 — Mega España 4×4 de noche reuniendo las 14 ciudades con priorización de luces 3D y fuegos artificiales](assets/mega-espana-14-4x4.png)

</div>

---

## 🗺️ Ciudades modulares disponibles (14 × 3×3 · 126 piezas)

1. **Segovia (`SEG`, v6.0):** Acueducto Romano, Alcázar sobre el peñón, Catedral, Casa de los Picos, Muralla & San Andrés, Plaza Mayor, Vera Cruz, Pradera & El Parral y Guadarrama & La Granja.
2. **Córdoba (`COR`, v6.0):** Mezquita-Catedral, Puente Romano & Guadalquivir, Calahorra, Molino Albolafia, Alcázar Reyes Cristianos, Patios & Calleja de las Flores, Medina Azahara, Corredera & Templo y Tendillas.
3. **Palma de Mallorca (`PMI`, v6.0):** Catedral de La Seu & Parc de la Mar, Castillo circular de Bellver, Almudaina, Molinos de Es Jonquet, La Lonja, Paseo Marítimo, Bahía, Cala & Portopí y Tramuntana & Tranvía de Sóller.
4. **Tenerife (`TFN`, v6.0):** Auditorio de Tenerife, Volcán El Teide & Teleférico, Drago Milenario, La Laguna Colonial, Plaza de España & Lago, Castillo Negro, Puerto & Ferry, Las Teresitas & Surf y Anaga & Faro.
5. **Zaragoza (`ZAZ`, v5.0):** Basílica del Pilar, Puente de Piedra, Torre del Agua & Pabellón Puente, Puente Tercer Milenio, Aljafería, La Seo, Mercado Central, El Tubo y Parque Grande.
6. **Santiago de Compostela (`SCQ`, v5.0):** Catedral & Obradoiro con peregrinos, Hostal dos Reis Católicos, Pazo de Raxoi & Berenguela, San Martín Pinario, Alameda, Mercado de Abastos, Colegiata & Sar, Bonaval y Cidade da Cultura.
7. **San Sebastián / Donostia (`DON`, v4.0):** Bahía de La Concha, Peine del Viento & Igueldo, Ondarreta, Kursaal & Zurriola, Ayuntamiento, María Cristina, Urgull, Buen Pastor y Victoria Eugenia.
8. **Toledo (`TOL`, v4.0):** Alcázar de 4 torres, Catedral Primada, Zocodover, San Juan de los Reyes, Puerta de Bisagra, Judería y Río Tajo bajo San Martín y Alcántara.
9. **Valencia (`VLC`, v3.0):** L'Hemisfèric, Palau de les Arts, Assut de l'Or & Museu, L'Albufera, Serranos, Malvarrosa, Mercado & Lonja, Miguelete y Ayuntamiento con Falla.
10. **Granada (`GRX`, v3.0):** La Alhambra, Sierra Nevada (Mulhacén y Veleta), Generalife, Alcazaba & Carlos V, Sacromonte, Albaicín, Carrera del Darro y Catedral.
11. **Sevilla (`SEV`, v2.2):** La Giralda, Setas, Alcázar, Plaza de España, Maestranza, María Luisa y Guadalquivir bajo Triana, Torre del Oro y Alamillo.
12. **Bilbao (`BIO`, v2.2):** Guggenheim & Puppy, Funicular de Artxanda, Torre Iberdrola, Casco Viejo, San Mamés, Arriaga, Euskalduna, Zubizuri y Puente Colgante.
13. **Barcelona (`BCN`, v2.1):** Sagrada Familia, Park Güell, Casa Batlló & Pedrera, Torre Glòries, Plaça d'Espanya, Arc de Triomf, Ramblas & Colón, Port Vell y Barceloneta.
14. **Madrid (`MAD`, v2.0):** Puerta del Sol (Km 0), Gran Vía & Metrópolis, Puerta de Alcalá & Cibeles, Palacio Real & Sabatini, Torres KIO, Las Ventas, Plaza Mayor, Atocha y Retiro.

*(Además, los **8 dioramas clásicos v1** siguen accesibles en `v1`.)*

---

## 🚀 Arquitectura del motor v6.0

- **WebGL2 nativo 100 % propio (`src/webgl-voxel.js`, 0 dependencias):**
  - Render entero `960×540` (`×2 = 1920×1080`, `HD`) o `640×360` (`×3`, `Retro`) con `GL_NEAREST` y *texel snapping* ortográfico.
  - **Cámara dual ortográfica isométrica + perspectiva 3D real (`Dron` y `▶ Tour`)** con raycasting 3D exacto y contorno adaptativo por profundidad.
  - Mapa de sombras `2048×2048` adaptativo (`3×3` y `4×4`) + pipeline MRT (15 materiales incluyendo azulejo, vidriera gótica y cal blanca; biseles 1 px, contornos tintados 1 px, AO, bloom Bayer 4×4 y **5 filtros de paletas retro GLSL**).
  - **Reflejos planares 3D reales en agua** con anillos de lluvia, **tormenta con relámpagos 3D y truenos**, ciclo solar 24h (`src/styles.js`), **64 luces puntuales priorizadas por cercanía**, mapa interactivo de 14 ciudades (`src/spain-map.js`), multi-touch móvil y audio procedural Web Audio (`src/audio.js`).

---

## ⚡ Inicio rápido

Sin `npm install` ni compilación. Solo un servidor estático local:

```bash
git clone https://github.com/FinidiDevSp/voxel-studio.git
cd voxel-studio
python3 serve.py
```

Abre en el navegador: **http://127.0.0.1:5310/**

---

## 📄 Licencia

Distribuido bajo licencia **MIT**. Consulta [LICENSE](LICENSE).

Hecho por **finidi dev** (`@itsfinidi`).
