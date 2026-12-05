// Catálogo local: datos tal cual estaban en App.jsx. Sirve de respaldo si Sanity no responde
// y como fuente cuando FUENTE_DATOS = "local". JS puro (sin JSX).

const producto = (id, nombre, descripcion, imagen, extras = {}) => ({
  id,
  nombre,
  descripcion,
  imagen: `/productos/${imagen}`,
  ...extras,
});

// ==========================================
// CATEGORÍAS PRINCIPALES
// ==========================================

export const categorias = [
  producto(
    "tazas",
    "Tazas personalizadas",
    "Diseños únicos para regalar o disfrutar cada día.",
    "taza.jpg",
    { boton: "Ver tazas" }
  ),
  producto(
    "remeras",
    "Remeras personalizadas",
    "Remeras sublimadas con diseños para cada ocasión.",
    "remera.jpg",
    { boton: "Ver remeras" }
  ),
  producto(
    "llaveros",
    "Llaveros personalizados",
    "Pequeños detalles que guardan grandes recuerdos.",
    "llavero.jpg",
    { boton: "Ver llaveros" }
  ),
  producto(
    "regalos",
    "Regalos especiales",
    "Cuadros, cajas decoradas y ramos personalizados.",
    "regalo.jpg",
    { boton: "Ver regalos" }
  ),
  producto(
    "carpetas",
    "Carpetas decoradas",
    "Carpetas escolares y trabajos personalizados.",
    "carpeta.jpg",
    { boton: "Ver carpetas" }
  ),
  producto(
    "toallitas",
    "Toallitas personalizadas",
    "Toallitas personalizadas con nombres, fotografías y diseños especiales.",
    "toallitas.jpg",
    { boton: "Ver toallitas" }
  ),
  producto(
    "alcancias",
    "Alcancías personalizadas",
    "Alcancías con detalles de colores, ideales para personalizar y regalar.",
    "alcancias.jpg",
    { boton: "Ver colores" }
  ),
  producto(
    "quenchers",
    "Quenchers personalizados",
    "Quenchers térmicos en distintos colores y acabados, ideales para personalizar.",
    "quencher.jpg",
    { boton: "Ver modelos" }
  ),
  producto(
    "vasos-acero",
    "Vasos de acero inoxidable personalizados",
    "Vasos térmicos de acero inoxidable con acabados degradados en diferentes colores.",
    "vaso-de-acero.jpg",
    { boton: "Ver colores" }
  ),
  producto(
    "vaso-cervecero",
    "Vaso cervecero personalizado",
    "Vaso cervecero térmico de acero inoxidable, personalizable con nombres, frases y diseños especiales. Incluye un práctico abridor de botellas.",
    "vaso-cervecero-sublimable.jpg",
    {
      boton: "Consultar por WhatsApp",
      productoUnico: true,
    }
  ),
  producto(
    "hoppies",
    "Hoppies personalizados",
    "Hoppies de 600 ml con pajita, disponibles en cinco colores. Personalizalos con nombres, frases y diseños especiales.",
    "hoppie1.jpg",
    { boton: "Ver colores" }
  ),
  producto(
    "termos",
    "Termos personalizados",
    "Termos de acero inoxidable de 1 litro, ideales para bebidas frías o calientes. Personalizables con nombres, frases y diseños especiales.",
    "termo.jpg",
    { boton: "Ver colores" }
  ),
];

// ==========================================
// SECCIONES DEL CATÁLOGO
// ==========================================

