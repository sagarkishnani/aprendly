# SPEC 01 — Landing de diagnóstico gratis

> **Estado:** Aprobado
> **Depende de:** —
> **Fecha:** 2026-12-14
> **Objetivo:** Publicar en `/diagnostico-gratis` una landing editable desde TinaCMS que convierta visitas en citas de 15 minutos agendadas con el popup de Cal.com, desplegable a mano antes que el resto del sitio.

## Por qué existe este spec

La web del rediseño todavía no está lista para producción, pero la campaña del diagnóstico gratuito necesita una URL ya.
La landing se construye dentro del proyecto (no como HTML suelto) para que su URL, sus componentes y su contenido sean los definitivos.
Cuando salga el resto del sitio con CI/CD, la landing ya estará integrada y no habrá que migrar nada.

El diseño de referencia es `Aprendly Diagnostico gratis.html` (bundle exportado; el template y los assets se extraen de su manifiesto).

## Alcance

**Entra:**

- Página `src/pages/diagnostico-gratis.astro` que reproduce el diseño, con estas secciones en orden: hero con video, "Diseñamos juntos tu ruta" (3 pasos), "Al terminar te llevas" (imagen + 4 takeaways), métricas (4 stats), carrusel de testimonios, logos de instituciones y CTA final.
- Componentes en `src/components/diagnostico/` con el patrón doble (`.astro` + `React.tsx` con `useTina`), compartiendo una sola consulta resuelta en la página.
- Colección Tina nueva `diagnosticoPage` (`tina/collections/diagnosticoPage.ts` + `src/content/diagnostico-page/index.json`).
- Testimonios reutilizados de la colección `testimonial`; logos reutilizados de `public/images/logos/`.
- Variante `landing` de `BaseLayout`: header mínimo (logo + CTA "Empieza ya"), sin navegación, sin footer y sin banner de cookies. Lenis, `motion.ts`, el botón de WhatsApp y el `codeInjection` de `global` siguen activos.
- Popup de Cal.com (`miura-aprendly-5mr7wg/15min`, `overlayCalendar: true`) en todos los CTA: header, hero, bloque oscuro y CTA final. El script de embed se carga solo en esta página.
- Video preliminar comprimido en `public/videos/diagnostico.mp4` con póster `public/images/diagnostico-poster.webp`: loop mudo en el hero y modal con controles y sonido al hacer clic. Reemplazable desde el panel.
- Imagen del bloque oscuro convertida a `public/images/diagnostico-plan.webp`.
- WhatsApp `+51 981 956 966` cargado en `global.whatsapp.phone`, con mensaje propio de la landing.
- Página indexable, canonical `https://aprendlynow.com/diagnostico-gratis`.
- Responsive: el diseño solo trae desktop; se define mobile para las grillas de 3 y 4 columnas, el bloque de 2 columnas y la altura del video.
- Sección "Despliegue manual de la landing" en `README.md`.

**Fuera de alcance (para otros specs):**

- CI/CD del proyecto completo.
- Meta Pixel, GA4 y eventos de conversión al agendar.
- Banner de cookies en la landing (se agrega junto con los píxeles).
- Video final: solo se cambia desde el panel cuando exista.
- Página "Agenda" separada: el popup la reemplaza.
- Captura de leads propia (formulario o `send-email.php`): Cal guarda los datos de la reserva.
- Publicación del resto de páginas del rediseño.

## Modelo de datos

Colección `diagnosticoPage`, singleton (`allowedActions: { create: false, delete: false }`, `router: () => "/diagnostico-gratis"`), un único archivo `src/content/diagnostico-page/index.json`:

```ts
{
  seo: SeoField,                         // reutiliza tina/fields/seo
  calLink: string,                       // "miura-aprendly-5mr7wg/15min"
  whatsappMessage: string,               // "Hola Aprendly, quiero agendar mi diagnóstico gratuito"
  header: { ctaLabel: string },          // "Empieza ya"
  hero: {
    titleBefore: string,                 // "Descubre el programa ideal para ti y el camino"
    titleHighlight: string,              // "más corto" (en amarillo #FFD23F)
    titleAfter: string,                  // "para hablar inglés con seguridad"
    text: string,
    video: string,                       // "/videos/diagnostico.mp4"
    poster: image,                       // "/images/diagnostico-poster.webp"
    videoBadge: string,                  // "2 min · Activa el sonido"
    ctaLabel: string,                    // "¡Quiero agendar mi diagnóstico gratuito!"
  },
  session: {
    title: string,
    text: string,
    steps: { number: string, title: string, text: string }[],   // 3
  },
  takeaways: {
    title: string,                       // "Al terminar te llevas"
    image: image,
    imageAlt: string,
    items: string[],                     // 4
    ctaLabel: string,                    // "Agendar mi diagnóstico"
  },
  stats: {
    title: string,
    items: { value: string, label: string, star: boolean }[],   // 4
  },
  testimonials: { title: string },       // los items vienen de la colección testimonial
  logos: {
    title: string,                       // "INSTITUCIONES QUE CONFÍAN EN NOSOTROS"
    items: { image: image, alt: string, height: number }[],     // 6
  },
  finalCta: { title: string, text: string, ctaLabel: string },
}
```

