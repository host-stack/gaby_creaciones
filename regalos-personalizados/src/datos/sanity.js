// Lectura del catálogo desde Sanity. Sin token: solo se lee lo publicado.
// Devuelve LA MISMA forma de datos que usa App.jsx:
//   { categorias, secciones, trabajosRealizados }
// (más, en cada ítem: ajusteFoto, srcSet, imagenGrande, foco, alt).
import { createClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";

// No son secretos (se ven en el navegador).
export const PROJECT_ID = "8jk0c5tu";
export const DATASET = "production";
const API_VERSION = "2025-02-19";

const cliente = createClient({
  projectId: PROJECT_ID,
  dataset: DATASET,
  apiVersion: API_VERSION,
  useCdn: true,
});

const constructor = createImageUrlBuilder({
  projectId: PROJECT_ID,
  dataset: DATASET,
});

export const ANCHOS_TARJETA = [400, 800, 1200];
export const ANCHO_VISOR = 1600;

// Dirección de una foto de Sanity al ancho pedido, en el mejor formato
// que acepte el navegador (WebP/AVIF) y sin agrandar.
export function urlFor(foto, ancho) {
  return constructor
    .image(foto)
    .width(ancho)
    .fit("max")
    .auto("format")
    .url();
}

export const srcSetDe = (foto, anchos = ANCHOS_TARJETA) =>
  anchos.map((a) => `${urlFor(foto, a)} ${a}w`).join(", ");

// Una consulta trae todo lo publicado y visible, ya ordenado por "Posición".
const FOTO = `foto, "ancho": foto.asset->metadata.dimensions.width, "alto": foto.asset->metadata.dimensions.height`;
const CONSULTA = `{
  "categorias": *[_type == "categoria" && visible != false] | order(orden asc) {
    _id, nombre, "slug": slug.current, descripcion, ajusteFoto, textoBoton,
    tituloSeccion, descripcionSeccion, esProductoUnico, orden, ${FOTO}
  },
  "subcategorias": *[_type == "subcategoria" && visible != false] | order(orden asc) {
    _id, nombre, "slug": slug.current, "categoria": categoria->slug.current,
    descripcion, ajusteFoto, tituloSeccion, descripcionSeccion, orden, ${FOTO}
  },
  "productos": *[_type == "producto" && visible != false] | order(orden asc) {
    _id, nombre, descripcion, textoAlternativo, ajusteFoto, orden,
    "categoria": categoria->slug.current,
    "subcategoria": subcategoria->slug.current, ${FOTO}
  },
  "trabajos": *[_type == "trabajoRealizado" && visible != false] | order(orden asc) {
    _id, titulo, descripcion, textoAlternativo, orden,
    "grupo": grupo->slug.current, ${FOTO}
  }
}`;

export async function pedirCatalogoSanity({ signal } = {}) {
  return cliente.fetch(CONSULTA, {}, { signal });
}

// Campos de imagen comunes a todo ítem.
function camposFoto(doc, ajusteFoto) {
  const h = ajusteFoto === "entera" ? null : doc.foto?.hotspot;
  return {
    imagen: urlFor(doc.foto, 800),
    srcSet: srcSetDe(doc.foto),
    imagenGrande: urlFor(doc.foto, ANCHO_VISOR),
    ancho: doc.ancho || undefined,
    alto: doc.alto || undefined,
    ajusteFoto: ajusteFoto || "recortada",
    // Punto de foco para object-position (solo si la dueña lo marcó).
    foco: h ? `${Math.round(h.x * 100)}% ${Math.round(h.y * 100)}%` : undefined,
  };
}

// Convierte la respuesta de Sanity a { categorias, secciones, trabajosRealizados }.
export function adaptarCatalogo(r) {
  const categorias = [];
  const secciones = {};
  const trabajosRealizados = {};
  const conFoto = (d) => d.foto?.asset?._ref;

  for (const c of r.categorias || []) {
    if (!conFoto(c)) continue;
    categorias.push({
      id: c.slug,
      nombre: c.nombre,
      descripcion: c.descripcion,
      ...camposFoto(c, c.ajusteFoto),
      boton: c.textoBoton || "Ver modelos",
      ...(c.esProductoUnico ? { productoUnico: true } : {}),
    });
    if (!c.esProductoUnico) {
      secciones[c.slug] = {
        titulo: c.tituloSeccion || c.nombre,
        descripcion: c.descripcionSeccion || "",
        _items: [],
      };
    }
  }

  const agregar = (clave, orden, item) =>
    secciones[clave]?._items.push({ orden, item });

  // Subcategorías: tarjeta dentro de su categoría + sección propia.
  for (const s of r.subcategorias || []) {
    if (!conFoto(s) || !secciones[s.categoria]) continue;
    agregar(s.categoria, s.orden, {
      id: `subcategoria-${s.slug}`,
      nombre: s.nombre,
      descripcion: s.descripcion,
      ...camposFoto(s, s.ajusteFoto),
      subcategoria: s.slug,
    });
    secciones[s.slug] = {
      titulo: s.tituloSeccion || s.nombre,
      descripcion: s.descripcionSeccion || "",
      _items: [],
    };
  }

  for (const p of r.productos || []) {
    if (!conFoto(p)) continue;
    // Un producto dentro de una subcategoría oculta se oculta también.
    const clave = p.subcategoria || p.categoria;
    if (!secciones[clave]) continue;
    agregar(clave, p.orden, {
      id: p._id,
      nombre: p.nombre,
      descripcion: p.descripcion,
      ...camposFoto(p, p.ajusteFoto),
      categoria: p.categoria,
      alt: p.textoAlternativo || undefined,
    });
  }

  for (const clave of Object.keys(secciones)) {
    const { _items, ...resto } = secciones[clave];
    secciones[clave] = {
      ...resto,
      productos: _items.sort((a, b) => a.orden - b.orden).map((x) => x.item),
    };
  }

  for (const t of r.trabajos || []) {
    if (!conFoto(t) || !t.grupo) continue;
    (trabajosRealizados[t.grupo] ||= []).push({
      id: t._id,
      nombre: t.titulo,
      descripcion: t.descripcion || "",
      ...camposFoto(t, "recortada"),
      alt: t.textoAlternativo || undefined,
      esTrabajo: true,
    });
  }

  return { categorias, secciones, trabajosRealizados };
}