export const secciones = {
  tazas: {
    titulo: "Nuestros tipos de tazas",
    descripcion: "Descubrí nuestras opciones de tazas personalizadas.",
    productos: [
      producto(
        "t1",
        "Tazas sublimadas",
        "Con fotografías, nombres y diseños personalizados.",
        "tazas-sublimadas.jpg"
      ),
      producto(
        "t2",
        "Tazas mágicas",
        "Revelan su diseño con bebidas calientes.",
        "taza-magica.jpg"
      ),
      producto(
        "t3",
        "Tazas con manija de corazón",
        "Un detalle especial para regalar.",
        "taza-manija-de-corazon.jpg"
      ),
      producto(
        "t4",
        "Tazas con glitter",
        "Diseños con un acabado brillante.",
        "taza-con-glitter.jpg"
      ),
      producto(
        "t5",
        "Tazas con bordes dorados",
        "Tazas elegantes con detalles dorados.",
        "taza-con-borde-dorado.jpg"
      ),
      producto(
        "t6",
        "Tazas arenadas",
        "Tazas con acabado arenado en diferentes colores.",
        "tazas-arenadas.jpg",
        { subcategoria: "arenadas" }
      ),
    ],
  },

  arenadas: {
    titulo: "Colores de tazas arenadas",
    descripcion: "Elegí tu color favorito entre siete opciones.",
    productos: [
      producto(
        "a1",
        "Taza arenada - Sin color",
        "Acabado esmerilado translúcido.",
        "taza-arenada1.jpg"
      ),
      producto(
        "a2",
        "Taza arenada - Verde lima",
        "Acabado arenado en verde lima.",
        "taza-arenada2.jpg"
      ),
      producto(
        "a3",
        "Taza arenada - Naranja",
        "Acabado arenado en naranja.",
        "taza-arenada3.jpg"
      ),
      producto(
        "a4",
        "Taza arenada - Rosa",
        "Acabado arenado en rosa.",
        "taza-arenada4.jpg"
      ),
      producto(
        "a5",
        "Taza arenada - Verde",
        "Acabado arenado en verde.",
        "taza-arenada5.jpg"
      ),
      producto(
        "a6",
        "Taza arenada - Coral",
        "Acabado arenado en coral.",
        "taza-arenada6.jpg"
      ),
      producto(
        "a7",
        "Taza arenada - Lila",
        "Acabado arenado en lila.",
        "taza-arenada7.jpg"
      ),
    ],
  },

  remeras: {
    titulo: "Remeras personalizadas",
    descripcion: "Conocé nuestros modelos de remeras personalizadas.",
    productos: [
      producto(
        "r1",
        "Remeras sublimadas blancas",
        "Remeras blancas con diseños personalizados.",
        "remera-blanca-sublimada.jpg"
      ),
      producto(
        "r2",
        "Remeras sublimadas de colores",
        "Remeras de colores con diseños especiales.",
        "remera-de-colores.jpg"
      ),
    ],
  },

  llaveros: {
    titulo: "Llaveros personalizados",
    descripcion: "Pequeños detalles para grandes momentos.",
    productos: [
      producto(
        "l1",
        "Llavero personalizado - Modelo 1",
        "Diseños especiales para cada ocasión.",
        "llavero.jpg"
      ),
      producto(
        "l2",
        "Llavero personalizado - Modelo 2",
        "Recuerdos personalizados.",
        "llavero2.jpg"
      ),
      producto(
        "l3",
        "Llavero personalizado - Modelo 3",
        "Detalles únicos para regalar.",
        "llavero3.jpg"
      ),
      producto(
        "l4",
        "Llavero personalizado - Modelo 4",
        "Diseños originales para momentos especiales.",
        "llavero4.jpg"
      ),
      producto(
        "l5",
        "Llavero personalizado - Modelo 5",
        "Llaveros para cumpleaños y celebraciones.",
        "llavero5.jpg"
      ),
      producto(
        "l6",
        "Llavero personalizado - Modelo 6",
        "Llaveros con nombre y diseño personalizado.",
        "llavero6.jpg"
      ),
    ],
  },

  regalos: {
    titulo: "Regalos especiales",
    descripcion: "Detalles creados para sorprender.",
    productos: [
      producto(
        "g1",
        "Cuadro 3D personalizado",
        "Cuadros decorativos tridimensionales.",
        "cuadro-3d.jpg"
      ),
      producto(
        "g2",
        "Cuadro personalizado con auto",
        "Cuadros con diseños de autos.",
        "cuadro-con-auto.jpg"
      ),
      producto(
        "g3",
        "Cuadro de fotos personalizado",
        "Conservá tus mejores recuerdos.",
        "cuadro-de-fotos.jpg"
      ),
      producto(
        "g4",
        "Caja decorada personalizada",
        "Cajas preparadas para regalos especiales.",
        "caja-decorada.jpg"
      ),
      producto(
        "g4b",
        "Cajitas personalizadas",
        "Cajitas con diseños y nombres personalizados.",
        "cajitas-personalizadas.jpg"
      ),
      producto(
        "g5",
        "Ramo personalizado - Modelo 1",
        "Ramos decorativos para sorprender.",
        "ramo-1.jpg"
      ),
      producto(
        "g6",
        "Ramo personalizado - Modelo 2",
        "Ramos artesanales con detalles especiales.",
        "ramo-2.jpg"
      ),
      producto(
        "g7",
        "Ramo personalizado - Modelo 3",
        "Un regalo para momentos inolvidables.",
        "ramo-3.jpg"
      ),
    ],
  },

  carpetas: {
    titulo: "Carpetas decoradas",
    descripcion: "Conocé nuestros modelos escolares y personalizados.",
    productos: [
      producto(
        "c0",
        "Carpetas decoradas - Varios diseños",
        "Distintas temáticas y colores para tus trabajos.",
        "carpeta.jpg"
      ),
      producto(
        "c1",
        "Carpeta decorada - Paraguay",
        "Modelo inspirado en los símbolos del Paraguay.",
        "carpeta1.jpg"
      ),
      producto(
        "c2",
        "Carpeta decorada - La democracia",
        "Diseño escolar con temática de la democracia.",
        "carpeta2.jpg"
      ),
      producto(
        "c3",
        "Carpeta decorada - Autores paraguayos",
        "Diseño dedicado a la literatura paraguaya.",
        "carpeta3.jpg"
      ),
      producto(
        "c4",
        "Carpeta decorada - Análisis del cuento",
        "Diseño inspirado en La mano en la tierra.",
        "carpeta4.jpg"
      ),
    ],
  },

  toallitas: {
    titulo: "Toallitas personalizadas",
    descripcion: "Conocé nuestros diseños para recuerdos y celebraciones.",
    productos: [
      producto(
        "tp1",
        "Toallitas con nombre y fotografía",
        "Personalizadas con fotografías, nombres y colores.",
        "toallita1.jpg"
      ),
      producto(
        "tp2",
        "Toallitas de Pascua",
        "Diseños personalizados para celebrar la Pascua.",
        "toallita2.jpg"
      ),
      producto(
        "tp3",
        "Toallitas para profesoras",
        "Diseños especiales para docentes.",
        "toallita3.jpg"
      ),
      producto(
        "tp4",
        "Toallitas infantiles",
        "Diseños personalizados con nombres y personajes.",
        "toallita4.jpg"
      ),
      producto(
        "tp5",
        "Toallitas para eventos",
        "Recuerdos para celebraciones y fechas especiales.",
        "toallita5.jpg"
      ),
    ],
  },

  alcancias: {
    titulo: "Colores de alcancías personalizadas",
    descripcion: "Conocé nuestros cinco colores de alcancías.",
    productos: [
      producto(
        "alc1",
        "Alcancía personalizada - Amarillo",
        "Alcancía con tapa y bordes amarillos.",
        "alcancia5.jpg"
      ),
      producto(
        "alc2",
        "Alcancía personalizada - Verde",
        "Alcancía con tapa y bordes verdes.",
        "alcancia4.jpg"
      ),
      producto(
        "alc3",
        "Alcancía personalizada - Morado",
        "Alcancía con tapa y bordes morados.",
        "alcancia3.jpg"
      ),
      producto(
        "alc4",
        "Alcancía personalizada - Rosa",
        "Alcancía con tapa y bordes rosas.",
        "alcancia2.jpg"
      ),
      producto(
        "alc5",
        "Alcancía personalizada - Azul",
        "Alcancía con tapa y bordes azules.",
        "alcancia1.jpg"
      ),
    ],
  },

  quenchers: {
    titulo: "Quenchers personalizados",
    descripcion: "Descubrí nuestros seis modelos de quenchers térmicos.",
    productos: [
      producto(
        "q1",
        "Quencher rojo",
        "Quencher blanco con detalles rojos, asa y sorbete.",
        "quencher1.jpg"
      ),
      producto(
        "q2",
        "Quencher negro",
        "Quencher blanco con detalles negros, asa y sorbete.",
        "quencher2.jpg"
      ),
      producto(
        "q3",
        "Quencher rosa claro",
        "Quencher blanco con detalles en rosa claro.",
        "quencher3.jpg"
      ),
      producto(
        "q4",
        "Quencher celeste",
        "Quencher con acabado degradado blanco y celeste.",
        "quencher4.jpg"
      ),
      producto(
        "q5",
        "Quencher rosa",
        "Quencher con acabado degradado blanco y rosa.",
        "quencher5.jpg"
      ),
      producto(
        "q6",
        "Quencher morado",
        "Quencher con acabado degradado blanco y morado.",
        "quencher6.jpg"
      ),
    ],
  },

  "vasos-acero": {
    titulo: "Vasos de acero inoxidable personalizados",
    descripcion:
      "Conocé nuestros vasos térmicos con acabado degradado en cuatro colores.",
    productos: [
      producto(
        "va1",
        "Vaso de acero - Celeste",
        "Vaso térmico con degradado celeste y tapa transparente.",
        "vaso-de-acero1.jpg"
      ),
      producto(
        "va2",
        "Vaso de acero - Morado",
        "Vaso térmico con degradado morado y tapa transparente.",
        "vaso-de-acero2.jpg"
      ),
      producto(
        "va3",
        "Vaso de acero - Rosa",
        "Vaso térmico con degradado rosa y tapa transparente.",
        "vaso-de-acero3.jpg"
      ),
      producto(
        "va4",
        "Vaso de acero - Turquesa",
        "Vaso térmico con degradado turquesa y tapa transparente.",
        "vaso-de-acero4.jpg"
      ),
    ],
  },

  hoppies: {
    titulo: "Colores de hoppies personalizados",
    descripcion:
      "Elegí entre nuestros cinco colores de hoppies con pajita de 600 ml.",
    productos: [
      producto(
        "h1",
        "Hoppie negro",
        "Hoppie blanco de 600 ml con tapa negra, asa y pajita.",
        "hoppie1.jpg"
      ),
      producto(
        "h2",
        "Hoppie rosa",
        "Hoppie blanco de 600 ml con tapa rosa, asa y pajita.",
        "hoppie2.jpg"
      ),
      producto(
        "h3",
        "Hoppie rojo",
        "Hoppie blanco de 600 ml con tapa roja, asa y pajita.",
        "hoppie3.jpg"
      ),
      producto(
        "h4",
        "Hoppie azul",
        "Hoppie blanco de 600 ml con tapa azul, asa y pajita.",
        "hoppie4.jpg"
      ),
      producto(
        "h5",
        "Hoppie amarillo",
        "Hoppie blanco de 600 ml con tapa amarilla, asa y pajita.",
        "hoppie5.jpg"
      ),
    ],
  },

  termos: {
    titulo: "Colores de termos personalizados",
    descripcion:
      "Conocé nuestros termos de acero inoxidable de 1 litro, disponibles en cuatro colores.",
    productos: [
      producto(
        "termo-negro",
        "Termo negro",
        "Termo blanco de 1 litro con detalles negros.",
        "termo.jpg"
      ),
      producto(
        "termo-rojo",
        "Termo rojo",
        "Termo blanco de 1 litro con detalles rojos.",
        "termo1.jpg"
      ),
      producto(
        "termo-azul",
        "Termo azul",
        "Termo blanco de 1 litro con detalles azules.",
        "termo2.jpg"
      ),
      producto(
        "termo-rosa",
        "Termo rosa",
        "Termo blanco de 1 litro con detalles rosas.",
        "termo3.jpg"
      ),
    ],
  },
};

