// Datos de la sección "Gaby Transporte". Son fijos (no vienen de Sanity).
// Para cambiar un texto o un teléfono, se cambia acá y en ningún otro lado.
// No agregar acá nada que la dueña no haya confirmado.

// Ortografía confirmada por la dueña. Es el ÚNICO lugar donde aparece;
// si cambia, se cambia solo esta línea.
export const DESTINO_ESCOLAR = "Yvyrapar";

export const TRANSPORTE = {
  nombre: "Gaby Transporte",
  intro:
    "Transporte escolar, universitario, de turismo y para eventos, desde el km 30 de Minga Guazú.",

  // "icono" es una clave que entiende GabyTransporte.jsx.
  servicios: [
    {
      id: "escolar",
      icono: "escolar",
      titulo: "Escolar",
      texto: `Del km 28 a ${DESTINO_ESCOLAR}.`,
    },
    {
      id: "universitario",
      icono: "universitario",
      titulo: "Universitario",
      texto: "Viajes a Uninorte y a la Universidad La Paz.",
    },
    {
      id: "turismo",
      icono: "turismo",
      titulo: "Turismo y excursiones",
      texto: "Excursiones y viajes de turismo.",
    },
    {
      id: "eventos",
      icono: "eventos",
      titulo: "Eventos",
      texto: "Casamientos, cumpleaños y graduaciones.",
    },
  ],

  zona: "Km 30, Minga Guazú, Alto Paraná.",
  seguros: "Contamos con todos los seguros necesarios.",

  // numero: con código de país, sin + ni espacios (para wa.me).
  contactos: [
    { numero: "595993293738", numeroVisible: "0993 293 738" },
    { numero: "595992660820", numeroVisible: "0992 660 820" },
  ],

  mensajeWhatsApp: "Hola, quiero consultar por Gaby Transporte.",
};
