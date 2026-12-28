import type { Collection, TinaField } from "tinacms";
import { seoField } from "../fields/seo";
import { finalCtaField } from "../fields/finalCta";

const textarea = { component: "textarea" } as const;

const HOME_ICONS = [
  { value: "teacher", label: "Profesor" },
  { value: "badge", label: "Medalla" },
  { value: "building", label: "Edificio" },
  { value: "globe", label: "Mundo" },
  { value: "star", label: "Estrella" },
  { value: "video", label: "Cámara" },
  { value: "chat", label: "Conversación" },
  { value: "exam", label: "Examen" },
  { value: "chart", label: "Gráfico" },
];

function linkField(name: string, label: string): TinaField {
  return {
    type: "object",
    name,
    label,
    fields: [
      { name: "label", label: "Texto", type: "string" },
      { name: "url", label: "Enlace", type: "string" },
    ],
  };
}

function sectionHeading(): TinaField[] {
  return [
    { name: "eyebrow", label: "Etiqueta", type: "string" },
    { name: "title", label: "Título", type: "string" },
    { name: "description", label: "Descripción", type: "string", ui: textarea },
  ];
}

function iconField(): TinaField {
  return { name: "icon", label: "Ícono", type: "string", options: HOME_ICONS };
}

function statsField(name: string, label: string): TinaField {
  return {
    type: "object",
    name,
    label,
    list: true,
    ui: { itemProps: (item) => ({ label: `${item?.value || ""} ${item?.label || "Dato"}` }) },
    fields: [
      { name: "value", label: "Cifra", type: "string" },
      { name: "label", label: "Texto", type: "string", ui: textarea },
      { name: "star", label: "Mostrar estrella", type: "boolean" },
      { name: "highlight", label: "Destacar la cifra en color", type: "boolean" },
    ],
  };
}

const heroField: TinaField = {
  type: "object",
  name: "hero",
  label: "Portada (hero)",
  fields: [
    { name: "badge", label: "Etiqueta del aviso", type: "string", description: "Ej.: NUEVO" },
    { name: "badgeText", label: "Texto del aviso", type: "string" },
    { name: "titleLead", label: "Título (parte oscura)", type: "string" },
    { name: "titleHighlight", label: "Título (parte morada)", type: "string" },
    { name: "subtitle", label: "Subtítulo", type: "string", ui: textarea },
    linkField("primaryCta", "Botón principal"),
    linkField("secondaryCta", "Botón secundario"),
    statsField("stats", "Cifras bajo los botones"),
    { name: "image", label: "Imagen", type: "image" },
    { name: "imageAlt", label: "Texto alternativo de la imagen", type: "string" },
    {
      type: "object",
      name: "screen",
      label: "Pantalla de la clase (sobre el monitor de la foto)",
      description: "Encaja sobre la foto actual. Si cambias la foto, quita la diapositiva para ocultar la pantalla.",
      fields: [
        { name: "slide", label: "Diapositiva", type: "image" },
        { name: "presenter", label: "Aviso de presentación", type: "string", description: "Ej.: Prof. Valeria está presentando" },
        { name: "classLabel", label: "Nombre de la clase", type: "string", description: "Ej.: Business English · B1" },
        {
          type: "object",
          name: "participants",
          label: "Participantes",
          list: true,
          description: "El primero es el profesor. Sin foto se muestra su inicial.",
          ui: { itemProps: (item) => ({ label: item?.name || "Participante" }) },
          fields: [
            { name: "name", label: "Nombre", type: "string" },
            { name: "image", label: "Foto", type: "image" },
          ],
        },
      ],
    },
    {
      type: "object",
      name: "liveCard",
      label: "Tarjeta flotante: clase en vivo",
      fields: [
        { name: "title", label: "Título", type: "string" },
        { name: "subtitle", label: "Subtítulo", type: "string" },
      ],
    },
    {
      type: "object",
      name: "progressCard",
      label: "Tarjeta flotante: progreso",
      fields: [
        { name: "title", label: "Título", type: "string" },
        { name: "percent", label: "Porcentaje (0-100)", type: "number" },
        { name: "caption", label: "Detalle", type: "string" },
      ],
    },
  ],
};

const logosField: TinaField = {
  type: "object",
  name: "logos",
  label: "Logos de instituciones",
  fields: [
    { name: "label", label: "Texto", type: "string", ui: textarea },
    {
      type: "object",
      name: "items",
      label: "Logos",
      list: true,
      ui: { itemProps: (item) => ({ label: item?.alt || "Logo" }) },
      fields: [
        { name: "image", label: "Logo", type: "image" },
        { name: "alt", label: "Nombre de la institución", type: "string" },
        { name: "height", label: "Alto en píxeles", type: "number" },
      ],
    },
  ],
};

