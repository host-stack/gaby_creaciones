// De dónde salen los datos del catálogo.
//   "sanity": se lee de Sanity; si falla o tarda más de 6 s, se usa el respaldo local.
//   "local":  se usan siempre los datos de catalogo.js (la web como antes).
// Para volver atrás sin tocar nada más: cambiar la palabra de abajo a "local".
import { useEffect, useState } from "react";
import { categorias, secciones, trabajosRealizados } from "./catalogo.js";

export const FUENTE_DATOS = "sanity";
export const TIEMPO_MAXIMO_MS = 6000;

// Fotos que se muestran ENTERAS (no recortadas). Es la lista que antes vivía
// en ImagenProducto; en Sanity pasa a ser el campo "Cómo mostrar la foto".
const FOTOS_ENTERAS = [
  "alcancia", "quencher", "hoppie", "termo", "vaso-de-acero",
  "vaso-cervecero", "taza-arenada", "tazas-arenadas", "taza-con-borde-dorado",
  "/productos/taza.jpg", "cuadro-3d", "cajitas", "toallita", "carpeta",
];
const ajusteLocal = (item) =>
  FOTOS_ENTERAS.some((n) => item.imagen.includes(n)) ? "entera" : "recortada";
const conAjuste = (item) => ({
  ...item,
  ajusteFoto: ajusteLocal(item),
  // Antes lo hacía una regla de CSS por nombre de archivo.
  ...(item.imagen.endsWith("/productos/taza.jpg") ? { foco: "50% 0%" } : {}),
});

// Datos locales con la misma forma que los de Sanity.
export function datosLocales() {
  return {
    categorias: categorias.map(conAjuste),
    secciones: Object.fromEntries(
      Object.entries(secciones).map(([clave, s]) => [
        clave,
        { ...s, productos: s.productos.map(conAjuste) },
      ])
    ),
    trabajosRealizados: Object.fromEntries(
      Object.entries(trabajosRealizados).map(([clave, lista]) => [
        clave,
        lista.map(conAjuste),
      ])
    ),
  };
}

// Lista plana para el buscador (misma lógica que tenía App.jsx).
export function armarListaBuscador({ categorias: cats, secciones: secs }) {
  return [
    ...Object.entries(secs).flatMap(([categoria, datos]) =>
      datos.productos.map((item) => ({ ...item, categoria }))
    ),
    ...cats
      .filter((item) => item.productoUnico)
      .map((item) => ({ ...item, categoria: item.id })),
  ];
}

// Devuelve { datos, origen: "sanity" | "local" | "respaldo" }. Nunca lanza.
export async function cargarCatalogo() {
  if (FUENTE_DATOS !== "sanity") {
    return { datos: datosLocales(), origen: "local" };
  }
  const control = new AbortController();
  const reloj = setTimeout(() => control.abort(), TIEMPO_MAXIMO_MS);
  try {
    // Se carga recién acá: con "local" el cliente de Sanity ni se descarga.
    const { pedirCatalogoSanity, adaptarCatalogo } = await import("./sanity.js");
    const crudo = await pedirCatalogoSanity({ signal: control.signal });
    const datos = adaptarCatalogo(crudo);
    // Sanity vacío (por ejemplo antes de migrar) = no hay catálogo: respaldo.
    if (datos.categorias.length === 0) throw new Error("Sanity sin categorías");
    return { datos, origen: "sanity" };
  } catch {
    return { datos: datosLocales(), origen: "respaldo" };
  } finally {
    clearTimeout(reloj);
  }
}

// Para App: { estado: "cargando" | "listo", datos, origen }.
// Con "local" los datos están desde el primer momento (sin esqueleto).
export function useCatalogo() {
  const [resultado, setResultado] = useState(() =>
    FUENTE_DATOS === "sanity"
      ? null
      : { datos: datosLocales(), origen: "local" }
  );

  useEffect(() => {
    if (resultado) return undefined;
    let vigente = true;
    cargarCatalogo().then((r) => {
      if (vigente) setResultado(r);
    });
    return () => {
      vigente = false;
    };
  }, [resultado]);

  return resultado
    ? { estado: "listo", ...resultado }
    : { estado: "cargando", datos: null, origen: null };
}
