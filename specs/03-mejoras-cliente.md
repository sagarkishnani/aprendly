# SPEC 03 — Mejoras de contenido y agenda directa pedidas por el cliente

> **Estado:** Aprobado
> **Depende de:** SPEC 01, SPEC 02
> **Fecha:** 2026-12-28
> **Objetivo:** Aplicar las observaciones de `MEJORAS.pdf` (textos, casos de éxito, logo del footer, Movie Club) y hacer que los CTA "Agenda tu asesoría" lleven directo al calendario de Cal.com.

## Por qué existe este spec

El cliente revisó staging y envió `MEJORAS.pdf` con 12 observaciones.
Se decidió resolverlas en un solo spec, aunque tocan la portada, los eventos, Nosotros, el footer y la agenda.
Su prioridad comercial es tener más citas agendadas, por eso la agenda pasa a ser una sola pantalla con el calendario.
Las fotos nuevas (Ideathon, Hult Prize, StartUp Perú 13G) ya se pidieron. Mientras no lleguen se usan las actuales como provisionales.

Quedan como están, por decisión del usuario:

- El badge "Diagnóstico de nivel con IA, gratis" (obs. 1).
- La foto de Miura en la pantalla del hero (obs. 2).

## Alcance

**Entra:**

Portada (`src/content/home/index.json`):

- `pains.items[2]` → "Tienes una meta y el inglés es la llave. Entrevistas, viajes, graduación o un ascenso. Diseñamos tu ruta para que llegues a tiempo."
- `pains.items[3]` → "Tu horario y tu poca disponibilidad difícilmente se adecuan a los horarios de las academias convencionales."
- `route.steps[0].text` → "Medimos tu nivel de inglés y nos indicas tus necesidades ya sea trabajo, viajes, estudios, un examen o simplemente aprender a tu ritmo desde cero."
- `formats.items[0]` (Clases 1 a 1) y `formats.items[1]` (Programas especializados) con los textos del cliente: etiqueta, título, descripción e "Ideal si…" (ver Modelo de datos).
- Campo opcional nuevo `idealFor` en `formats.items` (schema en `tina/collections/home.ts`). `FormatsReact.tsx` lo muestra en cursiva al final de la tarjeta. La tarjeta "Para empresas" queda sin ese texto.
- `courses.description`: "Programas de 4 meses" → "Programas de 3 a 5 meses".
- Nuevo caso de éxito "Ideathon en inglés · Universidad Científica del Sur" en `events.featured`.

Programas (`src/content/courses/`):

- Negocios, tecnología y viajes: "4 meses" → "5 meses".
- IELTS y Cambridge: "4 meses" → "3 meses".
- En cada curso cambian `duration`, el ítem "Programa de N meses", `heading` y `routeLabel`.

Eventos (`src/content/events/`):

- Nuevo `ideathon-ucsur.json` con el texto del cliente. Portada `ucsur.webp` (provisional, hasta que lleguen las fotos).
- `ucsur.json` se reescribe como "Taller de pitch en inglés rumbo al Hult Prize · Universidad Científica del Sur": modalidad online, texto nuevo de "Sobre el evento", 4 puntos en "Lo que vivimos", NPS 80 y 60 asistentes. La portada pasa a `pitch-poster.webp` (provisional).
- Movie Club: fecha al sábado 23 de enero de 2027, en `events/movie-club.json` y `courses/movie-club-aprendly.json`. Se mantienen los horarios, el precio, las sesiones y la película (*The Pursuit of Happyness*).

Nosotros (`src/content/nosotros-page/index.json`):

- `hero`: título "Inglés real para metas reales." y el texto nuevo del cliente.
- `about`: título "Inglés con propósito, resultados con dirección.", texto nuevo, misión y visión nuevas.
- `recognition`: título "Finalistas de StartUp Perú 13G.", texto con Hub UDEP, `badgeTitle` "StartUp Perú 13G" y `badgeText` "Finalistas · PRODUCE". La imagen actual queda como provisional.

Footer:

- `public/images/logo-all-white.svg` nuevo, creado a partir de `logo-white.svg`: todo blanco, con el "now" calado.
- `FooterReact.tsx` usa ese logo. El header de la landing sigue con `logo-white.svg` (SPEC 02).

Agenda directa:

- `/agenda` pasa a ser una sola pantalla: título, calendario de Cal en línea y pantalla de "¡Listo!" al reservar.
- Se eliminan los pasos del wizard: `AgendaSteps.tsx` (salvo lo que se reutilice para la pantalla de "¡Listo!"), la lógica de pasos de `AgendaWizardReact.tsx` y los campos `stepLabel`, `goal`, `level`, `contact` y `buttons` de `agendaPage` (schema y JSON).
- El título de "¡Listo!" ya no usa `{nombre}`: "¡Listo! Tu asesoría está agendada".
- Los CTA con el texto "Agenda tu asesoría…" pasan de `/diagnostico-gratis` a `/agenda`: `home.advisory`, `home.finalCta`, `nosotros-page.cta`, `ruta-page.cta`, `eventos-page` y `cursos-page`.
- En `README.md`, la lista de preguntas que hay que crear en el formulario de reserva de Cal.com: celular (obligatorio), meta y nivel de inglés, con las mismas opciones que tenía el wizard.

**Fuera de alcance:**

- El badge de IA del hero y la foto de Miura en la pantalla del hero: quedan como están.
- Las fotos definitivas de la Ideathon, del Hult Prize y de StartUp Perú 13G. Se cambian desde el panel cuando lleguen.
- La configuración de las preguntas en el panel de Cal.com. La hace quien administra esa cuenta.
- Los CTA que dicen "Diagnóstico gratis" (header, hero de la portada, ruta y cursos): siguen llevando a la landing `/diagnostico-gratis`.
- Rehacer los módulos de cada programa para que coincidan con la nueva duración.
- Borrar los archivos duplicados "* 2.astro" que no están en git.
- El merge a `main` y el despliegue.

## Modelo de datos

### `home.formats.items[]` — campo nuevo

```ts
{
  icon: string,
  kicker: string,
  title: string,
  description: string,  // textarea
  idealFor?: string,    // nuevo, textarea. Vacío ⇒ no se muestra
  cta: { label: string, url: string },
}
```

Valores:

| Campo | `items[0]` | `items[1]` |
| --- | --- | --- |
| `kicker` | CLASES 1 A 1 | PROGRAMAS ESPECIALIZADOS |
| `title` | Avanza a tu ritmo | Un objetivo, de 3 a 5 meses |
| `description` | Mejora tu inglés nivel por nivel con una ruta hecha para ti y horarios que se adaptan a tu semana. Paquetes de 8, 12, 16 o 20 horas al mes, desde S/ 312. | Negocios, tecnología, viajes, IELTS o Cambridge. Un programa intensivo con temario enfocado, 3 clases por semana y certificado. |
| `idealFor` | Ideal si quieres subir de nivel a tu ritmo, según tu nivel y tu meta específica. | Ideal si tienes una meta concreta y una fecha en mente. |

### `agendaPage` — campos que quedan

```ts
{
  seo: SeoField,
  headerLabel: string,
  footnote: string,                 // "Cita gratuita de 15 minutos · online"
  schedule: {
    title: string,                  // "Elige el día y la hora"
    text: string,                   // "Horarios en hora de Lima. Al reservar te pediremos tus datos, tu meta y tu nivel."
    fallbackLabel: string,
  },
  done: {
    title: string,                  // "¡Listo! Tu asesoría está agendada"
    text: string,
    primaryLabel: string, primaryUrl: string,
    secondaryLabel: string, secondaryUrl: string,
  },
}
```

Se eliminan `stepLabel`, `goal`, `level`, `contact` y `buttons`.
`useCalInline` deja de recibir `prefill`: Cal pide los datos en su propio formulario.

### `events/ideathon-ucsur.json` — evento nuevo

```json
{
  "title": "Ideathon en inglés · Universidad Científica del Sur",
  "kicker": "Ideathon",
  "category": "Talleres Aprendly",
  "upcoming": false,
  "mode": "Presencial",
  "place": "Universidad Científica del Sur",
  "image": "/images/events/ucsur.webp",
  "imageAlt": "Ideathon en inglés · Universidad Científica del Sur",
  "gallery": ["/images/events/ucsur.webp"],
  "excerpt": "5 horas. 3 retos reales. Cero español.",
  "about": "<3 párrafos del cliente>",
  "highlights": [
    "Inglés real bajo presión, no de libro",
    "Experiencia resolviendo problemas de verdad",
    "Contacto directo con una startup, el sector público y el mundo corporativo",
    "Práctica para presentar y defender ideas ante un jurado"
  ],
  "partners": ["Universidad Científica del Sur"]
}
```

`about` lleva tres párrafos separados por `\n\n`:

