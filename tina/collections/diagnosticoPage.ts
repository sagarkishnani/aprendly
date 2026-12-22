import type { Collection } from "tinacms";
import { seoField } from "../fields/seo";

const textarea = { component: "textarea" } as const;

export const diagnosticoPageCollection: Collection = {
  name: "diagnosticoPage",
  label: "Landing · Diagnóstico gratis",
  path: "src/content/diagnostico-page",
  format: "json",
  ui: {
    allowedActions: { create: false, delete: false },
    router: () => "/diagnostico-gratis",
  },
  fields: [
    seoField,
    {
      name: "calLink",
      label: "Link de Cal.com",
      type: "string",
      description: "Usuario y evento, sin dominio. Ej: miura-aprendly-5mr7wg/15min",
    },
    { name: "whatsappMessage", label: "Mensaje de WhatsApp", type: "string" },
    {
      type: "object",
      name: "header",
      label: "Cabecera",
      fields: [{ name: "ctaLabel", label: "Texto del botón", type: "string" }],
    },
    {
      type: "object",
      name: "hero",
      label: "Portada",
      fields: [
        { name: "titleBefore", label: "Título: antes del destacado", type: "string" },
        { name: "titleHighlight", label: "Título: destacado (amarillo)", type: "string" },
        { name: "titleAfter", label: "Título: después del destacado", type: "string" },
        { name: "text", label: "Texto", type: "string", ui: textarea },
        {
          name: "video",
          label: "Ruta del video",
          type: "string",
          description: "Archivo mp4 dentro de public/. Ej: /videos/diagnostico.mp4. Déjalo vacío para mostrar la foto.",
        },
        { name: "poster", label: "Póster del video", type: "image" },
        { name: "videoBadge", label: "Etiqueta del video", type: "string" },
        { name: "image", label: "Foto (se muestra si no hay video)", type: "image" },
        { name: "imageAlt", label: "Texto alternativo de la foto", type: "string" },
        { name: "ctaLabel", label: "Texto del botón", type: "string" },
      ],
    },
    {
      type: "object",
      name: "session",
      label: "La sesión",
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
            { name: "number", label: "Número", type: "string" },
            { name: "title", label: "Título", type: "string" },
            { name: "text", label: "Texto", type: "string", ui: textarea },
          ],
        },
      ],
    },
    {
      type: "object",
      name: "takeaways",
      label: "Al terminar te llevas",
      fields: [
        { name: "title", label: "Título", type: "string" },
        { name: "image", label: "Imagen", type: "image" },
        { name: "imageAlt", label: "Texto alternativo de la imagen", type: "string" },
        { name: "items", label: "Puntos", type: "string", list: true },
        { name: "ctaLabel", label: "Texto del botón", type: "string" },
      ],
    },
    {
      type: "object",
      name: "stats",
      label: "Métricas",
      fields: [
        { name: "title", label: "Título", type: "string" },
        {
          type: "object",
          name: "items",
          label: "Métricas",
          list: true,
          ui: { itemProps: (item) => ({ label: item?.value ? `${item.value} · ${item.label || ""}` : "Métrica" }) },
          fields: [
            { name: "value", label: "Valor", type: "string" },
            { name: "label", label: "Descripción", type: "string" },
            { name: "star", label: "Mostrar estrella", type: "boolean" },
          ],
        },
      ],
    },
    {
      type: "object",
      name: "testimonials",
      label: "Testimonios",
      description: "Los testimonios se editan en la colección Testimonios.",
      fields: [{ name: "title", label: "Título", type: "string" }],
    },
    {
      type: "object",
      name: "logos",
      label: "Logos",
      fields: [
        { name: "title", label: "Título", type: "string" },
        {
          type: "object",
          name: "items",
          label: "Logos",
          list: true,
          ui: { itemProps: (item) => ({ label: item?.alt || "Logo" }) },
          fields: [
            { name: "image", label: "Imagen", type: "image" },
            { name: "alt", label: "Nombre de la institución", type: "string" },
            { name: "height", label: "Alto en px", type: "number" },
          ],
        },
      ],
    },
    {
      type: "object",
      name: "finalCta",
      label: "Llamado final",
      fields: [
        { name: "title", label: "Título", type: "string" },
        { name: "text", label: "Texto", type: "string", ui: textarea },
        { name: "ctaLabel", label: "Texto del botón", type: "string" },
      ],
    },
  ],
};
