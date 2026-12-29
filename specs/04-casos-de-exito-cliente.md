# SPEC 04 — Textos y galerías de los casos de éxito

> **Estado:** Aprobado
> **Depende de:** SPEC 03
> **Fecha:** 2026-12-29
> **Objetivo:** Reemplazar el contenido de los siete casos de éxito con los textos que envió el cliente, unificar en uno los dos eventos repetidos de la Científica del Sur y reordenar sus galerías con las fotos que ya están en el repo.

## Por qué existe este spec

El cliente envió por WhatsApp los textos finales y las fotos de siete eventos realizados:
Pasaporte Aprendly (UTP), Talento Digital & Tech Sin Fronteras (PUCP),
Aprendly Go Global (Innova ULima), Bootcamp Tech Solutions in English (Científica del Sur),
English Networking Night (Don Guto Coffee), Talento Imparable (AFP Integra) y
From Idea to Investment (Hult Prize, Científica del Sur).

Al compararlos con el sitio aparecieron tres problemas:

- `engineers.json` e `ideathon-ucsur.json` describen el mismo bootcamp de la Científica.
- `masterclass.webp`, que es la captura del pitch del Hult Prize, está en la galería de Talento Imparable.
- Las portadas no siguen el orden de fotos que eligió el cliente.

## Alcance

**Entra:**

- Reescribir `title`, `place`, `about`, `excerpt`, `highlights`, `partners`, `imageAlt`, `image` y `gallery` de siete eventos en `src/content/events/`:
  `pasaporte`, `conversatorio`, `go-global`, `ideathon-ucsur`, `english-cafe`, `talento` y `ucsur`.
- `about` lleva el texto del cliente tal cual, con las correcciones de redacción mínimas indicadas en el Modelo de datos.
- `excerpt` y `highlights` se reescriben a partir del texto nuevo, para que no lo contradigan.
- Unificar el bootcamp de la Científica en `ideathon-ucsur.json` y **borrar `engineers.json`**.
- Fechas: el Hult Prize pasa a febrero de 2026 (13 de febrero, según el afiche).
- Portada (`src/content/home/index.json` → `events.featured`): se actualizan `tag`, `title`, `text` y `stats` de las tarjetas que cambian, y se quita la de `engineers.json`.
- La ortografía del local es "Don Guto" en todo el sitio.

**Fuera de alcance:**

- Fotos nuevas. Solo se usan las que ya están en `public/images/events/`. La foto de la chica con el banner de Don Guto no está en el repo y se agrega desde el panel si llega.
- Borrar los archivos de imagen que quedan sin uso (`masterclass.webp`, `td-2.webp`, `ucsur.webp`, `coffee-1.webp`).
- Los eventos que el cliente no mencionó: `oportunidades`, `tech` y `movie-club`.
- Cambios en el schema de `event` o en los componentes, salvo el encuadre de la foto principal del detalle (ver Decisiones).
- El merge a `main` y el despliegue.

## Modelo de datos

No se introducen estructuras nuevas: se usan los campos existentes de la colección `event` (`tina/collections/event.ts`).
Los campos que no se mencionan quedan igual.

### `pasaporte.json`

- `title` / `imageAlt`: "Pasaporte Aprendly · UTP"
- `image`: `/images/events/pasaporte-panel.webp`
- `gallery`: `pasaporte-panel`, `utp-audiencia`, `utp-escenario`, `pasaporte-grupo`
- `excerpt`: "Jóvenes profesionales descubren rutas concretas hacia becas internacionales, empleos remotos y una marca personal con proyección global."
- `about` (4 párrafos):
  1. "Pasaporte Aprendly reunió a jóvenes profesionales que quieren llevar sus carreras más allá del Perú."
  2. "En el panel \"Oportunidades sin Fronteras\", especialistas del sector tech en Estados Unidos y del equipo Aprendly compartieron rutas concretas para acceder a becas internacionales y empleos remotos, y para construir una marca personal con proyección global."
  3. "En el conversatorio \"Talento que Recluta Talento\" se habló de cómo prepararse para entrevistas internacionales, de los mitos sobre salarios y de cómo destacar las habilidades en perfiles tech. Los asistentes se llevaron consejos prácticos para mejorar su CV y su pitch personal, y metas claras para dar el primer paso."
  4. "El evento contó con el apoyo de LEAD UTP y GiraLab."
