/* Two Design · Datos propios de este modelo de invitación (Jardín Zafiro).
   Cada modelo tiene su propio modelo.js: qué secciones se pueden apagar, los datos de ejemplo,
   los íconos del itinerario, las tipografías y las partes que no se editan como texto.
   El admin, el panel y contenido.js son iguales en todos los modelos. */
window.T2D_MODELO = {
  nombre: "Jardín Zafiro",

  /* Partes que no se editan como texto (las llena el código o son de Two Design) */
  EXCL: "script,style,svg,noscript,#mdl,#wall,#dots,#tl,.cd,#gName,#gPass,#gWord,#gateName,#stTxt,#feP,#feC,#feL,#cdWhen,.fl,#luz,#music,footer,[data-t2d-skip]",

  /* Nombre de cada sección para agruparlos en el admin (por id o clase de la sección) */
  SEC_NAMES: {
    gate: "Sobre", inicio: "Portada", padres: "Bendición de los padres", cuenta: "Fecha y cuenta regresiva",
    ceremonia: "Ceremonia", recepcion: "Recepción", itinerario: "Itinerario", dress: "Dress code",
    gifts: "Regalo", playlist: "Playlist", galeria: "Galería", deseos: "Buenos deseos", rsvp: "Confirmación"
  },

  /* Secciones que se pueden encender o apagar */
  SECTIONS: [
    { k: "padres", sel: "#padres", name: "Bendición de los padres" },
    { k: "cuenta", sel: "#cuenta", name: "Fecha y cuenta regresiva" },
    { k: "ceremonia", sel: "#ceremonia", name: "Ceremonia" },
    { k: "recepcion", sel: "#recepcion", name: "Recepción" },
    { k: "itinerario", sel: "#itinerario", name: "Itinerario" },
    { k: "vestimenta", sel: "section.dress", name: "Dress code" },
    { k: "regalos", sel: "section.gifts", name: "Regalo" },
    { k: "playlist", sel: "#playlist", name: "Playlist" },
    { k: "galeria", sel: "#galeria", name: "Galería de fotos" },
    { k: "deseos", sel: "#deseos", name: "Buenos deseos" },
    { k: "rsvp", sel: "#rsvp", name: "Confirmación de asistencia" }
  ],

  /* Íconos disponibles para el itinerario (fotografías img/it-*.webp) */
  ICONS: ["iglesia", "anillos", "brindis", "cena", "pastel", "marimba"],

  /* Tipografías que se pueden elegir en el admin (la primera de cada lista es la original del diseño) */
  FONTS_TITLE: [
    { id: "cormorant", name: "Cormorant Garamond (original)", css: '"Cormorant Garamond",Georgia,serif', gf: "Cormorant+Garamond:ital,wght@0,500;0,600;1,500" },
    { id: "pinyon", name: "Pinyon Script", css: '"Pinyon Script",cursive', gf: "Pinyon+Script" },
    { id: "greatvibes", name: "Great Vibes", css: '"Great Vibes",cursive', gf: "Great+Vibes" },
    { id: "parisienne", name: "Parisienne", css: "Parisienne,cursive", gf: "Parisienne" },
    { id: "alexbrush", name: "Alex Brush", css: '"Alex Brush",cursive', gf: "Alex+Brush" },
    { id: "allura", name: "Allura", css: "Allura,cursive", gf: "Allura" },
    { id: "playfair", name: "Playfair Display", css: '"Playfair Display",Georgia,serif', gf: "Playfair+Display:ital,wght@0,400;0,600;1,400;1,500" }
  ],
  FONTS_BODY: [
    { id: "ebgaramond", name: "EB Garamond (original)", css: '"EB Garamond",Georgia,serif', gf: "EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500" },
    { id: "cormorant", name: "Cormorant Garamond", css: '"Cormorant Garamond",Georgia,serif', gf: "Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500" },
    { id: "lora", name: "Lora", css: "Lora,Georgia,serif", gf: "Lora:ital,wght@0,400;0,500;0,600;1,400;1,500" },
    { id: "montserrat", name: "Montserrat", css: "Montserrat,Arial,sans-serif", gf: "Montserrat:ital,wght@0,300;0,400;0,500;1,400" },
    { id: "josefin", name: "Josefin Sans", css: '"Josefin Sans",Arial,sans-serif', gf: "Josefin+Sans:ital,wght@0,300;0,400;0,600;1,400" }
  ],

  /* Datos de ejemplo del modelo (se reemplazan desde el admin) */
  DEF_DATOS: {
    novios: "Elena & Gabriel",
    iniciales: { a: "E", b: "G" },
    fecha: "2027-04-24T16:00",
    fechaLimite: "2027-03-24",
    lugar: "Antigua Guatemala, Sacatepéquez",
    album: "https://drive.google.com/",
    banco: { banco: "Banco Industrial", tipo: "Monetaria", cuenta: "000-000000-0", nombre: "Elena Fuentes Marroquín" },
    itinerario: [
      { hora: "4:00", ampm: "p.m.", titulo: "Ceremonia", detalle: "San Francisco el Grande", icono: "iglesia" },
      { hora: "5:30", ampm: "p.m.", titulo: "Cóctel", detalle: "En el jardín", icono: "brindis" },
      { hora: "6:30", ampm: "p.m.", titulo: "Entrada de los novios", detalle: "Y primer baile", icono: "anillos" },
      { hora: "7:00", ampm: "p.m.", titulo: "Cena", detalle: "Bajo los arcos", icono: "cena" },
      { hora: "8:30", ampm: "p.m.", titulo: "Pastel", detalle: "Y brindis", icono: "pastel" },
      { hora: "9:00", ampm: "p.m.", titulo: "Fiesta", detalle: "Hasta la 1:00 a.m.", icono: "marimba" }
    ],
    frases: {
      nosVemos: "Nos vemos el 24 de abril.",
      graciasNo: "Recibimos tu respuesta. ¡Te llevaremos en el corazón!",
      hoyTitulo: "¡Hoy es el gran día!",
      hoyTexto: "Te esperamos a las 4:00 p.m. en San Francisco el Grande",
      despuesTitulo: "¡Gracias por celebrar con nosotros!",
      despuesTexto: "Comparte tus fotos en nuestro álbum"
    }
  },

  /* Nombre de cada frase en el admin */
  FRASE_NAMES: {
    nosVemos: "Al confirmar que sí (después de “Confirmaste X lugares.”)",
    graciasNo: "Al responder que no",
    hoyTitulo: "El día de la boda · título de la cuenta regresiva",
    hoyTexto: "El día de la boda · texto",
    despuesTitulo: "Después de la boda · título",
    despuesTexto: "Después de la boda · texto"
  }
};