Convenciones:

- El video es un campo `string` (ruta pública) y no `image`, porque el media manager de Tina no está pensado para mp4 pesados.
- `global.whatsapp.phone` pasa a `"51981956966"`. Afecta a todo el sitio, a propósito: es el número real.
- `WhatsAppButton.astro` recibe una prop opcional `message` que, si viene, reemplaza `global.whatsapp.message`.
- `BaseLayout.astro` recibe una prop `variant?: "default" | "landing"`.

## Plan de implementación

1. Extraer assets del bundle a `public/`: video comprimido (H.264, ≤ 3 MB, 720p) en `public/videos/diagnostico.mp4`, póster y foto del bloque oscuro en `.webp`. Verificación: los archivos abren en el navegador.
2. Crear `tina/collections/diagnosticoPage.ts`, registrarla en `tina/config.ts` y crear `src/content/diagnostico-page/index.json` con los textos del diseño. Verificación: `npm run dev`, la colección aparece en `/admin` y se edita.
3. Agregar `variant` a `BaseLayout.astro` y crear `src/components/diagnostico/LandingHeader.astro` (logo sin enlace + CTA). Agregar la prop `message` a `WhatsAppButton.astro`. Cargar el teléfono en `src/content/global/index.json`. Verificación: el resto de páginas no cambia.
4. Crear `src/pages/diagnostico-gratis.astro` con la consulta compartida y el componente `Hero` (video de fondo, botón play, modal de video, CTA). Verificación: `/diagnostico-gratis` muestra el hero y el modal abre y cierra (clic fuera, botón ✕ y tecla Esc).
5. Crear `src/components/diagnostico/CalEmbed.astro`: carga el embed de Cal una vez, inicializa el namespace `diagnostico` y vuelve a inicializar en `astro:page-load`. Los CTA usan `ArrowLink` con `data-cal-link`, `data-cal-namespace` y `data-cal-config='{"layout":"month_view","overlayCalendar":true}'`, y `href` al link público de Cal como respaldo. Verificación: el CTA del hero abre el popup.
6. Crear los componentes `Session` y `Takeaways`. Verificación: render en desktop y mobile.
7. Crear los componentes `Stats`, `Testimonials` (marquee con `data-marquee`) y `Logos`. Verificación: render en desktop y mobile.
8. Crear `FinalCta` y conectar el CTA del header al popup. Verificación: los cuatro CTA abren Cal.
9. Ajustar responsive en 375, 768 y 1280 px y revisar contraste de los textos contra los tokens.
10. Documentar en `README.md` el despliegue manual:
    - Compilar con `npm run build:local` (o `npm run build` con `TINA_BRANCH` correcto).
    - Subir al hosting (cPanel/Apache, por FTP o administrador de archivos): `dist/diagnostico-gratis/`, `dist/_astro/`, `dist/images/`, `dist/videos/`, `dist/favicon.svg`.
    - **No** subir: el resto de páginas, `admin/`, `sitemap-*.xml`, `robots.txt`, `send-email.php`, `form-config.json`, `search-index.json`.

## Criterios de aceptación