- `highlights`:
  - "Panel \"Oportunidades sin Fronteras\" con especialistas tech de Estados Unidos"
  - "Conversatorio \"Talento que Recluta Talento\""
  - "Consejos prácticos para mejorar el CV y el pitch personal"
- `partners`: "UTP", "LEAD UTP", "GiraLab" (se quita "Emprende Ninja" y "LEAD" pasa a "LEAD UTP")
- `attendees` 132, `registered` 205 y `nps` 70 no cambian.

### `conversatorio.json`

- `title` / `imageAlt`: "Talento Digital & Tech Sin Fronteras · PUCP"
- `place`: "Pontificia Universidad Católica del Perú"
- `image`: `/images/events/td-3.webp` (foto grupal en el exterior)
- `gallery`: `td-3`, `td-4`, `conversatorio`, `talento-digital`, `td-1` (se quita `td-2`, que repite `conversatorio`)
- `excerpt`: "Más de 150 personas en la PUCP aprenden a llevar su perfil de LinkedIn, sus entrevistas técnicas y sus postulaciones a becas a un nivel global."
- `about` (2 párrafos):
  1. "Talento Digital & Tech Sin Fronteras reunió en la PUCP a más de 150 personas interesadas en oportunidades laborales y educativas globales. A lo largo de la jornada, especialistas en tecnología, reclutamiento, becas y emprendimiento compartieron claves para tener un perfil de LinkedIn con alcance global, preparar entrevistas técnicas y postular a becas internacionales."
  2. "El evento contó con panelistas y talleristas de Pronabec, Webflow, Warmi Ventures, Laboral.AI, GiraLab y Lead UPN, además de especialistas con experiencia internacional en desarrollo y reclutamiento bilingüe."
- `highlights`:
  - "Perfil de LinkedIn con alcance global"
  - "Preparación para entrevistas técnicas"
  - "Cómo postular a becas internacionales"
  - "Panelistas de Pronabec, Webflow, Warmi Ventures y más"
- `partners`: "Pronabec", "Webflow", "Warmi Ventures", "Laboral.AI", "GiraLab", "Lead UPN" (se quitan "Universidad Católica" y "Equipu")
- `attendees`: 146 → 150

### `go-global.json`

- `title` / `imageAlt`: "Aprendly Go Global · Innova ULima"
- `place`: "Universidad de Lima · Innova ULima"
- `gallery`: `go-global`, `gg-1`, `go-global-taller`, `gg-3`, `gg-2` (portada `go-global.webp` sin cambios)
- `excerpt`: "Un día entero en inglés resolviendo casos empresariales de innovación, marketing, producto y tecnología, con retos de Webflow Perú y Friends of Figma Perú."
- `about` (3 párrafos):
  1. "En Aprendly Go Global, realizado en la Universidad de Lima, los participantes practicaron inglés durante toda la jornada mientras trabajaban en equipo para resolver casos empresariales y simulaciones laborales de innovación, marketing, producto y tecnología."
  2. "Webflow Perú y Friends of Figma Perú presentaron sus herramientas y plantearon problemáticas reales en inglés. Con ese material, los asistentes crearon soluciones innovadoras y usaron el idioma en un contexto profesional auténtico."
  3. "Los participantes se sumergieron en cada reto, se animaron a equivocarse, corregir y volver a intentarlo. La experiencia confirmó que los profesionales buscan aprender inglés con experiencias reales, aplicadas a su día a día."
- `highlights`:
  - "Casos empresariales y simulaciones laborales en inglés"
  - "Retos reales de Webflow Perú y Friends of Figma Perú"
  - "Espacio para equivocarse, corregir y volver a intentarlo"
- `partners`: "Innova ULima", "Webflow Perú", "Friends of Figma Perú"

### `ideathon-ucsur.json` (absorbe a `engineers.json`)

