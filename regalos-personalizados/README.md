# Gaby Creaciones

Sitio web de catálogo de regalos personalizados (tazas, remeras, termos, quenchers, llaveros y más). Los clientes miran el catálogo y las fotos de trabajos realizados, y consultan cada producto directo por WhatsApp.

## Cómo correrlo

Requiere Node.js.

```bash
npm install        # instala las dependencias
npm run dev        # servidor de desarrollo (http://localhost:5173)
npm run lint       # revisa el código
npm run build      # genera la versión para publicar en dist/
npm run preview    # prueba localmente el build
```

## Dónde está cada cosa

- `src/App.jsx`: toda la página. Arriba están los datos (categorías, productos de cada sección y trabajos realizados) y el número de WhatsApp (`NUMERO_WHATSAPP`); abajo están los componentes.
- `src/App.css`: estilos y colores (variables en `:root`).
- `public/productos/`: fotos de productos y trabajos. Los nombres van en minúscula, sin tildes ni espacios (ej. `taza-magica.jpg`).
- `public/logo-gaby-creaciones.png`: logo del inicio.
- `index.html`: título, descripción y tipografías (Google Fonts).

Para agregar un producto: copiar la foto a `public/productos/` con nombre en minúscula y con guiones, y sumar una entrada con `producto(...)` en la sección que corresponda de `src/App.jsx`.

## Publicación

El sitio se publica en Netlify (configuración en `netlify.toml`: instala, corre `npm run build` y publica la carpeta `dist`).
