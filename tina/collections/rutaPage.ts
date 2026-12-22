import type { Collection, TinaField } from "tinacms";
import { seoField } from "../fields/seo";
import { finalCtaField } from "../fields/finalCta";

const textarea = { component: "textarea" } as const;

export function linkField(name: string, label: string): TinaField {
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

export const rutaPageCollection: Collection = {
  name: "rutaPage",
  label: "Página · Ruta de aprendizaje",
  path: "src/content/ruta-page",
  format: "json",
  ui: {
    allowedActions: { create: false, delete: false },
    router: () => "/ruta-de-aprendizaje",
  },
  fields: [
    seoField,
    {
      type: "object",
      name: "hero",
      label: "Portada",
      fields: [
        { name: "eyebrow", label: "Etiqueta", type: "string" },
        { name: "titleLead", label: "Título", type: "string" },
        { name: "titleHighlight", label: "Título (parte resaltada)", type: "string" },
        { name: "text", label: "Texto", type: "string", ui: textarea },
        linkField("primary", "Botón principal"),
        linkField("secondary", "Botón secundario"),
        { name: "image", label: "Imagen", type: "image" },
        { name: "imageAlt", label: "Texto alternativo de la imagen", type: "string" },
        {
          type: "object",
          name: "result",
          label: "Tarjeta de resultado",
          fields: [
            { name: "title", label: "Título", type: "string" },
            { name: "level", label: "Nivel", type: "string" },
            {
              type: "object",
              name: "skills",
              label: "Habilidades",
              list: true,
              ui: { itemProps: (item) => ({ label: item?.name || "Habilidad" }) },
              fields: [
                { name: "name", label: "Nombre", type: "string" },
                { name: "percent", label: "Porcentaje", type: "number" },
                { name: "tone", label: "Color", type: "string", options: [{ value: "pink", label: "Rosado" }, { value: "purple", label: "Morado" }] },
              ],
            },
          ],
        },
      ],
    },
    {
      type: "object",
      name: "process",
      label: "Cómo funciona",
      fields: [
        { name: "title", label: "Título", type: "string" },
        { name: "text", label: "Texto", type: "string", ui: textarea },
        {
          type: "object",
          name: "steps",
          label: "Pasos",
          list: true,
          ui: { itemProps: (item) => ({ label: item?.title || "Paso" }) },
          fields: [
            { name: "time", label: "Tiempo", type: "string", description: "Ej.: 15 MIN · GRATIS, A TU MEDIDA" },
            { name: "title", label: "Título", type: "string" },
            { name: "text", label: "Texto", type: "string", ui: textarea },
          ],
        },
      ],
    },
    {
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
    },
    finalCtaField(),
  ],
};