- `title` / `imageAlt`: "Bootcamp Tech Solutions in English · Universidad Científica del Sur"
- `kicker`: "Bootcamp"
- `category`: "Bootcamps"
- `place`: "Universidad Científica del Sur · Facultad de Ingeniería"
- `dateLabel`: "Mar 2026" (`startDate` no cambia)
- `image`: `/images/events/efe-3.webp`
- `gallery`: `efe-3`, `efe-4`, `efe-1`, `efe-5`, `efe-2` (`efe-3` es la misma foto que `ucsur.webp`, a 1600 px en lugar de 626 px)
- `excerpt`: "Estudiantes de ingeniería resuelven en inglés retos reales de innovación tecnológica planteados por el sector público, una startup y el mundo corporativo."
- `about` (3 párrafos):
  1. "Junto con la Universidad Científica del Sur, en Aprendly desarrollamos un bootcamp presencial para estudiantes de ingeniería. Durante la jornada resolvieron retos reales de innovación tecnológica usando el inglés como herramienta principal."
  2. "Representantes del sector público, de una startup y del mundo corporativo, entre ellos César Valencia del Minedu y Luis Vera de Valere, plantearon problemáticas reales de sus organizaciones. A partir de ellas, los estudiantes trabajaron en equipo, diseñaron soluciones tecnológicas y las presentaron en inglés ante un jurado experto. Al cierre de la jornada se premió a los equipos con las propuestas más creativas y la mejor comunicación de sus ideas en inglés."
  3. "Diseñamos experiencias que fortalecen el trabajo en equipo, la resolución de problemas, la innovación y el uso del inglés en contextos reales, tal como lo exige el mundo profesional."
- `highlights`:
  - "Retos reales del Minedu, Valere y una startup"
  - "Soluciones tecnológicas diseñadas en equipo"
  - "Presentación en inglés ante un jurado experto"
  - "Premio a las propuestas más creativas y mejor comunicadas"
- `partners`: "Universidad Científica del Sur"
- `attendees`: 35 y `nps`: 83, tomados de `engineers.json`

### `english-cafe.json`

- `title` / `imageAlt`: "English Networking Night · Don Guto Coffee"
- `kicker`: "Networking"
- `place`: "Don Guto Coffee, Lima"
- `gallery`: `english-cafe`, `coffee-2`, `coffee-3` (se quita `coffee-1`, que repite `english-cafe`; portada sin cambios)
- `excerpt`: "Una noche para conectar y practicar inglés sin presión, cada quien desde su nivel, con un panel sobre oportunidades internacionales."
- `about` (3 párrafos):
  1. "En el English Networking Night reunimos en Don Guto Coffee a personas con ganas de conectar y practicar inglés en un ambiente relajado, sin presión y sin buscar la perfección. Fue una noche de conversaciones sinceras, networking y aprendizaje real, con cada persona hablando inglés desde su nivel."
  2. "La noche incluyó un panel sobre oportunidades internacionales a cargo de Genesis Hernandez, que dejó a todos inspirados."
  3. "En Aprendly creemos que la innovación también está en las experiencias que diseñamos. Por eso creamos espacios donde las personas practican, se equivocan, lo vuelven a intentar y crecen sin miedo."
- `highlights`:
  - "Conversación en inglés sin presión, desde tu nivel"
  - "Panel sobre oportunidades internacionales con Genesis Hernandez"
  - "Networking en un ambiente relajado"
- `partners`: "Don Guto Coffee"

### `talento.json`

- `place`: "Universidad Privada de Tacna · Zoom"
- `image`: `/images/events/ti-1.webp` (banner del programa)
- `gallery`: `ti-1`, `ti-2`, `talento` (se quita `masterclass`, que es del Hult Prize)
- `excerpt`: "Siete sesiones con estudiantes de últimos ciclos de la Universidad Privada de Tacna para construir un perfil global y competir a nivel internacional."
- `about` (3 párrafos):
  1. "Junto con AFP Integra, como parte de su Programa Talento Imparable, en Aprendly desarrollamos un taller para preparar a universitarios de últimos ciclos a identificar y aprovechar oportunidades profesionales en el Perú y en otros mercados."
  2. "Durante siete sesiones con estudiantes de la Universidad Privada de Tacna, los ayudamos a construir un perfil global que les permita competir a nivel internacional. Trabajamos cómo encontrar oportunidades en el extranjero, cómo armar un CV y un perfil de LinkedIn profesional en inglés y español, y cómo enfrentar entrevistas en ambos idiomas, con un simulacro guiado por un reclutador senior. También tuvimos una sesión de finanzas personales para manejar bien los primeros ingresos."
  3. "Más que enseñar herramientas, buscamos que los jóvenes descubran todas las posibilidades que tienen y la confianza para ir por ellas."
