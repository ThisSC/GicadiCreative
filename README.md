# GICADI Creative — sitio web (Astro)

Migrado desde HTML/CSS/JS vanilla a Astro para resolver dos problemas del sitio anterior:
1. **SEO real por página** (título/meta/OG generados en el HTML inicial, no por JS después de cargar).
2. **Duplicación de marcado** al agregar casos de éxito nuevos.

## Requisitos
- Node.js 18 o superior (usa `node -v` para comprobarlo)

## Cómo trabajar en el proyecto

```bash
npm install       # una sola vez, instala Astro y sharp
npm run dev        # servidor local en http://localhost:4321 con recarga en vivo
npm run build       # genera el sitio estático final en /dist
npm run preview     # sirve /dist localmente para probar el build de producción
```

## Modelo de contenido

**Fuente única de verdad: `src/data/caseStudies.js`.** Ya no existe `staticListings.js`
ni el patrón de página suelta (`comunidad-hefziba.astro`) — todo proyecto del portafolio,
tenga o no narrativa completa, vive como un objeto dentro de `caseStudies`.

Cada objeto acepta un campo `layout`:

- **Sin `layout` (por defecto):** caso de éxito con fotografía de evento — reto,
  solución, stats, galería. Aparece como sección grande ("teaser") arriba de
  `/portafolio` y como página propia en `/portafolio/tu-slug`.
- **`layout: 'flyers'`:** colección de piezas gráficas (flyers, posters). Su
  página de detalle usa una galería tipo mosaico (masonry) donde cada imagen
  conserva su proporción original — cero recorte, aunque sean verticales,
  horizontales o cuadradas. Aparece como **una sola card** en el grid de
  "Colecciones de flyers" al final de `/portafolio`.
- **`showTeaser: false`** (opcional): excluye el proyecto de la sección de
  teasers grandes de `/portafolio`, aunque sí tenga su página de detalle.
  Se usa en las colecciones de flyers para no repetir el mismo contenido dos
  veces en la misma página.

### Cómo agregar un caso de éxito nuevo (con narrativa)

1. Copia las fotos optimizadas a `src/assets/images/portfolio/`
2. Agrega un objeto nuevo al array `caseStudies` (copia `elite-academia` como
   plantilla: `slug`, `name`, `tagline`, `metaTags`, `cover`, `stats`,
   `challenge`, `whatWeDid`, `gallery`, `ctaHeading`, `ctaText`, `teaser`)

Con eso se generan automáticamente: su teaser en `/portafolio`, su página de
detalle en `/portafolio/tu-slug` (con SEO propio), y — si además marcás
`layout: 'flyers'` — su card en el grid de colecciones.

### Cómo agregar una colección de flyers nueva (sin narrativa de evento)

1. Copia las fotos a `src/assets/images/portfolio/`
2. Agrega un objeto al array `caseStudies` con `layout: 'flyers'` y
   `showTeaser: false` (copia `workshop-cre-activos` como plantilla — el
   `challenge`/`whatWeDid` puede ser breve, ya que el foco es la galería)
3. Listo — aparece automáticamente como card en `/portafolio` y su página
   muestra todas las piezas de `gallery` sin recortar

## Calidad e integridad de imagen (leer antes de subir fotos nuevas)

- **Nunca fuerces un `width` en el componente `<Image>` mayor a la resolución
  real del archivo de origen** — Astro lo agranda (upscale) silenciosamente,
  lo que se ve borroso. Si no le pasás `width`, Astro usa la resolución nativa
  automáticamente (comportamiento por defecto en `project-cover`).
- Las galerías (`.project-gallery`, `.flyer-gallery`) son **masonry**: cada
  imagen se muestra en su proporción real, nunca se recorta ni se estira.
  Si necesitás que una foto se vea "cover" a propósito (llenar un marco fijo),
  es una decisión de diseño consciente, no el comportamiento por defecto.
- Los `stats` de `.project-stats` están pensados para valores cortos (`"7+"`,
  `"100%"`). Si usás una frase larga como valor, el CSS ya evita que desborde
  (`overflow-wrap` + `minmax(0,1fr)` en el grid), pero va a ocupar más espacio
  vertical — preferí valores cortos cuando sea posible.

## Scroll reveal

Los elementos con clase `.reveal` (cards del grid, imágenes de galería,
mosaicos de teaser, stats) aparecen con un fade + slide sutil al entrar en
viewport, vía `IntersectionObserver` (script en `BaseLayout.astro`, sin
dependencias externas). Respeta `prefers-reduced-motion`. Si agregás un
elemento nuevo que quieras animar igual, solo agregale la clase `reveal`.

## Estructura

```
src/
├── layouts/BaseLayout.astro     → head, meta SEO, fuentes, favicon, script de scroll-reveal
├── components/
│   ├── Header.astro / Footer.astro
│   ├── CaseStudyTeaser.astro    → mosaico + texto en /portafolio (casos con showTeaser !== false)
│   └── ListingCard.astro        → card del grid de colecciones de flyers
├── data/
│   └── caseStudies.js           → fuente ÚNICA de verdad de todo el portafolio
├── pages/
│   ├── index.astro              → /
│   ├── acerca-de.astro          → /acerca-de
│   ├── servicios.astro          → /servicios
│   ├── contacto.astro           → /contacto
│   └── portafolio/
│       ├── index.astro          → /portafolio (teasers + grid de colecciones de flyers)
│       └── [slug].astro         → /portafolio/[cualquier-slug-en-caseStudies]
├── styles/global.css
└── assets/images/                → logo, fotos de fundadora y portafolio (optimizadas en build)
```

## Desplegar a producción

`npm run build` genera `/dist` — es un sitio 100% estático.

Este repo está conectado a **Vercel** (build command `npm run build`, output
`dist`, detectado automáticamente por ser un proyecto Astro). Cada push a
`main` dispara un deploy de producción; cada Pull Request genera su propio
preview deploy con URL propia antes de mergear.

## Formulario de contacto

Actualmente abre WhatsApp con el mensaje prellenado (sin backend). Para
recibir los mensajes por correo/base de datos en vez de WhatsApp, se puede
conectar a Formspree, un endpoint propio, o una función serverless — decirle
a Cursor "conecta el formulario de /src/pages/contacto.astro a [servicio]"
con este README como contexto.
# GicadiCreative
