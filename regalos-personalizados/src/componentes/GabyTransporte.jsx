// Sección "Gaby Transporte": otra marca de la familia, al final de la página.
// Datos en src/datos/transporte.js. Estilos en GabyTransporte.css (prefijo transporte-).
import { useEffect, useRef } from "react";
import "./GabyTransporte.css";
import { TRANSPORTE } from "../datos/transporte.js";

// Link de WhatsApp de Transporte. Es independiente del de Gaby Creaciones
// (enlaceWhatsApp en App.jsx), que no se toca.
function enlaceTransporte(numero) {
  return `https://wa.me/${numero}?text=${encodeURIComponent(
    TRANSPORTE.mensajeWhatsApp
  )}`;
}

/* Iconos: Lucide (https://lucide.dev), licencia ISC.
   Copyright (c) Lucide Contributors; partes basadas en Feather,
   Copyright (c) 2013-2022 Cole Bemis (MIT). Markup copiado, sin paquete. */
const ICONOS = {
  escolar: (
    <>
      <path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
      <path d="M8 10h8" />
      <path d="M8 18h8" />
      <path d="M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6" />
      <path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
    </>
  ),
  universitario: (
    <>
      <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
      <path d="M22 10v6" />
      <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
    </>
  ),
  turismo: (
    <>
      <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" />
      <path d="M15 5.764v15" />
      <path d="M9 3.236v15" />
    </>
  ),
  eventos: (
    <>
      <path d="M12.127 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5.125" />
      <path d="M14.62 17.8A2.25 2.25 0 1 1 18 14.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z" />
      <path d="M16 2v3" />
      <path d="M3 9h18" />
      <path d="M8 2v3" />
    </>
  ),
  zona: (
    <>
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  seguros: (
    <>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
};

function Icono({ clave, size }) {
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
      {ICONOS[clave]}
    </svg>
  );
}

// Props (desde App.jsx):
//   iconoWhatsApp: nodo ya armado
//   alCambiarBotones(visible): avisa si los botones de WhatsApp están en pantalla
//   (App esconde el flotante de Gaby Creaciones mientras tanto)
export default function GabyTransporte({ iconoWhatsApp, alCambiarBotones }) {
  const botonesRef = useRef(null);

  useEffect(() => {
    const el = botonesRef.current;
    if (!el || !alCambiarBotones || !("IntersectionObserver" in window)) {
      return undefined;
    }
    const observador = new IntersectionObserver(
      ([entrada]) => alCambiarBotones(entrada.isIntersecting),
      { threshold: 0.1 }
    );
    observador.observe(el);
    return () => {
      observador.disconnect();
      alCambiarBotones(false);
    };
  }, [alCambiarBotones]);

  return (
    <section
      id="transporte"
      className="transporte seccion"
      aria-labelledby="transporte-titulo"
    >
      <div className="contenedor transporte-interior">
        <img
          className="transporte-logo"
          src="/transporte/logo-gaby-transporte-640.webp"
          srcSet="/transporte/logo-gaby-transporte-320.webp 320w, /transporte/logo-gaby-transporte-640.webp 640w"
          sizes="(min-width: 1024px) 280px, 200px"
          width="640"
          height="640"
          alt="Logo de Gaby Transporte"
          loading="lazy"
          decoding="async"
        />

        <div className="transporte-titulo">
          <h2 id="transporte-titulo">{TRANSPORTE.nombre}</h2>
          <span className="transporte-filete" aria-hidden="true" />
          <p>{TRANSPORTE.intro}</p>
        </div>

        <ul className="transporte-servicios">
          {TRANSPORTE.servicios.map((s) => (
            <li className="transporte-servicio" key={s.id}>
              <span className="transporte-icono">
                <Icono clave={s.icono} size={22} />
              </span>
              <div>
                <h3>{s.titulo}</h3>
                <p>{s.texto}</p>
              </div>
            </li>
          ))}
        </ul>

        <ul className="transporte-datos">
          <li>
            <Icono clave="zona" size={20} />
            <span>{TRANSPORTE.zona}</span>
          </li>
          <li>
            <Icono clave="seguros" size={20} />
            <span>{TRANSPORTE.seguros}</span>
          </li>
        </ul>

        <div className="transporte-botones" ref={botonesRef}>
          {TRANSPORTE.contactos.map((c) => (
            <a
              key={c.numero}
              className="transporte-boton"
              href={enlaceTransporte(c.numero)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Escribir por WhatsApp al ${c.numeroVisible}`}
            >
              {iconoWhatsApp}
              <span className="transporte-boton-texto">
                <span className="transporte-boton-nombre">
                  Escribir por WhatsApp
                </span>
                <span className="transporte-boton-numero">
                  {c.numeroVisible}
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
