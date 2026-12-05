
import { useEffect, useMemo, useRef, useState } from "react";
import "./App.css";
import { useCatalogo, armarListaBuscador } from "./datos/fuente.js";
import GabyTransporte from "./componentes/GabyTransporte.jsx";

// ==========================================
// CONFIGURACIÓN GENERAL
// ==========================================

const NUMERO_WHATSAPP = "595991183571";

// Ubicación (punto en el mapa). Horarios: lista de filas, se pueden sumar más.
const UBICACION = {
  lat: -25.4926624,
  lng: -54.8950305,
  linkMaps: "https://maps.google.com/?cid=15140917543691737818",
  lugar: "Minga Guazú",
  direccion: "Minga Guazú km 30, Barrio Piro'y, lado Monday",
  horarios: [
    { dias: "Lunes a sábado", horas: "07:00 a 17:00" },
  ],
};

// "595991183571" -> "0991 183 571"
const telefonoLocal = `0${NUMERO_WHATSAPP.slice(3, 6)} ${NUMERO_WHATSAPP.slice(6, 9)} ${NUMERO_WHATSAPP.slice(9)}`;

// ==========================================
// FUNCIONES GENERALES
// ==========================================

function normalizar(texto) {
  return String(texto)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function enlaceWhatsApp(nombreProducto = "") {
  const mensaje = nombreProducto
    ? `¡Hola! Vi ${nombreProducto} en el catálogo de Gaby Creaciones. Quisiera consultar el precio, la disponibilidad y las opciones de personalización.`
    : "¡Hola! Estuve viendo el catálogo de Gaby Creaciones y quisiera hacer una consulta sobre sus productos personalizados.";

  return `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(
    mensaje
  )}`;
}

function esCarpeta(item) {
  return (
    item?.id === "carpetas" ||
    item?.categoria === "carpetas" ||
    /^c\d+$/.test(item?.id || "")
  );
}

// ==========================================
// COMPONENTES WHATSAPP
// ==========================================

function IconoWhatsApp({ tamano = 18 }) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={tamano}
      height={tamano}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16.004 2.67A13.3 13.3 0 0 0 4.52 22.68L2.67 29.33l6.82-1.79a13.3 13.3 0 1 0 6.51-24.87Zm0 24.18a10.83 10.83 0 0 1-5.5-1.5l-.4-.24-4.05 1.06 1.08-3.94-.26-.41a10.85 10.85 0 1 1 9.13 5.03Zm5.95-8.12c-.33-.17-1.93-.95-2.23-1.06-.3-.11-.52-.17-.74.17-.22.33-.85 1.06-1.04 1.28-.19.22-.38.25-.7.08-.33-.16-1.37-.5-2.61-1.61-.96-.86-1.61-1.92-1.8-2.25-.19-.33-.02-.5.14-.67.15-.15.33-.39.49-.58.17-.19.22-.33.33-.55.11-.22.06-.41-.03-.58-.08-.17-.74-1.79-1.02-2.45-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.58.08-.88.41-.3.33-1.15 1.13-1.15 2.75s1.18 3.19 1.34 3.41c.17.22 2.32 3.54 5.62 4.97.79.34 1.4.54 1.88.69.79.25 1.5.22 2.07.13.63-.09 1.93-.79 2.2-1.55.27-.77.27-1.42.19-1.55-.08-.14-.3-.22-.63-.39Z" />
    </svg>
  );
}

/* Iconos: Lucide (https://lucide.dev), licencia ISC.
   Copyright (c) Lucide Contributors; partes basadas en Feather,
   Copyright (c) 2013-2022 Cole Bemis (MIT). Markup copiado, sin paquete. */
const iconos = {
  bus: (
    <>
      <path d="M8 6v6" />
      <path d="M15 6v6" />
      <path d="M2 12h19.6" />
      <path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" />
      <circle cx="7" cy="18" r="2" />
      <path d="M9 18h5" />
      <circle cx="16" cy="18" r="2" />
    </>
  ),
  flechaIzquierda: (
    <>
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </>
  ),
  lupa: (
    <>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </>
  ),
  mensaje: (
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
  ),
  portapapeles: (
    <>
      <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="m9 14 2 2 4-4" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  reloj: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </>
  ),
  flecha: (
    <>
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </>
  ),
  regalo: (
    <>
      <rect x="3" y="8" width="18" height="4" rx="1" />
      <path d="M12 8v13" />
      <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
      <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />
    </>
  ),
};