- `highlights`:
  - "7 sesiones 100% prácticas dirigidas por expertos"
  - "CV y perfil de LinkedIn en inglés y español"
  - "Simulacro de entrevista guiado por un reclutador senior"
  - "Sesión de finanzas personales para los primeros ingresos"

### `ucsur.json`

- `title` / `imageAlt`: "From Idea to Investment: Pitching in English · Hult Prize Científica del Sur"
- `startDate`: "2026-02-13T05:00:00.000Z"
- `dateLabel`: "Feb 2026"
- `gallery`: `pitch-poster`, `pitch-teams` (portada sin cambios)
- `excerpt`: "Un taller para que los equipos emprendedores aprendan a estructurar un pitch en inglés que conecte con inversores."
- `about` (2 párrafos):
  1. "Brindamos un taller para que los equipos emprendedores aprendieran a estructurar un pitch en inglés que conecte con inversores. Compartimos tips clave, los errores más comunes y estrategias concretas para presentar una idea con claridad y seguridad frente a un jurado internacional."
  2. "Creemos que el idioma no debe ser una barrera para llevar una gran idea al siguiente nivel. Por eso nos enorgullece acompañar a emprendedores y estudiantes a alcanzar sus objetivos con el inglés."
- `highlights`:
  - "Cómo estructurar un pitch en inglés que conecte con inversores"
  - "Tips clave y los errores más comunes"
  - "Estrategias para presentar con claridad ante un jurado internacional"

### `home.events.featured`

| `event` | `tag` | `title` | `text` | `stats` |
| --- | --- | --- | --- | --- |
| `ideathon-ucsur.json` | Bootcamp | Tech Solutions in English · UCSUR | Estudiantes de ingeniería resolvieron en inglés retos reales del Minedu, Valere y una startup, y los presentaron ante un jurado. | "35 participantes", "+83 NPS" |
| `go-global.json` | (igual) | Aprendly Go Global · Innova ULima | Equipos resuelven en inglés casos de innovación, marketing, producto y tecnología, con retos de Webflow Perú y Friends of Figma Perú. | (igual) |
| `talento.json` | Programa | Talento Imparable · AFP Integra x UPT | Siete sesiones con AFP Integra para que estudiantes de la UPT construyan un perfil global: CV, LinkedIn y entrevistas en inglés y español. | (igual) |
| `pasaporte.json` | (igual) | (igual) | Jóvenes profesionales conocieron rutas concretas hacia becas internacionales, empleos remotos y una marca personal global. | (igual) |
| `english-cafe.json` | Networking | English Networking Night · Don Guto | Una noche para conectar y practicar inglés sin presión, con un panel sobre oportunidades internacionales. | (igual) |

La entrada de `engineers.json` se elimina. La de `oportunidades.json` y el orden de las demás no cambian.

## Plan de implementación

Rama: `feat/casos-de-exito-cliente`, desde `staging` actualizado.

1. Unificar el bootcamp: reescribir `ideathon-ucsur.json`, quitar la entrada de `engineers.json` de `home.events.featured` y actualizar la del bootcamp; borrar `engineers.json`. Correr `npm run build:local`. Commit: `feat(eventos): unifica el bootcamp de la Científica del Sur`.
2. Reescribir `pasaporte.json`, `conversatorio.json` y `go-global.json`, y sus tarjetas en la portada. Commit: `feat(eventos): actualiza los textos de UTP, PUCP e Innova ULima`.
3. Reescribir `english-cafe.json`, `talento.json` y `ucsur.json`, y sus tarjetas en la portada. Commit: `feat(eventos): actualiza los textos de Don Guto, AFP Integra y Hult Prize`.
4. Buscar con `grep` restos de "Don Gutto", "Coffee Talk", "English for Engineers", "Emprende Ninja", "Equipu" y "engineers" en `src/`. Correr `npm run build:local` y revisar en `npm run dev` las páginas `/eventos`, cada `/eventos/<slug>` y la portada.