- [ ] `npm run build:local` termina sin errores y genera `dist/diagnostico-gratis/index.html`.
- [ ] `/diagnostico-gratis` muestra las 7 secciones en el orden del diseño.
- [ ] La página no muestra el header de navegación, el footer ni el banner de cookies.
- [ ] Las demás páginas siguen mostrando header, footer y banner de cookies igual que antes.
- [ ] Los 4 CTA (header, hero, bloque oscuro, CTA final) abren el popup de Cal de `miura-aprendly-5mr7wg/15min` sin salir de la página.
- [ ] El popup de Cal muestra el overlay de calendario.
- [ ] Con JavaScript desactivado o el embed bloqueado, los CTA navegan a `https://cal.com/miura-aprendly-5mr7wg/15min`.
- [ ] El video del hero se reproduce mudo y en loop; al hacer clic abre un modal con controles y sonido.
- [ ] El modal de video se cierra con ✕, con clic fuera y con Esc, y el video del modal se detiene al cerrar.
- [ ] El botón de WhatsApp abre `https://wa.me/51981956966` con el mensaje de la landing.
- [ ] Cambiar un texto, un paso, un stat o la ruta del video en `/admin` se refleja en la página.
- [ ] Los testimonios son los de la colección `testimonial`, ordenados por `order`.
- [ ] El HTML contiene `<link rel="canonical" href="https://aprendlynow.com/diagnostico-gratis">` y no contiene `noindex`.
- [ ] A 375 px de ancho no hay scroll horizontal y ninguna grilla queda en más de 2 columnas.
- [ ] Con `prefers-reduced-motion: reduce` no hay animaciones de reveal ni marquee.
- [ ] El video servido pesa ≤ 3 MB.
- [ ] El `README.md` lista los archivos a subir y los que no.
- [ ] Ningún componente nuevo usa colores hex en clases; solo tokens de `tailwind.config.mjs` (salvo el amarillo del destacado si se agrega como token).

## Decisiones

- **Sí:** ruta `/diagnostico-gratis` en el dominio principal. Es la URL definitiva; los anuncios no se rompen al salir el sitio completo.
- **No:** raíz del dominio o subdominio. Obligaría a mover la URL después.
- **Sí:** popup de Cal.com con embed. El usuario no sale de la landing y no hace falta una página "Agenda".
- **No:** calendario inline ni enlace a pestaña nueva. Peor conversión; el enlace queda solo como respaldo sin JS.
- **Sí:** colección `diagnosticoPage` en TinaCMS. Sigue el patrón del proyecto y marketing puede editar sin desarrollo.
- **No:** contenido hardcodeado. Más rápido hoy, deuda al integrar.
- **Sí:** video local comprimido en `public/videos/`. Es preliminar y se reemplaza cambiando la ruta en el panel.
- **No:** YouTube/Vimeo. Añade branding y latencia al loop de fondo; se puede reconsiderar con el video final.
- **Sí:** variante `landing` en `BaseLayout` en vez de un layout nuevo. Reutiliza SEO, motion y `codeInjection` sin duplicar.
- **Sí:** logo del header sin enlace. La raíz del dominio sigue siendo el sitio actual mientras el rediseño no sale.
- **Sí:** página indexable. Decisión del usuario.
- **Sí:** sin banner de cookies en la landing. Decisión del usuario; se agregará con los píxeles.
- **No:** tracking (Pixel/GA4) en este spec. Se hará aparte.
- **Sí:** número de WhatsApp real en `global`, válido para todo el sitio.
- **Sí:** no subir el sitemap en el despliegue manual. Listaría páginas que aún no existen en el servidor.
- **Definición rápida:** el usuario pidió asumir las secciones a partir del modelo de datos sin revisión intermedia. Revisar el spec completo antes de aprobarlo.

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| `ClientRouter` hace navegaciones sin recarga y el embed de Cal no se re-inicializa. | `CalEmbed` se inicializa en `astro:page-load` y el script de Cal se carga una sola vez. |
| Subir `dist/` completo por error publica páginas sin terminar. | El README lista exactamente qué subir y qué no. |
| `robots.txt` actual del servidor no se toca y puede no apuntar a un sitemap válido. | No se sube `robots.txt` ni sitemap; la landing se indexa por enlaces y Search Console. |
| El video pesa mucho y empeora el LCP en mobile. | Compresión ≤ 3 MB, `preload="none"` en el modal, póster `.webp` visible antes de reproducir. |
| `build` con TinaCloud contra otra rama falla por diferencias de schema. | Compilar con `build:local` o con `TINA_BRANCH` apuntando a la rama que tiene `diagnosticoPage`. |
| Cambiar `global.whatsapp.phone` activa el botón en páginas que antes no lo enlazaban bien. | Es el número real; se verifica en una página cualquiera además de la landing. |

## Lo que **no** entra en este spec

- CI/CD del proyecto.
- Meta Pixel, GA4 y conversiones.
- Banner de cookies en la landing.
- Video final.
- Página "Agenda" separada o formulario propio de leads.
- Publicación del resto del rediseño.

Cada uno, si llega, va en su propio spec.