function IconoLucide({ size = 24, children }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

// variante: "primario" (consulta general), "secundario" (tarjetas)
// o "enlace" (galería). Con nombreProducto la etiqueta es "Consultar".
function BotonWhatsApp({
  nombreProducto = "",
  children,
  variante = "primario",
}) {
  return (
    <a
      className={`boton-consulta boton-consulta--${variante}`}
      href={enlaceWhatsApp(nombreProducto)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        nombreProducto
          ? `Consultar por WhatsApp: ${nombreProducto}`
          : undefined
      }
    >
      <IconoWhatsApp />
      {children ||
        (nombreProducto
          ? "Consultar"
          : "Hacer una consulta")}
    </a>
  );
}

function WhatsAppFlotante({ oculto = false, ocultoSuave = false }) {
  return (
    <a
      className={`whatsapp-flotante ${oculto ? "oculto" : ""} ${
        ocultoSuave ? "oculto-suave" : ""
      }`}
      href={enlaceWhatsApp()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp"
    >
      <IconoWhatsApp tamano={26} />

      <span className="whatsapp-flotante-texto">
        Consultanos
      </span>
    </a>
  );
}

// ==========================================
// FOTOGRAFÍAS AMPLIABLES
// ==========================================

// Medidas reales de las fotos de la galería: reservan el alto
// antes de cargar y evitan saltos al ir a un ancla.
const medidasTrabajos = {
  "collage-remeras.jpg": [1200, 800],
  "regalo1.jpg": [1200, 960],
  "regalo10.jpg": [1200, 900],
  "regalo2.jpg": [960, 1200],
  "regalo3.jpg": [960, 1200],
  "regalo4.jpg": [960, 1200],
  "regalo5.jpg": [960, 1200],
  "regalo6.jpg": [960, 1200],
  "regalo7.jpg": [960, 1200],
  "regalo8.jpg": [960, 1200],
  "regalo9.jpg": [960, 1200],
  "trabajo-taza-portada.jpg": [1200, 1200],
  "trabajo-taza.jpg": [960, 1200],
  "trabajo-taza1.jpg": [960, 1200],
  "trabajo-taza2.jpg": [960, 1200],
  "trabajo-taza3.jpg": [960, 1200],
  "trabajo-taza4.jpg": [960, 1200],
};

function ImagenProducto({ item, abrirImagen, eager = false }) {
  const medidasFoto =
    medidasTrabajos[item.imagen?.split("/").pop()] ||
    (item.ancho && item.alto ? [item.ancho, item.alto] : undefined);
  const medidas = item.esTrabajo ? medidasFoto : undefined;

  const [fallida, setFallida] = useState(false);

  // "Cómo mostrar la foto": entera (contener) o recortada (cubrir).
  const imagenEspecial = item.ajusteFoto === "entera";

  return (
    <button
      type="button"
      className={`boton-imagen ${
        imagenEspecial ? "imagen-contener" : ""
      } ${item.esTrabajo ? "imagen-trabajo" : ""}`}
      onClick={() => abrirImagen(item)}
      disabled={fallida}
      aria-label={`Ver fotografía de ${item.nombre}`}
    >
      {fallida ? (
        <span className="imagen-error">
          Fotografía no disponible
        </span>
      ) : (
        <>
          <img
            src={item.imagen}
            srcSet={item.srcSet}
            sizes={
              item.srcSet
                ? "(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
                : undefined
            }
            style={
              item.foco ? { objectPosition: item.foco } : undefined
            }
            alt={item.alt || item.nombre}
            width={medidas?.[0]}
            height={medidas?.[1]}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            onError={() => setFallida(true)}
          />

          <svg
            className="indicador-imagen"
            viewBox="0 0 24 24"
            width="32"
            height="32"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="5" />
            <path d="m20 20-4.5-4.5M11 9v4M9 11h4" />
          </svg>
        </>
      )}
    </button>
  );
}

// ==========================================
// TARJETAS DE PRODUCTOS
// ==========================================

function TarjetaProducto({
  item,
  abrirImagen,
  cambiarSeccion,
  eager = false,
}) {
  return (
    <article className="tarjeta">
      <ImagenProducto
        key={item.imagen}
        item={item}
        abrirImagen={abrirImagen}
        eager={eager}
      />

      <div className="tarjeta-contenido">
        <h3
          className={`titulo-producto ${
            esCarpeta(item) ? "notranslate" : ""
          }`}
          translate={esCarpeta(item) ? "no" : undefined}
        >
          {item.nombre}
        </h3>

        <p>{item.descripcion}</p>

        <div className="tarjeta-accion">
          {item.subcategoria && (
            <button
              type="button"
              className="boton-ver-tazas"
              onClick={() =>
                cambiarSeccion(item.subcategoria)
              }
            >
              Ver colores disponibles
            </button>
          )}

          <BotonWhatsApp
            nombreProducto={item.nombre}
            variante="secundario"
          />
        </div>
      </div>
    </article>
  );
}

function TarjetaCategoria({
  item,
  abrirImagen,
  cambiarSeccion,
  eager = false,
}) {
  return (
    <article className="tarjeta">
      <ImagenProducto
        key={item.imagen}
        item={{
          ...item,
          categoria: item.id,
          esCategoria: true,
        }}
        abrirImagen={abrirImagen}
        eager={eager}
      />

      <div className="tarjeta-contenido">
        <h3
          className={`titulo-producto ${
            esCarpeta(item) ? "notranslate" : ""
          }`}
          translate={esCarpeta(item) ? "no" : undefined}
        >
          {item.nombre}
        </h3>

        <p>{item.descripcion}</p>

        <div className="tarjeta-accion">
          {item.productoUnico ? (
            <BotonWhatsApp
              nombreProducto={item.nombre}
              variante="secundario"
            />
          ) : (
            <button
              type="button"
              className="boton-ver-tazas"
              translate={esCarpeta(item) ? "no" : undefined}
              onClick={() =>
                cambiarSeccion(item.id)
              }
            >
              {item.boton}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

// ==========================================
// BUSCADOR DE PRODUCTOS
// ==========================================

function BuscadorProductos({
  busqueda,
  setBusqueda,
}) {
  return (
    <div className="contenedor-buscador">
      <label
        htmlFor="buscar-productos"
        className="buscador-etiqueta"
      >
        ¿Qué producto estás buscando?
      </label>

      <div className="buscador-caja">
        <svg
          className="buscador-icono"
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>

        <input
          id="buscar-productos"
          type="search"
          autoComplete="off"
          placeholder="Buscar tazas, termos..."
          value={busqueda}
          onChange={(e) =>
            setBusqueda(e.target.value)
          }
        />

        {busqueda && (
          <button
            type="button"
            className="buscador-limpiar"
            onClick={() => setBusqueda("")}
          >
            Limpiar
          </button>
        )}
      </div>

      <p className="buscador-ayuda">
        Buscá por nombre, color o tipo de producto.
      </p>
    </div>
  );
}

// ==========================================
// NOTA DE IMÁGENES DE REFERENCIA
// ==========================================

// Aviso de fotos de referencia (catálogo y subsecciones;
// no va en la galería de trabajos ni en su visor).
function NotaReferencia() {
  return (
    <p className="nota-referencia">
      Imágenes de referencia. Cada pedido
      se personaliza a tu gusto.
    </p>
  );
}

// ==========================================
// NUESTROS TRABAJOS
// CON BOTONES DE WHATSAPP
// ==========================================

function NuestrosTrabajos({ abrirImagen, trabajos }) {
  return (
    <section
      id="nuestros-trabajos"
      className="nuestros-trabajos seccion"
    >
      <div className="contenedor">
        <div className="encabezado-seccion">
          <h2>Nuestros trabajos</h2>

          <p>
            Una muestra de nuestras creaciones realizadas
            con dedicación y cariño. Explorá los diseños
            y encontrá inspiración para tu próxima idea.
          </p>
        </div>

        {/* TRABAJOS: la foto manda, el texto va debajo */}

        <div className="trabajos-grid">
          {trabajos.map((item) => (
            <article
              className="trabajo-card"
              key={item.id}
            >
              <ImagenProducto
                key={item.imagen}
                item={item}
                abrirImagen={abrirImagen}
              />

              <div className="trabajo-contenido">
                <h3 className="titulo-producto">
                  {item.nombre}
                </h3>

                <p>{item.descripcion}</p>

                {/* BOTÓN DE CONSULTA */}

                <BotonWhatsApp
                  nombreProducto={item.nombre}
                  variante="enlace"
                />
              </div>
            </article>
          ))}
        </div>

        <p className="trabajos-nota">
          Imágenes de trabajos realizados.
          Los diseños son ejemplos de personalización.
        </p>
      </div>
    </section>
  );
}

// ==========================================
// CÓMO TRABAJAMOS
// ==========================================

function ComoTrabajamos() {
  const pasos = [
    {
      icono: iconos.lupa,
      titulo: "1. Elegí tu producto",
      descripcion:
        "Explorá el catálogo y buscá tu favorito.",
    },
    {
      icono: iconos.mensaje,
      titulo: "2. Consultanos",
      descripcion:
        "Escribinos por WhatsApp con el modelo, el diseño y los detalles que quieras.",
    },
    {
      icono: iconos.portapapeles,
      titulo: "3. Confirmá tu pedido",
      descripcion:
        "Coordinamos el diseño, el tiempo de entrega y el pago.",
    },
    {
      icono: iconos.regalo,
      titulo: "4. Recibí tu creación",
      descripcion:
        "Disfrutá tu regalo personalizado.",
    },
  ];

  return (
    <section
      id="como-trabajamos"
      className="como-trabajamos seccion"
    >
      <div className="contenedor">
        <div className="titulo-centrado">
          <div className="titulo-filetes">
            <span className="filete" aria-hidden="true" />
            <h2>Cómo pedir</h2>
            <span className="filete" aria-hidden="true" />
          </div>

          <p>Seguí estos pasos.</p>
        </div>

        <ol className="proceso-grid">
          {pasos.flatMap((paso, i) => [
            <li className="proceso-paso" key={paso.titulo}>
              <span className="proceso-circulo">
                <IconoLucide size={36}>
                  {paso.icono}
                </IconoLucide>
              </span>

              <div className="proceso-texto">
                <h3>{paso.titulo}</h3>
                <p>{paso.descripcion}</p>
              </div>
            </li>,
            i < pasos.length - 1 && (
              <li
                className="proceso-flecha"
                key={`f${i}`}
                aria-hidden="true"
              >
                ›
              </li>
            ),
          ])}
        </ol>

        <div className="proceso-final">
          <BotonWhatsApp />
        </div>
      </div>
    </section>
  );
}

// ==========================================
// APLICACIÓN PRINCIPAL
// ==========================================

const enlacesMenu = [
  { id: "inicio", etiqueta: "Inicio" },
  { id: "como-trabajamos", etiqueta: "Cómo pedir" },
  { id: "productos", etiqueta: "Catálogo" },
  { id: "nuestros-trabajos", etiqueta: "Trabajos" },
  { id: "nosotros", etiqueta: "Nosotros" },
  { id: "contacto", etiqueta: "Contacto" },
  { id: "transporte", etiqueta: "Transporte", separado: true },
];

// Secciones del catálogo en la URL: /#quenchers, /#tazas-arenadas...
const slugDeSeccion = (id) =>
  id === "arenadas" ? "tazas-arenadas" : id;

function seccionDeSlug(slug, secciones) {
  const id = slug === "tazas-arenadas" ? "arenadas" : slug;
  return secciones[id] ? id : null;
}

function seccionInicial(secciones) {
  return (
    seccionDeSlug(
      decodeURIComponent(window.location.hash.slice(1)),
      secciones
    ) || "catalogo"
  );
}

// Botón para salir de una categoría (mismo comportamiento que antes:
// vuelve con volverSeccion, que mantiene el hash y el botón "atrás").
function BotonVolver({ onClick, texto }) {
  return (
    <button
      type="button"
      className="boton-secundario boton-volver-seccion"
      onClick={onClick}
    >
      <IconoLucide size={20}>{iconos.flechaIzquierda}</IconoLucide>
      {texto}
    </button>
  );
}

function Catalogo({ datos }) {
  const { categorias, secciones, trabajosRealizados } = datos;

  // Datos derivados (el catálogo no cambia mientras la página está abierta).
  const listaParaBuscar = useMemo(
    () => armarListaBuscador(datos),
    [datos]
  );
  // Lista de la galería de trabajos para el visor
  const todosLosTrabajos = useMemo(
    () => Object.values(trabajosRealizados).flat(),
    [trabajosRealizados]
  );

  const [seccion, setSeccion] =
    useState(() => seccionInicial(secciones));

  const [busqueda, setBusqueda] =
    useState("");

  // visor: { lista, indice } con la lista de la vista actual
  const [visor, setVisor] = useState(null);

  const visorAbierto = visor !== null;

  const imagenAmpliada = visor
    ? visor.lista[visor.indice]
    : null;

  // true mientras los botones de WhatsApp de Transporte están a la vista
  const [botonesTransporteVisibles, setBotonesTransporteVisibles] =
    useState(false);
  const [menuAbierto, setMenuAbierto] =
    useState(false);

  const [seccionActiva, setSeccionActiva] =
    useState("inicio");

  const menuRef = useRef(null);
  const botonMenuRef = useRef(null);
  const botonCerrarRef = useRef(null);
  const focoAnterior = useRef(null);
  const toqueInicio = useRef(null);

  // ========================================
  // NAVEGACIÓN
  // ========================================

  function irA(id) {
    requestAnimationFrame(() => {
      document
        .getElementById(id)
        ?.scrollIntoView({
          behavior: "instant",
          block: "start",
        });
    });
  }

  function irAlInicio() {
    setSeccion("catalogo");
    setBusqueda("");
    setMenuAbierto(false);

    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${window.location.search}#inicio`
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function cambiarSeccion(nuevaSeccion) {
    if (
      nuevaSeccion !== "catalogo" &&
      !secciones[nuevaSeccion]
    ) {
      return;
    }

    setSeccion(nuevaSeccion);
    setBusqueda("");
    setMenuAbierto(false);

    // La sección queda en la URL (el botón atrás vuelve).
    const destino =
      nuevaSeccion === "catalogo"
        ? "productos"
        : slugDeSeccion(nuevaSeccion);

    if (window.location.hash !== `#${destino}`) {
      window.history.pushState(
        null,
        "",
        `${window.location.pathname}${window.location.search}#${destino}`
      );
    }

    irA("productos");
  }

  function volverSeccion() {
    cambiarSeccion(
      seccion === "arenadas"
        ? "tazas"
        : "catalogo"
    );
  }

  function abrirImagen(item) {
    focoAnterior.current =
      document.activeElement;

    setMenuAbierto(false);

    // El visor recorre la lista de la vista actual.
    let lista;

    if (item.esTrabajo) {
      lista = todosLosTrabajos;
    } else if (buscando) {
      lista = resultados;
    } else if (seccion === "catalogo") {
      lista = categorias.map((cat) => ({
        ...cat,
        categoria: cat.id,
        esCategoria: true,
      }));
    } else {
      lista = datosSeccion?.productos || [];
    }

    let indice = lista.findIndex(
      (el) => el.imagen === item.imagen && el.nombre === item.nombre
    );

    if (indice < 0) {
      lista = [item];
      indice = 0;
    }

    setVisor({ lista, indice });
  }

  function cerrarImagen() {
    setVisor(null);
  }

  function moverVisor(paso) {
    setVisor((v) =>
      v && v.lista.length > 1
        ? {
            ...v,
            indice:
              (v.indice + paso + v.lista.length) %
              v.lista.length,
          }
        : v
    );
  }

  // ========================================
  // SECCIÓN ACTIVA DE LA NAVEGACIÓN
  // (IntersectionObserver, sin listener de scroll)
  // ========================================

  useEffect(() => {
    const bloques = enlacesMenu
      .map((enlace) =>
        document.getElementById(enlace.id)
      )
      .filter(Boolean);

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            setSeccionActiva(entrada.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    bloques.forEach((el) =>
      observador.observe(el)
    );

    return () => observador.disconnect();
  }, []);

  // ========================================
  // MENÚ PARA CELULARES
  // ========================================

  useEffect(() => {
    if (!menuAbierto) return;

    function clickFuera(e) {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target)
      ) {
        setMenuAbierto(false);
      }
    }

    function teclas(e) {
      if (e.key === "Escape") {
        setMenuAbierto(false);
        botonMenuRef.current?.focus();
      }
    }

    function cambioAncho() {
      if (window.innerWidth >= 1024) {
        setMenuAbierto(false);
      }
    }

    document.addEventListener(
      "pointerdown",
      clickFuera
    );

    document.addEventListener(
      "keydown",
      teclas
    );

    window.addEventListener(
      "resize",
      cambioAncho
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        clickFuera
      );

      document.removeEventListener(
        "keydown",
        teclas
      );

      window.removeEventListener(
        "resize",
        cambioAncho
      );
    };
  }, [menuAbierto]);

  // ========================================
  // VISOR DE FOTOGRAFÍAS
  // ========================================

  useEffect(() => {
    if (!visorAbierto) return;

    const overflowAnterior =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    botonCerrarRef.current?.focus();

    function teclas(e) {
      if (e.key === "Escape") {
        cerrarImagen();
      }

      if (e.key === "ArrowLeft") {
        moverVisor(-1);
      }

      if (e.key === "ArrowRight") {
        moverVisor(1);
      }

      if (e.key !== "Tab") return;

      const elementos = Array.from(
        document.querySelectorAll(
          ".visor-contenido button:not(:disabled), .visor-contenido a[href]"
        )
      );

      if (!elementos.length) return;

      const primero = elementos[0];
      const ultimo =
        elementos[elementos.length - 1];

      if (
        e.shiftKey &&
        document.activeElement === primero
      ) {
        e.preventDefault();
        ultimo.focus();
      } else if (
        !e.shiftKey &&
        document.activeElement === ultimo
      ) {
        e.preventDefault();
        primero.focus();
      }
    }

    document.addEventListener(
      "keydown",
      teclas
    );

    return () => {
      document.body.style.overflow =
        overflowAnterior;

      document.removeEventListener(
        "keydown",
        teclas
      );

      if (focoAnterior.current?.isConnected) {
        focoAnterior.current.focus();
      }
    };
  }, [visorAbierto]);

  // ========================================
  // ENLACE DIRECTO A UNA SECCIÓN (ej. /#contacto)
  // La página se arma con React: el navegador no
  // encuentra el ancla al cargar, así que se salta acá.
  // ========================================

  useEffect(() => {
    const hash = decodeURIComponent(
      window.location.hash.slice(1)
    );

    if (!hash) return;

    // /#quenchers no es un id: se muestra en el catálogo
    const id = seccionDeSlug(hash, secciones) ? "productos" : hash;

    function saltar() {
      document
        .getElementById(id)
        ?.scrollIntoView({
          behavior: "instant",
          block: "start",
        });
    }

    saltar();
    window.addEventListener("load", saltar, {
      once: true,
    });

    return () =>
      window.removeEventListener("load", saltar);
  }, [secciones]);

  // ========================================
  // BOTÓN ATRÁS / ADELANTE DEL NAVEGADOR
  // ========================================

  useEffect(() => {
    function alCambiarUrl() {
      const hash = decodeURIComponent(
        window.location.hash.slice(1)
      );
      const sec = seccionDeSlug(hash, secciones);

      setSeccion(sec || "catalogo");
      setBusqueda("");
      setMenuAbierto(false);
      setVisor(null);

      if (sec || hash === "productos") {
        requestAnimationFrame(() => {
          document
            .getElementById("productos")
            ?.scrollIntoView({
              behavior: "instant",
              block: "start",
            });
        });
      }
    }

    window.addEventListener("popstate", alCambiarUrl);

    return () =>
      window.removeEventListener(
        "popstate",
        alCambiarUrl
      );
  }, [secciones]);

  // ========================================
  // ENTRADA SUAVE DE SECCIONES
  // El contenido es visible por defecto: la clase
  // js-anim solo se agrega si el JS corre y el
  // usuario no pidió reducir el movimiento.
  // ========================================

  useEffect(() => {
    const reducir = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Sin animación si hay reducción de movimiento, si se
    // abre un enlace directo (/#seccion) o si no hay
    // IntersectionObserver: todo queda visible.
    if (
      reducir ||
      window.location.hash ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const raiz = document.documentElement;
    const alto = window.innerHeight;

    // Lo que ya está en pantalla al cargar no se oculta.
    const bloques = Array.from(
      document.querySelectorAll(
        ".inicio-contenido, .seccion > .contenedor"
      )
    ).filter(
      (el) => el.getBoundingClientRect().top > alto * 0.92
    );

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("revelado");
            observador.unobserve(entrada.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );

    bloques.forEach((el) => {
      el.classList.add("revelar");
      observador.observe(el);
    });

    raiz.classList.add("js-anim");

    // Respaldo: si el observer no disparó (salto por código,
    // pestaña en segundo plano), a los 600 ms se ve todo.
    const respaldo = window.setTimeout(() => {
      bloques.forEach((el) =>
        el.classList.add("revelado")
      );
    }, 600);

    return () => {
      window.clearTimeout(respaldo);
      observador.disconnect();
      raiz.classList.remove("js-anim");
      bloques.forEach((el) =>
        el.classList.remove("revelar", "revelado")
      );
    };
  }, []);

  // ========================================
  // RESULTADOS DEL BUSCADOR
  // ========================================

  const texto = normalizar(busqueda);
  const buscando = texto.length > 0;

  const resultados = buscando
    ? listaParaBuscar.filter((item) => {
        const categoria = categorias.find(
          (cat) => cat.id === item.categoria
        );

        const nombreCategoria =
          item.categoria === "arenadas"
            ? "Tazas personalizadas"
            : categoria?.nombre || "";

        const contenido = normalizar(
          `${item.nombre} ${item.descripcion} ${item.categoria} ${nombreCategoria}`
        );

        return texto
          .split(/\s+/)
          .every((palabra) =>
            contenido.includes(palabra)
          );
      })
    : [];

  const datosSeccion = secciones[seccion];

  return (
    <div className="pagina">

      {/* ======================================
          ENCABEZADO
      ====================================== */}

      <a className="saltar-contenido" href="#contenido">
        Saltar al contenido
      </a>

      <header className="encabezado">
        <div className="encabezado-interior">
          <a
            className="marca"
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              irAlInicio();
            }}
          >
            <img
              className="marca-logo"
              src="/logo-gaby-creaciones.png"
              alt=""
              width="40"
              height="40"
            />

            <span className="marca-texto">
              <span className="nombre-marca">
                Gaby Creaciones
              </span>

              <span className="descripcion-marca">
                Regalos personalizados
              </span>
            </span>
          </a>

          <div
            className="contenedor-menu"
            ref={menuRef}
          >
            <button
              type="button"
              ref={botonMenuRef}
              className={`boton-menu ${
                menuAbierto ? "activo" : ""
              }`}
              aria-label={
                menuAbierto
                  ? "Cerrar menú"
                  : "Abrir menú"
              }
              aria-controls="navegacion-principal"
              aria-expanded={menuAbierto}
              onClick={() =>
                setMenuAbierto(!menuAbierto)
              }
            >
              <span
                className="boton-menu-icono"
                aria-hidden="true"
              >
                <span />
                <span />
                <span />
              </span>

              <span aria-hidden="true">
                {menuAbierto ? "Cerrar" : "Menú"}
              </span>
            </button>

            <nav
              id="navegacion-principal"
              className={`menu-navegacion ${
                menuAbierto ? "abierto" : ""
              }`}
              aria-label="Navegación principal"
            >
              {enlacesMenu.map((enlace) => (
                <a
                  key={enlace.id}
                  className={enlace.separado ? "menu-separado" : undefined}
                  href={`#${enlace.id}`}
                  aria-current={
                    seccionActiva === enlace.id
                      ? "true"
                      : undefined
                  }
                  onClick={(e) => {
                    if (enlace.id === "inicio") {
                      e.preventDefault();
                      irAlInicio();
                    } else if (
                      enlace.id === "productos"
                    ) {
                      e.preventDefault();
                      cambiarSeccion("catalogo");
                    } else {
                      setMenuAbierto(false);
                    }
                  }}
                >
                  {enlace.etiqueta}
                </a>
              ))}

              <a
                className="menu-contacto"
                href={enlaceWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  setMenuAbierto(false)
                }
              >
                Hacer una consulta
              </a>
            </nav>
          </div>
        </div>
      </header>

      {menuAbierto && (
        <div
          className="menu-velo"
          aria-hidden="true"
        />
      )}

      <main id="contenido">

        {/* ======================================
            PORTADA PRINCIPAL
        ====================================== */}

        <section
          id="inicio"
          className="inicio"
        >
          <div className="inicio-contenido">
            <h1>
              Regalos personalizados para{" "}
              <em>momentos especiales</em>
            </h1>

            <p className="texto-inicio">
              Tazas, remeras, termos, quenchers
              y más. Elegí tu modelo y consultanos
              por WhatsApp.
            </p>

            <div className="botones-inicio">
              <a
                href="#productos"
                className="boton"
                onClick={(e) => {
                  e.preventDefault();
                  cambiarSeccion("catalogo");
                }}
              >
                <IconoLucide size={18}>
                  {iconos.regalo}
                </IconoLucide>
                Ver catálogo
              </a>

              <a
                href="#como-trabajamos"
                className="enlace-texto"
              >
                Cómo pedir
              </a>
            </div>
          </div>

          <div className="inicio-foto">
            <img
              src="/logo-gaby-creaciones.png"
              alt="Logo de Gaby Creaciones"
              width="640"
              height="640"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </div>

          {/* Filete decorativo (una sola curva) */}
          <svg
            className="inicio-curva"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 96 C 260 20, 640 140, 1200 36" />
          </svg>
        </section>

        {/* ======================================
            CÓMO PEDIR
        ====================================== */}

        <ComoTrabajamos />

        {/* ======================================
            CATÁLOGO
        ====================================== */}

        <section
          id="productos"
          className="productos seccion"
        >
          <div className="contenedor">
            {!buscando &&
              seccion !== "catalogo" &&
              datosSeccion && (
                <BotonVolver
                  onClick={volverSeccion}
                  texto={
                    seccion === "arenadas"
                      ? "Volver a tipos de tazas"
                      : "Volver al catálogo"
                  }
                />
              )}

            {buscando ? (
              <div className="encabezado-seccion resultados-encabezado">
                <h2>
                  {resultados.length
                    ? "Productos encontrados"
                    : "No encontramos resultados"}
                </h2>

                <p aria-live="polite">
                  {resultados.length
                    ? `${resultados.length} ${
                        resultados.length === 1
                          ? "producto encontrado"
                          : "productos encontrados"
                      }`
                    : `No encontramos productos para «${busqueda}».`}
                </p>

                {resultados.length > 0 && (
                  <NotaReferencia />
                )}
              </div>
            ) : seccion === "catalogo" ? (
              <div className="encabezado-seccion">
                <h2>Nuestro catálogo</h2>

                <p>
                  Encontrá el detalle perfecto
                  para cada ocasión.
                </p>

                <NotaReferencia />
              </div>
            ) : datosSeccion ? (
              <div className="encabezado-seccion">
                <h2
                  translate={
                    seccion === "carpetas"
                      ? "no"
                      : undefined
                  }
                  className={
                    seccion === "carpetas"
                      ? "notranslate"
                      : undefined
                  }
                >
                  {datosSeccion.titulo}
                </h2>

                <p>
                  {datosSeccion.descripcion}
                </p>

                <NotaReferencia />
              </div>
            ) : null}

            <BuscadorProductos
              busqueda={busqueda}
              setBusqueda={setBusqueda}
            />

            {buscando ? (
              resultados.length > 0 ? (
                <div className="catalogo">
                  {resultados.map((item, i) => (
                    <TarjetaProducto
                      eager={i < 4}
                      key={`${item.categoria}-${item.id}`}
                      item={item}
                      abrirImagen={abrirImagen}
                      cambiarSeccion={cambiarSeccion}
                    />
                  ))}
                </div>
              ) : (
                <div className="sin-resultados">
                  <svg
                    viewBox="0 0 24 24"
                    width="32"
                    height="32"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-4-4" />
                  </svg>

                  <p>
                    Probá con «termos»,
                    «hoppies», «vasos de acero»
                    o «quenchers».
                  </p>

                  <button
                    type="button"
                    className="boton-volver"
                    onClick={() =>
                      setBusqueda("")
                    }
                  >
                    Ver catálogo nuevamente
                  </button>
                </div>
              )
            ) : seccion === "catalogo" ? (
              <div className="catalogo">
                {categorias.map((item, i) => (
                  <TarjetaCategoria
                    eager={i < 4}
                    key={item.id}
                    item={item}
                    abrirImagen={abrirImagen}
                    cambiarSeccion={cambiarSeccion}
                  />
                ))}
              </div>
            ) : datosSeccion ? (
              <div className="catalogo">
                {datosSeccion.productos.map(
                  (item, i) => (
                    <TarjetaProducto
                      eager={i < 4}
                      key={item.id}
                      item={item}
                      abrirImagen={abrirImagen}
                      cambiarSeccion={cambiarSeccion}
                    />
                  )
                )}
              </div>
            ) : null}

            {!buscando &&
              seccion !== "catalogo" &&
              datosSeccion?.productos.length > 4 && (
                <div className="volver-final">
                  <BotonVolver
                    onClick={volverSeccion}
                    texto={
                      seccion === "arenadas"
                        ? "Volver a tipos de tazas"
                        : "Volver al catálogo"
                    }
                  />
                </div>
              )}
          </div>
        </section>

        {/* ======================================
            NUESTROS TRABAJOS
        ====================================== */}

        <NuestrosTrabajos
          abrirImagen={abrirImagen}
          trabajos={todosLosTrabajos}
        />


        {/* ======================================
            NOSOTROS
        ====================================== */}

        <section
          id="nosotros"
          className="nosotros seccion"
        >
          <div className="contenedor nosotros-grid">
            <div className="nosotros-texto">
              <h2>Sobre Gaby Creaciones</h2>

              <p>
                Nos dedicamos a crear artículos
                personalizados para acompañar momentos
                importantes. Cada trabajo nace de una
                idea y se transforma en un detalle
                especial.
              </p>

              <ul className="esencia">
                {[
                  {
                    titulo: "Diseños con dedicación",
                    descripcion:
                      "Cada creación es preparada con cuidado, prestando atención a los pequeños detalles.",
                  },
                  {
                    titulo: "Personalización",
                    descripcion:
                      "Transformamos tus ideas en productos únicos, pensados especialmente para vos.",
                  },
                  {
                    titulo: "Momentos especiales",
                    descripcion:
                      "Creamos detalles para celebrar, agradecer y sorprender a las personas que más querés.",
                  },
                ].map((item) => (
                  <li key={item.titulo}>
                    <h3>{item.titulo}</h3>
                    <p>{item.descripcion}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="nosotros-logo">
              <img
                src="/logo-gaby-creaciones.png"
                alt="Logo de Gaby Creaciones"
                width="640"
                height="640"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </section>

        {/* ======================================
            CONTACTO
        ====================================== */}

        <section
          id="contacto"
          className="contacto seccion"
        >
          <div className="contenedor contacto-interior">
            <div className="titulo-filetes">
              <span className="filete" aria-hidden="true" />
              <h2>Hablemos de tu próximo regalo</h2>
              <span className="filete" aria-hidden="true" />
            </div>

            <p>
              ¿Tenés una idea en mente?
              Contanos qué te gustaría personalizar
              y te ayudamos a crear algo especial.
            </p>

            <BotonWhatsApp />

            <div className="ubicacion">
              <p className="ubicacion-rotulo">
                Dónde estamos
              </p>

              <h3>{UBICACION.lugar}</h3>

              <ul className="ubicacion-datos">
                {UBICACION.direccion && (
                  <li>
                    <span className="ubicacion-icono">
                      <IconoLucide size={20}>
                        {iconos.pin}
                      </IconoLucide>
                    </span>

                    <div>
                      <p className="dato-rotulo">
                        Dirección
                      </p>
                      <p className="dato-valor">
                        {UBICACION.direccion}
                      </p>
                    </div>
                  </li>
                )}

                <li>
                  <span className="ubicacion-icono">
                    <IconoLucide size={20}>
                      {iconos.mensaje}
                    </IconoLucide>
                  </span>

                  <div>
                    <p className="dato-rotulo">
                      WhatsApp
                    </p>
                    <a
                      className="dato-valor dato-enlace"
                      href={enlaceWhatsApp()}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {telefonoLocal}
                    </a>
                  </div>
                </li>

                {UBICACION.horarios.length > 0 && (
                  <li>
                    <span className="ubicacion-icono">
                      <IconoLucide size={20}>
                        {iconos.reloj}
                      </IconoLucide>
                    </span>

                    <div>
                      <p className="dato-rotulo">
                        Horarios
                      </p>
                      <dl className="horarios">
                        {UBICACION.horarios.map((fila) => (
                          <div key={fila.dias}>
                            <dt>{fila.dias}</dt>
                            <dd>{fila.horas}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </li>
                )}
              </ul>

              <a
                className="boton-secundario"
                href={`https://www.google.com/maps/dir/?api=1&destination=${UBICACION.lat},${UBICACION.lng}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Cómo llegar
                <IconoLucide size={18}>
                  {iconos.flecha}
                </IconoLucide>
              </a>

              <iframe
                className="ubicacion-mapa"
                title="Ubicación de Gaby Creaciones en Google Maps"
                src={`https://www.google.com/maps?q=Gaby+Creaciones&ll=${UBICACION.lat},${UBICACION.lng}&z=16&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>

        {/* ======================================
            GABY TRANSPORTE (otra marca, al final)
        ====================================== */}

        <GabyTransporte
          iconoWhatsApp={<IconoWhatsApp tamano={20} />}
          alCambiarBotones={setBotonesTransporteVisibles}
        />
      </main>

      {/* ======================================
          PIE DE PÁGINA
      ====================================== */}

      <footer className="pie">
        <div className="pie-interior contenedor">
          <div className="pie-marca">
            <span className="nombre-marca">
              Gaby Creaciones
            </span>

            <p>Regalos y detalles personalizados</p>

            <ul className="pie-contacto">
              <li>
                <a
                  href={enlaceWhatsApp()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <IconoWhatsApp tamano={18} />
                  WhatsApp {telefonoLocal}
                </a>
              </li>

              <li>
                <a
                  href={UBICACION.linkMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <IconoLucide size={18}>{iconos.pin}</IconoLucide>
                  {UBICACION.direccion}
                </a>
              </li>

              <li>
                <a href="#transporte">
                  <IconoLucide size={18}>{iconos.bus}</IconoLucide>
                  Gaby Transporte
                </a>
              </li>
            </ul>
          </div>

          <p className="pie-copy">
            © {new Date().getFullYear()} Gaby Creaciones.
            Todos los derechos reservados.
          </p>
        </div>
      </footer>

      <WhatsAppFlotante
        oculto={menuAbierto}
        ocultoSuave={botonesTransporteVisibles}
      />

      {/* ======================================
          VISOR DE FOTOGRAFÍAS
          WHATSAPP TAMBIÉN EN TRABAJOS
      ====================================== */}

      {imagenAmpliada && (
        <div
          className="modal-fondo"
          onMouseDown={(e) => {
            if (
              e.target === e.currentTarget
            ) {
              cerrarImagen();
            }
          }}
        >
          <div
            className="visor-contenido"
            role="dialog"
            aria-modal="true"
            aria-label={
              imagenAmpliada.nombre
            }
          >
            <button
              ref={botonCerrarRef}
              type="button"
              className="modal-cerrar"
              onClick={cerrarImagen}
              aria-label="Cerrar fotografía"
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            <div
              className="visor-imagen"
              onTouchStart={(e) => {
                const t = e.touches[0];
                toqueInicio.current = {
                  x: t.clientX,
                  y: t.clientY,
                };
              }}
              onTouchEnd={(e) => {
                const ini = toqueInicio.current;
                const t = e.changedTouches[0];

                toqueInicio.current = null;

                if (!ini) return;

                const dx = t.clientX - ini.x;
                const dy = t.clientY - ini.y;

                if (
                  Math.abs(dx) > 50 &&
                  Math.abs(dx) > Math.abs(dy) * 1.5
                ) {
                  moverVisor(dx < 0 ? 1 : -1);
                }
              }}
            >
              <img
                key={imagenAmpliada.imagen}
                src={imagenAmpliada.imagenGrande || imagenAmpliada.imagen}
                alt={imagenAmpliada.nombre}
                decoding="async"
              />

              {visor.lista.length > 1 && (
                <>
                  <button
                    type="button"
                    className="visor-flecha visor-flecha--prev"
                    aria-label="Foto anterior"
                    onClick={() => moverVisor(-1)}
                  >
                    <IconoLucide size={24}>
                      <path d="m15 18-6-6 6-6" />
                    </IconoLucide>
                  </button>

                  <button
                    type="button"
                    className="visor-flecha visor-flecha--next"
                    aria-label="Foto siguiente"
                    onClick={() => moverVisor(1)}
                  >
                    <IconoLucide size={24}>
                      <path d="m9 18 6-6-6-6" />
                    </IconoLucide>
                  </button>

                  <p
                    className="visor-contador"
                    aria-live="polite"
                  >
                    {visor.indice + 1} / {visor.lista.length}
                  </p>
                </>
              )}
            </div>

            <div className="visor-detalles">
              <h3
                className={`titulo-producto ${
                  esCarpeta(imagenAmpliada)
                    ? "notranslate"
                    : ""
                }`}
                translate={
                  esCarpeta(imagenAmpliada)
                    ? "no"
                    : undefined
                }
              >
                {imagenAmpliada.nombre}
              </h3>

              <p>
                {imagenAmpliada.descripcion}
              </p>

              {imagenAmpliada.esTrabajo ? (
                <BotonWhatsApp
                  nombreProducto={
                    imagenAmpliada.nombre
                  }
                />
              ) : imagenAmpliada.productoUnico ? (
                <BotonWhatsApp
                  nombreProducto={
                    imagenAmpliada.nombre
                  }
                />
              ) : imagenAmpliada.esCategoria ? (
                <button
                  type="button"
                  className="boton"
                  onClick={() => {
                    const destino =
                      imagenAmpliada.categoria;

                    cerrarImagen();
                    cambiarSeccion(destino);
                  }}
                >
                  {imagenAmpliada.boton ||
                    "Ver modelos"}
                </button>
              ) : (
                <>
                  {imagenAmpliada.subcategoria && (
                    <button
                      type="button"
                      className="boton-ver-tazas"
                      onClick={() => {
                        const destino =
                          imagenAmpliada.subcategoria;

                        cerrarImagen();
                        cambiarSeccion(destino);
                      }}
                    >
                      Ver colores disponibles
                    </button>
                  )}

                  <BotonWhatsApp
                    nombreProducto={
                      imagenAmpliada.nombre
                    }
                  />
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// CARGA DEL CATÁLOGO (Sanity o respaldo local)
// ==========================================

// Mientras llegan los datos: aviso simple. Lo mismo está escrito en
// index.html para que tampoco haya pantalla en blanco antes de que cargue el JS.
function CargandoCatalogo() {
  return (
    <main
      className="cargando-catalogo"
      role="status"
      aria-live="polite"
    >
      <span className="cargando-filete" aria-hidden="true" />
      <p className="cargando-texto">Cargando…</p>
    </main>
  );
}

export default function App() {
  const { estado, datos } = useCatalogo();

  if (estado === "cargando") return <CargandoCatalogo />;
  return <Catalogo datos={datos} />;
}
