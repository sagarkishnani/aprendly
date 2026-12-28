import type { Collection } from "tinacms";
import { seoField } from "../fields/seo";

const textarea = { component: "textarea" } as const;

export const agendaPageCollection: Collection = {
  name: "agendaPage",
  label: "Página · Agenda tu diagnóstico",
  path: "src/content/agenda-page",
  format: "json",
  ui: {
    allowedActions: { create: false, delete: false },
    router: () => "/agenda",
  },
  fields: [
    seoField,
    { name: "headerLabel", label: "Texto del header", type: "string" },
    { name: "footnote", label: "Nota al pie", type: "string" },
    {
      type: "object",
      name: "schedule",
      label: "Calendario",
      fields: [
        { name: "title", label: "Título", type: "string" },
        { name: "text", label: "Texto", type: "string" },
        { name: "fallbackLabel", label: "Enlace si el calendario no carga", type: "string" },
      ],
    },
    {
      type: "object",
      name: "done",
      label: "Confirmación",
      fields: [
        { name: "title", label: "Título", type: "string" },
        { name: "text", label: "Texto", type: "string", ui: textarea },
        { name: "primaryLabel", label: "Botón principal", type: "string" },
        { name: "primaryUrl", label: "Enlace del botón principal", type: "string" },
        { name: "secondaryLabel", label: "Botón secundario", type: "string" },
        { name: "secondaryUrl", label: "Enlace del botón secundario", type: "string" },
      ],
    },
  ],
};