1. "¿Qué pasa cuando tus alumnos tienen que resolver problemas reales frente a una startup estadounidense, el Ministerio de Educación y una gran empresa, todo en inglés? Pasa esto."
2. "Con el Club de Tecnología de la Universidad Científica del Sur convertimos un aula en un laboratorio de innovación. Cada invitado presentó en inglés un desafío real de su organización. Los equipos tuvieron que entenderlo, idear una solución tecnológica y defenderla ante un jurado, sumando puntos en cada reto."
3. "El resultado fue una jornada intensa donde los alumnos usaron el inglés para pensar, crear y convencer, como lo harán en su vida profesional. El equipo ganador fue premiado y destacado en las redes oficiales de la universidad."

`attendees` y `nps` no vinieron en el PDF: se dejan vacíos y la tarjeta no muestra esas cifras.
`startDate` y `dateLabel` tampoco vinieron. Se usa un mes estimado como provisional, para que el orden en `/eventos` funcione (ver Riesgos).

Entrada en `home.events.featured`:

```json
{ "event": "src/content/events/ideathon-ucsur.json", "tag": "Ideathon",
  "title": "Ideathon en inglés · UCSUR",
  "text": "5 horas, 3 retos reales y cero español: equipos de la Científica del Sur resolvieron desafíos de una startup, el sector público y una gran empresa.",
  "stats": [] }
```

### `events/ucsur.json` — evento reescrito

- `title`: "Taller de pitch en inglés rumbo al Hult Prize · Universidad Científica del Sur"
- `mode`: "Online"
- `place`: "Universidad Científica del Sur"
- `image`: "/images/events/pitch-poster.webp" (provisional). Se quita `ucsur.webp` de `gallery`.
- `attendees`: 60, `nps`: 80 (sin cambios)
- `excerpt`: "Un taller online para que los equipos de la Científica del Sur lleguen al Hult Prize con un pitch claro, seguro y en inglés."
- `about` (tres párrafos):
  1. "El Hult Prize es una de las competencias de emprendimiento social universitario más importantes del mundo, y se presenta en inglés."
  2. "Para que los estudiantes de la Universidad Científica del Sur llegaran listos, diseñamos un taller práctico online enfocado en lo que más pesa frente al jurado: comunicar una idea con claridad, seguridad y en inglés."
  3. "Los equipos estructuraron su pitch, lo presentaron frente al grupo y recibieron feedback en vivo de los profesores de Aprendly para pulir su mensaje antes de la competencia."
- `highlights`:
  - "Estructura de un pitch ganador en inglés"
  - "Práctica en equipos con feedback en vivo"
  - "Vocabulario clave para presentar proyectos e impacto social"
  - "Técnicas para responder preguntas del jurado con seguridad"

### Movie Club

- `events/movie-club.json`: `startDate` "2027-01-23T05:00:00.000Z", `dateLabel` "Sábado 23 de enero", `teaser` "… Inicia el 23 de enero."
- `courses/movie-club-aprendly.json`: los mismos cambios de fecha, donde aparezca el 16 de enero.

### Nosotros

- `hero.eyebrow`: "SOBRE NOSOTROS"
- `hero.title`: "Inglés real para metas reales."
- `hero.text`: "Diseñamos soluciones de inglés para profesionales que buscan crecer y para empresas que quieren potenciar el talento de sus equipos, a través de rutas personalizadas, programas a la medida y experiencias inmersivas que generan resultados reales."
- `about.eyebrow`: "QUIÉNES SOMOS"
- `about.title`: "Inglés con propósito, resultados con dirección."
- `about.text`: "Somos un hub de aprendizaje de inglés que combina clases en vivo, tecnología e inteligencia artificial para que cada persona avance con un plan claro. Acompañamos a profesionales que quieren crecer, a empresas que buscan potenciar a sus equipos y a instituciones que preparan a sus estudiantes para un mundo global."
- `about.mission.text`: "Impulsar el crecimiento de profesionales y empresas a través del inglés, con aprendizaje personalizado, práctica real y experiencias que abren nuevas oportunidades."
- `about.vision.text`: "Ser el hub de aprendizaje de inglés referente en Latinoamérica, reconocido por formar profesionales y equipos capaces de competir y destacar en un mundo global."
- `recognition.title`: "Finalistas de StartUp Perú 13G."
- `recognition.text`: "Con el acompañamiento de Hub UDEP, la incubadora de la Universidad de Piura, fuimos seleccionados como finalistas de StartUp Perú 2025, el programa del Ministerio de la Producción que impulsa a los emprendimientos innovadores con mayor potencial del país. Un respaldo que confirma nuestra apuesta por un inglés con propósito."
- `recognition.badgeTitle`: "StartUp Perú 13G"
- `recognition.badgeText`: "Finalistas · PRODUCE"
- `seo.description`: se alinea con el nuevo `about.text` ("hub de aprendizaje de inglés", en lugar de "academia peruana").