## Criterios de aceptación

- [ ] `src/content/events/engineers.json` no existe y `npm run build:local` termina sin errores.
- [ ] `/eventos/engineers` no se genera en `dist/`.
- [ ] `grep -rn "Don Gutto\|Coffee Talk\|English for Engineers\|Emprende Ninja\|Equipu\|events/engineers" src/ --exclude-dir=empresas-page` no devuelve resultados.
- [ ] `grep -rn "masterclass.webp" src/content/events/talento.json` no devuelve resultados.
- [ ] Los siete eventos tienen `about` con el texto del cliente y el número de párrafos indicado en el Modelo de datos.
- [ ] La portada y la primera foto de la galería de cada evento coinciden con las del Modelo de datos.
- [ ] Toda ruta de `image` y `gallery` de los siete eventos existe en `public/images/events/`.
- [ ] La portada muestra seis casos de éxito y ninguno apunta a `engineers.json`.
- [ ] `ucsur.json` tiene `startDate` 2026-02-13 y en `/eventos` aparece antes del bootcamp de marzo.
- [ ] El bootcamp aparece en `/eventos` con el filtro "Bootcamps".

## Decisiones

| Decisión | Alternativa descartada | Por qué |
| --- | --- | --- |
| Unificar el bootcamp en `ideathon-ucsur.json` y borrar `engineers.json` | Mantener los dos eventos | Son el mismo bootcamp: las fotos `efe-*` son las de la captura del cliente. El slug `ideathon-ucsur` ya está enlazado en la portada. |
| Llevar a `ideathon-ucsur.json` los 35 asistentes y el NPS 83 de `engineers.json` | Dejarlo sin cifras | Son los datos del mismo evento y la tarjeta queda con cifras como las demás. |
| Usar los nombres del cliente como títulos | Mantener los títulos actuales | El cliente los nombra así en sus redes; los títulos actuales eran provisionales. |
| Reescribir `excerpt` y `highlights` a partir del texto nuevo | Dejarlos como están | Los actuales contradicen el texto nuevo (por ejemplo, "Más de 100 participantes de todo el Perú" en Talento). |
| `attendees` 150 en la PUCP | Mantener 146 | El cliente dice "más de 150". |
| Reordenar las galerías solo con las fotos del repo | Esperar los originales | Ya están casi todas; la que falta se agrega desde el panel. |
| Mantener "English for Engineers" y "Coffee Talks" en `empresas-page` | Renombrarlos como los eventos nuevos | En Empresas son nombres de formatos que se ofrecen, no de eventos realizados. |
| La foto principal del detalle de evento se recorta desde el 30% superior (`object-[center_30%]` en `EventDetailReact.tsx`) | Recorte centrado o un campo de punto focal por evento | La franja es de unos 2,4:1 y con el recorte centrado se cortaban las cabezas en las fotos casi cuadradas. Un punto focal por evento cambia el schema y queda para otro spec. |
| No borrar las imágenes que quedan sin uso | Borrarlas en este spec | No afectan el build y pueden servir más adelante. |
| Definición rápida | Revisar las secciones una por una | A pedido del usuario, las secciones posteriores al encabezado se escribieron sin revisión intermedia. Se revisan sobre este borrador. |

## Riesgos

- **150 contra "más de 150".** Si la tarjeta muestra la cifra exacta ("150 asistentes"), queda por debajo de lo que dice el texto. Si el cliente tiene la cifra real, se cambia desde el panel.
- **Enlaces externos a `/eventos/engineers`.** Si alguien compartió ese enlace, ahora da 404. No hay redirecciones configuradas en el sitio estático.
- **TinaCloud.** Borrar un documento cambia el índice de la rama. Hay que reindexar `staging` en TinaCloud después del push, o el build de producción puede fallar.
- **Fechas estimadas.** `startDate` del bootcamp (marzo de 2026) sigue siendo provisional. Si el cliente da la fecha real, cambia el orden en `/eventos`.
