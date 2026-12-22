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
    { name: "stepLabel", label: "Contador de pasos", type: "string", description: "Usa {n} y {total}. Ej.: Paso {n} de {total}" },
    { name: "footnote", label: "Nota al pie", type: "string" },
    {
      type: "object",
      name: "goal",
      label: "Paso 1 · Meta",
      fields: [
        { name: "title", label: "Título", type: "string" },
        { name: "options", label: "Opciones", type: "string", list: true },
      ],
    },
    {
      type: "object",
      name: "level",
      label: "Paso 2 · Nivel",
      fields: [
        { name: "title", label: "Título", type: "string" },
        { name: "text", label: "Texto", type: "string" },
        {
          type: "object",
          name: "options",
          label: "Niveles",
          list: true,
          ui: { itemProps: (item: any) => ({ label: item?.code ? `${item.code} · ${item.label}` : "Nivel" }) },
          fields: [
            { name: "code", label: "Código", type: "string" },
            { name: "label", label: "Nombre", type: "string" },
            { name: "description", label: "Descripción", type: "string" },
          ],
        },
      ],
    },
    {
      type: "object",
      name: "contact",
      label: "Paso 3 · Tus datos",
      fields: [
        { name: "title", label: "Título", type: "string" },
        { name: "text", label: "Texto", type: "string" },
        { name: "namePlaceholder", label: "Placeholder del nombre", type: "string" },
        { name: "emailPlaceholder", label: "Placeholder del correo", type: "string" },
        { name: "phonePlaceholder", label: "Placeholder del WhatsApp", type: "string" },
      ],
    },
    {
      type: "object",
      name: "schedule",
      label: "Paso 4 · Día y hora",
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
        { name: "title", label: "Título", type: "string", description: "Usa {nombre} para el primer nombre" },
        { name: "text", label: "Texto", type: "string", ui: textarea },
        { name: "primaryLabel", label: "Botón principal", type: "string" },
        { name: "primaryUrl", label: "Enlace del botón principal", type: "string" },
        { name: "secondaryLabel", label: "Botón secundario", type: "string" },
        { name: "secondaryUrl", label: "Enlace del botón secundario", type: "string" },
      ],
    },
    {
      type: "object",
      name: "buttons",
      label: "Botones de navegación",
      fields: [
        { name: "back", label: "Atrás", type: "string" },
        { name: "next", label: "Continuar", type: "string" },
      ],
    },
  ],
};