const videoField: TinaField = {
  type: "object",
  name: "video",
  label: "Video: así empiezas",
  fields: [
    { name: "title", label: "Título", type: "string" },
    { name: "description", label: "Descripción", type: "string", ui: textarea },
    { name: "image", label: "Imagen de portada", type: "image" },
    { name: "imageAlt", label: "Texto alternativo de la imagen", type: "string" },
    { name: "imageBadge", label: "Etiqueta sobre la imagen", type: "string", description: "Ej.: Clase 1 a 1 · online en vivo" },
    {
      name: "video",
      label: "Video",
      type: "string",
      description: "Archivo mp4 dentro de public/ (Ej.: /videos/portada.mp4) o enlace de YouTube o Vimeo. Vacío = solo la imagen, sin botón de reproducir.",
    },
    { name: "videoBadge", label: "Etiqueta del video", type: "string", description: "Ej.: 2 min · Activa el sonido. Solo se ve si hay video." },
    {
      type: "object",
      name: "points",
      label: "Pasos",
      list: true,
      ui: { itemProps: (item) => ({ label: item?.title || "Paso" }) },
      fields: [
        { name: "title", label: "Título (en negrita)", type: "string" },
        { name: "text", label: "Texto", type: "string", ui: textarea },
      ],
    },
    linkField("cta", "Botón"),
  ],
};

const painsField: TinaField = {
  type: "object",
  name: "pains",
  label: "Si te pasa alguna de estas cosas",
  fields: [
    { name: "titleLead", label: "Título (parte oscura)", type: "string" },
    { name: "titleHighlight", label: "Título (parte morada)", type: "string" },
    { name: "items", label: "Situaciones", type: "string", list: true },
  ],
};

const routeField: TinaField = {
  type: "object",
  name: "route",
  label: "Ruta de aprendizaje",
  fields: [
    ...sectionHeading(),
    { name: "stepLabel", label: "Rótulo de cada paso", type: "string", description: "Ej.: PASO" },
    {
      type: "object",
      name: "steps",
      label: "Pasos",
      list: true,
      ui: { itemProps: (item) => ({ label: item?.title || "Paso" }) },
      fields: [
        { name: "title", label: "Título", type: "string" },
        { name: "text", label: "Texto", type: "string", ui: textarea },
      ],
    },
    {
      type: "object",
      name: "levels",
      label: "Niveles (barras)",
      list: true,
      ui: { itemProps: (item) => ({ label: `${item?.code || ""} ${item?.name || "Nivel"}` }) },
      fields: [
        { name: "code", label: "Código", type: "string" },
        { name: "name", label: "Nombre", type: "string" },
        { name: "description", label: "Descripción", type: "string", ui: textarea },
      ],
    },
  ],
};

const advisoryField: TinaField = {
  type: "object",
  name: "advisory",
  label: "Franja: asesoría gratuita",
  fields: [
    { name: "eyebrow", label: "Etiqueta", type: "string" },
    { name: "title", label: "Título", type: "string" },
    { name: "description", label: "Descripción", type: "string", ui: textarea },
    { name: "badgeValue", label: "Círculo: cifra", type: "string", description: "Ej.: 15" },
    { name: "badgeUnit", label: "Círculo: unidad", type: "string", description: "Ej.: minutos" },
    linkField("cta", "Botón"),
    { name: "mascot", label: "Mascota", type: "image" },
    { name: "mascotAlt", label: "Texto alternativo de la mascota", type: "string" },
  ],
};

const formatsField: TinaField = {
  type: "object",
  name: "formats",
  label: "Formatos",
  fields: [
    { name: "eyebrow", label: "Etiqueta", type: "string" },
    { name: "title", label: "Título", type: "string" },
    {
      type: "object",
      name: "items",
      label: "Tarjetas",
      list: true,
      ui: { itemProps: (item) => ({ label: item?.title || "Formato" }) },
      fields: [
        iconField(),
        { name: "kicker", label: "Etiqueta", type: "string" },
        { name: "title", label: "Título", type: "string" },
        { name: "description", label: "Descripción", type: "string", ui: textarea },
        { name: "idealFor", label: "Ideal si…", type: "string", ui: textarea, description: "Opcional. Se muestra en cursiva al final de la tarjeta." },
        linkField("cta", "Enlace"),
      ],
    },
  ],
};

const coursesField: TinaField = {
  type: "object",
  name: "courses",
  label: "Programas",
  description: "Los programas se eligen en la colección Cursos (Mostrar en la portada + Orden en la portada).",
  fields: [
    ...sectionHeading(),
    { name: "promoLabel", label: "Etiqueta de promoción", type: "string", description: "Se muestra en los cursos con precio anterior." },
    { name: "requirementLabel", label: "Rótulo: requisito", type: "string" },
    { name: "durationLabel", label: "Rótulo: duración", type: "string" },
    { name: "scheduleLabel", label: "Frecuencia de clases", type: "string", description: "Se muestra en todas las tarjetas. Si está vacío, se usa el formato de cada programa." },
    { name: "ctaLabel", label: "Texto accesible del botón", type: "string", description: "Ej.: Ver programa" },
    { name: "whatsappMessage", label: "Mensaje de WhatsApp", type: "string", description: "Si está lleno, las tarjetas abren WhatsApp con este mensaje en vez de la página del programa. {programa} se reemplaza por el nombre." },
    { name: "note", label: "Nota al pie de cada tarjeta", type: "string" },
    { name: "previousLabel", label: "Botón anterior (accesible)", type: "string" },
    { name: "nextLabel", label: "Botón siguiente (accesible)", type: "string" },
  ],
};

