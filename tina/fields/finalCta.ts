import type { TinaField } from "tinacms";

export function finalCtaField(name = "cta", label = "Banner final"): TinaField {
  return {
    type: "object",
    name,
    label,
    fields: [
      { name: "title", label: "Título", type: "string", description: "Va antes de las palabras que rotan. Ej.: Habla inglés con seguridad en tu siguiente" },
      { name: "rotatingWords", label: "Palabras que rotan", type: "string", list: true },
      { name: "text", label: "Texto", type: "string", ui: { component: "textarea" } },
      {
        type: "object",
        name: "primary",
        label: "Botón",
        fields: [
          { name: "label", label: "Texto", type: "string" },
          { name: "url", label: "Enlace", type: "string" },
        ],
      },
      { name: "highlights", label: "Ventajas (con check)", type: "string", list: true },
      { name: "image", label: "Ilustración", type: "image" },
      { name: "imageAlt", label: "Texto alternativo de la ilustración", type: "string" },
    ],
  };
}