### Archivo nuevo en `public/`

| Archivo | Origen | Nota |
| --- | --- | --- |
| `images/logo-all-white.svg` | `images/logo-white.svg` | Isotipo, texto y burbuja en `#FFFFFF`. El texto "now" se recorta de la burbuja (máscara) para que se vea el fondo del footer. |

## Plan de implementación

1. Crear la rama `feat/mejoras-cliente` desde `staging` actualizado.
2. Textos de la portada: `pains`, `route.steps[0]` y `courses.description` en `home/index.json`. Prueba: `npm run dev`, abrir `/` y ver los textos nuevos.
3. Agregar `idealFor` al schema de `formats` en `tina/collections/home.ts` y mostrarlo en `FormatsReact.tsx`, con `tinaField`. Cargar los textos de las dos tarjetas. Prueba: se ve en `/` y se puede editar desde `/admin`.
4. Duraciones de los programas en los 5 JSON de `courses/`. Prueba: `/programas` y el detalle de cada programa muestran 5 o 3 meses, sin restos de "4 meses" (`grep -rn "4 meses" src/content` vacío).
5. Reescribir `events/ucsur.json` como el taller rumbo al Hult Prize.
6. Crear `events/ideathon-ucsur.json` y agregarlo a `home.events.featured`. Prueba: la tarjeta aparece en "Casos de éxito" de la portada, en `/eventos` y en `/empresas`, y su detalle carga en `/eventos/ideathon-ucsur`.
7. Movie Club al 23 de enero en el evento y en el curso.
8. Textos de Nosotros (`hero`, `about`, `recognition`, `seo`). Prueba: abrir `/nosotros`.
9. Crear `logo-all-white.svg` y usarlo en `FooterReact.tsx`. Prueba: el footer muestra el logo todo blanco, y el header de `/diagnostico-gratis` mantiene la burbuja magenta.
10. Reducir `agendaPage` (schema y JSON) a los campos que quedan, y reescribir `AgendaWizardReact.tsx` como una sola pantalla: calendario y "¡Listo!". Borrar el código de los pasos y quitar `prefill` de `useCalInline`. Prueba: `/agenda` muestra el calendario apenas carga y, al reservar, la pantalla de "¡Listo!".
11. Cambiar a `/agenda` la `url` de los CTA "Agenda tu asesoría…" (6 archivos de `src/content/`).
12. Agregar en `README.md` la sección "Preguntas del formulario de reserva en Cal.com" con celular, meta y nivel, y sus opciones.
13. `npm run build:local` sin errores. Commit por paso y PR contra `staging`.

## Criterios de aceptación

- [ ] `npm run build:local` termina sin errores.
- [ ] En `/`, los dolores 03 y 04 y el paso 01 de la ruta muestran los textos nuevos, palabra por palabra.
- [ ] En `/`, las tarjetas de Clases 1 a 1 y Programas especializados muestran etiqueta, título, descripción y la línea "Ideal si…" en cursiva. La de empresas no tiene esa línea.
- [ ] `idealFor` se puede editar desde `/admin` y, si queda vacío, no deja hueco en la tarjeta.
- [ ] Negocios, tecnología y viajes dicen "5 meses", e IELTS y Cambridge "3 meses", en la tarjeta, la ficha, los módulos y la compra.
- [ ] `grep -rn "4 meses" src/content` no devuelve resultados.
- [ ] "Ideathon en inglés · UCSUR" aparece entre los casos de éxito de la portada, y `/eventos/ideathon-ucsur` muestra los 3 párrafos y los 4 aprendizajes.
- [ ] El detalle del taller Hult Prize dice "Online", muestra NPS 80 y 60 asistentes, los 3 párrafos nuevos y los 4 puntos de "Lo que vivimos".
- [ ] Ninguna tarjeta del taller Hult Prize usa `ucsur.webp` como portada.
- [ ] El Movie Club dice "Sábado 23 de enero" en la portada, en `/eventos` y en su detalle, y el contador apunta a esa fecha.
- [ ] `/nosotros` muestra el hero, Quiénes somos, Misión, Visión y "Finalistas de StartUp Perú 13G" con los textos de este spec.
- [ ] El logo del footer es todo blanco en todas las páginas. El header de `/diagnostico-gratis` mantiene la burbuja magenta.
- [ ] `/agenda` muestra el calendario de Cal en la primera pantalla, sin pasos previos ni barra de progreso.
- [ ] Al completar una reserva en `/agenda` aparece "¡Listo! Tu asesoría está agendada".
- [ ] Los 6 CTA "Agenda tu asesoría…" llevan a `/agenda`. Los CTA "Diagnóstico gratis" siguen llevando a `/diagnostico-gratis`.
- [ ] No queda ninguna referencia a `AgendaSteps`, `stepLabel`, `goal`, `level` ni `contact` en `src/` ni en `tina/collections/agendaPage.ts`.
- [ ] `README.md` lista las preguntas que hay que configurar en Cal.com.