const teamField: TinaField = {
  type: "object",
  name: "team",
  label: "Nuestro equipo",
  fields: [
    ...sectionHeading(),
    {
      type: "object",
      name: "perks",
      label: "Beneficios",
      list: true,
      ui: { itemProps: (item) => ({ label: item?.title || "Beneficio" }) },
      fields: [
        iconField(),
        { name: "title", label: "Título", type: "string" },
        { name: "text", label: "Texto", type: "string" },
      ],
    },
    { name: "image", label: "Imagen", type: "image" },
    { name: "imageAlt", label: "Texto alternativo de la imagen", type: "string" },
  ],
};

const eventsField: TinaField = {
  type: "object",
  name: "events",
  label: "Eventos",
  description: "Los eventos se editan en la colección Eventos.",
  fields: [
    ...sectionHeading(),
    { name: "nextBadge", label: "Etiqueta del próximo evento", type: "string" },
    { name: "nextCtaLabel", label: "Botón del próximo evento", type: "string" },
    { name: "datesLabel", label: "Rótulo: fechas", type: "string" },
    { name: "timeLabel", label: "Rótulo: horario", type: "string" },
    { name: "levelsLabel", label: "Rótulo: niveles", type: "string" },
    { name: "priceLabel", label: "Rótulo: inversión", type: "string" },
    { name: "pastTitle", label: "Título de los eventos realizados", type: "string" },
    {
      type: "object",
      name: "featured",
      label: "Casos de éxito destacados",
      description: "Si está vacío, se muestran los últimos eventos realizados.",
      list: true,
      ui: { itemProps: (item) => ({ label: item?.title || "Caso" }) },
      fields: [
        { name: "event", label: "Evento", type: "reference", collections: ["event"] },
        { name: "tag", label: "Etiqueta (opcional)", type: "string" },
        { name: "title", label: "Título (opcional)", type: "string" },
        { name: "text", label: "Texto (opcional)", type: "string", ui: textarea },
        { name: "stats", label: "Cifras (opcional)", type: "string", list: true, description: "Ej.: 30 participantes" },
      ],
    },
    { name: "npsLabel", label: "Rótulo: NPS", type: "string" },
    { name: "attendeesLabel", label: "Rótulo: participantes", type: "string" },
    { name: "pastLinkLabel", label: "Enlace de eventos realizados", type: "string" },
  ],
};

const businessField: TinaField = {
  type: "object",
  name: "business",
  label: "Para empresas",
  fields: [
    ...sectionHeading(),
    { name: "benefitLabel", label: "Rótulo del beneficio", type: "string", description: "Ej.: Para tu empresa:" },
    {
      type: "object",
      name: "items",
      label: "Tarjetas",
      list: true,
      ui: { itemProps: (item) => ({ label: item?.title || "Tarjeta" }) },
      fields: [
        iconField(),
        { name: "kicker", label: "Etiqueta", type: "string" },
        { name: "title", label: "Título", type: "string" },
        { name: "description", label: "Descripción", type: "string", ui: textarea },
        { name: "benefit", label: "Beneficio para la empresa", type: "string", ui: textarea },
        linkField("cta", "Enlace"),
      ],
    },
    statsField("stats", "Cifras de la franja"),
    linkField("cta", "Botón de la franja"),
    { name: "ctaNote", label: "Nota bajo el botón", type: "string" },
  ],
};

const testimonialsField: TinaField = {
  type: "object",
  name: "testimonials",
  label: "Testimonios",
  description: "Los testimonios se editan en la colección Testimonios.",
  fields: [
    { name: "eyebrow", label: "Etiqueta", type: "string" },
    { name: "title", label: "Título", type: "string" },
    { name: "rating", label: "Valoración promedio", type: "string", description: "Ej.: 4.9" },
    { name: "ratingLabel", label: "Texto de la valoración", type: "string" },
  ],
};

const faqField: TinaField = {
  type: "object",
  name: "faq",
  label: "Preguntas frecuentes",
  fields: [
    { name: "title", label: "Título", type: "string" },
    {
      type: "object",
      name: "items",
      label: "Preguntas",
      list: true,
      ui: { itemProps: (item) => ({ label: item?.question || "Pregunta" }) },
      fields: [
        { name: "question", label: "Pregunta", type: "string" },
        { name: "answer", label: "Respuesta", type: "string", ui: textarea },
      ],
    },
  ],
};

export const homeCollection: Collection = {
  name: "home",
  label: "Home",
  path: "src/content/home",
  format: "json",
  ui: { allowedActions: { create: false, delete: false }, router: () => "/" },
  fields: [
    heroField,
    logosField,
    videoField,
    painsField,
    routeField,
    advisoryField,
    formatsField,
    coursesField,
    teamField,
    eventsField,
    businessField,
    testimonialsField,
    faqField,
    finalCtaField("finalCta", "Llamada final"),
    seoField,
  ],
};