// ==========================================
// NUESTROS TRABAJOS REALIZADOS
// REMERAS, TAZAS Y REGALOS ESPECIALES
// ==========================================

export const trabajosRealizados = {
  remeras: [
    producto(
      "trabajo-r1",
      "Remeras para ferias pedagógicas",
      "Algunos diseños realizados para proyectos y actividades escolares.",
      "collage-remeras.jpg",
      { esTrabajo: true }
    ),
  ],

  tazas: [
    producto(
      "trabajo-t0",
      "Nuestros trabajos en tazas",
      "Ejemplos de tazas personalizadas.",
      "trabajo-taza-portada.jpg",
      { esTrabajo: true }
    ),
    producto(
      "trabajo-t1",
      "Tazas empresariales",
      "Trabajos para empresas y celebraciones laborales.",
      "trabajo-taza.jpg",
      { esTrabajo: true }
    ),
    producto(
      "trabajo-t1b",
      "Taza con degradé rosa",
      "Taza personalizada con diseño y nombre.",
      "trabajo-taza1.jpg",
      { esTrabajo: true }
    ),
    producto(
      "trabajo-t2",
      "Tazas para proyectos escolares",
      "Recuerdos con diseños educativos.",
      "trabajo-taza2.jpg",
      { esTrabajo: true }
    ),
    producto(
      "trabajo-t3",
      "Tazas para eventos",
      "Diseños para exposiciones y acontecimientos.",
      "trabajo-taza3.jpg",
      { esTrabajo: true }
    ),
    producto(
      "trabajo-t4",
      "Tazas personalizadas para docentes",
      "Detalles con nombres y diseños institucionales.",
      "trabajo-taza4.jpg",
      { esTrabajo: true }
    ),
  ],

  regalos: [
    producto(
      "trabajo-g1",
      "Caja temática personalizada",
      "Caja decorada con temática de autos y detalles especiales.",
      "regalo1.jpg",
      { esTrabajo: true }
    ),
    producto(
      "trabajo-g2",
      "Caja de cumpleaños personalizada",
      "Caja sorpresa con dulces y detalles para cumpleaños.",
      "regalo2.jpg",
      { esTrabajo: true }
    ),
    producto(
      "trabajo-g3",
      "Cuadro personalizado con fotografía",
      "Cuadro decorativo con fotografía y detalles especiales.",
      "regalo3.jpg",
      { esTrabajo: true }
    ),
    producto(
      "trabajo-g4",
      "Cuadro temático personalizado",
      "Cuadro decorativo con temática de vehículos.",
      "regalo4.jpg",
      { esTrabajo: true }
    ),
    producto(
      "trabajo-g5",
      "Caja de regalo para padrinos",
      "Caja personalizada con detalles especiales para padrinos.",
      "regalo5.jpg",
      { esTrabajo: true }
    ),
    producto(
      "trabajo-g6",
      "Cuadro 3D personalizado",
      "Cuadro decorativo con fotografías e iluminación.",
      "regalo6.jpg",
      { esTrabajo: true }
    ),
    producto(
      "trabajo-g7",
      "Caja temática con autos",
      "Caja sorpresa personalizada con autos y detalles decorativos.",
      "regalo7.jpg",
      { esTrabajo: true }
    ),
    producto(
      "trabajo-g8",
      "Caja de recuerdos personalizada",
      "Caja especial con fotografías y mensajes personalizados.",
      "regalo8.jpg",
      { esTrabajo: true }
    ),
    producto(
      "trabajo-g9",
      "Caja de regalo elegante",
      "Caja decorada con cinta dorada para una ocasión especial.",
      "regalo9.jpg",
      { esTrabajo: true }
    ),
    producto(
      "trabajo-g10",
      "Caja de cumpleaños número 20",
      "Caja personalizada con detalles dorados y lazos rojos.",
      "regalo10.jpg",
      { esTrabajo: true }
    ),
  ],
};