## Decisiones

- **Sí:** un solo spec para todas las observaciones. Lo decidió el usuario, aunque se propuso dividirlo en tres.
- **Sí:** definición rápida. El usuario pidió "asume el resto y guarda" después de aprobar el encabezado y el alcance. Las secciones de Modelo de datos, Plan, Criterios, Decisiones y Riesgos no se revisaron una por una.
- **Sí:** mantener el badge de IA y la foto de Miura. Lo decidió el usuario, aunque el cliente dudaba de los dos.
- **Sí:** fotos actuales como provisionales. Las definitivas ya se pidieron por WhatsApp y se cambian desde el panel.
- **Sí:** `ucsur.webp` pasa a la Ideathon. Según el cliente, esa foto es de la Científica del Sur y no del taller de pitch.
- **Sí:** eliminar el wizard de `/agenda` y pedir los datos en el formulario de Cal. Hay menos pasos antes de agendar, que es lo que busca el cliente, y Cal guarda los datos junto con la cita.
- **No:** mantener el wizard y solo redirigir el CTA de asesoría. Deja todos los pasos que el cliente quiere quitar.
- **No:** dejar el wizard oculto "por si acaso". CLAUDE.md no permite código muerto, y queda en el historial de git.
- **Sí:** solo los CTA "Agenda tu asesoría…" van a `/agenda`. Los de "Diagnóstico gratis" siguen en la landing de SPEC 01, que tiene su propia campaña.
- **Sí:** el campo `idealFor` es opcional. Así la tarjeta de empresas no lo necesita y no hay que inventar texto.
- **Sí:** crear `logo-all-white.svg` nosotros y no esperar el archivo de marca. Lo decidió el usuario. No se toca `logo-white.svg`, porque lo usa la landing.
- **No:** rehacer los módulos de los programas para 5 o 3 meses. Se cambia la duración que se anuncia, y el temario detallado queda para otro spec si el cliente lo pide.

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| Las preguntas de celular, meta y nivel no se configuran en Cal.com antes del despliegue, y se pierde esa información | La lista queda en `README.md` y en la descripción del PR. Avisar al cliente antes de hacer el merge. |
| El evento `bookingSuccessfulV2` no se dispara en algún navegador y no aparece "¡Listo!" | Cal igual confirma la reserva en su propia vista y por correo. El enlace de respaldo `fallbackLabel` se mantiene. |
| La Ideathon no tiene fecha, asistentes ni NPS, y la tarjeta queda incompleta o mal ordenada en `/eventos` | Pedir esos datos al cliente junto con las fotos. Mientras tanto se usa como `startDate` provisional el mes estimado y se anota en el PR. |
| El "now" calado del logo blanco no se lee en tamaño chico | Revisar el footer en mobile. Si no se lee, usar el "now" en `brand-ink` en lugar del calado. |
| Las fotos provisionales quedan publicadas sin que nadie las cambie | En el PR se listan los 3 eventos o secciones con foto provisional. |

## Lo que **no** entra en este spec

- Cambiar el badge de IA o la foto de Miura del hero.
- Fotos definitivas de la Ideathon, del Hult Prize y de StartUp Perú 13G.
- Configurar el formulario de reserva en el panel de Cal.com.
- Cambiar los CTA "Diagnóstico gratis" o la landing `/diagnostico-gratis`.
- Rehacer los módulos de los programas según la nueva duración.
- Limpiar los archivos "* 2.astro" que no están en git.
- Merge a `main` y despliegue.

Cada uno de esos puntos, si se hace, va en su propio spec.
