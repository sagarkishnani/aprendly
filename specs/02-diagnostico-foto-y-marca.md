# SPEC 02 — Foto, logo, mascotas y favicon en la landing de diagnóstico

> **Estado:** Aprobado
> **Depende de:** SPEC 01
> **Fecha:** 2026-12-22
> **Objetivo:** Cambiar el video del hero de `/diagnostico-gratis` por la foto de Miura (con el video reactivable desde el panel) y aplicar los assets nuevos de marca: el logo con el "now" visible, el astronauta y el cohete en el CTA final, y el favicon nuevo.

## Por qué existe este spec

Las invitaciones al evento del 15 de enero salen mañana, y la landing tiene que estar publicada con la foto de Miura.
El video definitivo se grabará cuando ella llegue a Perú, y el preliminar no debe mostrarse mientras tanto.
Además, marca pidió estas correcciones:

- Que se note el "now" del logo: la burbuja morada desaparece sobre el header morado.
- Astronauta a la izquierda y cohete a la derecha en el CTA final.
- Favicon nuevo.

Origen de los assets:

- Foto: `~/Downloads/miura-aprendly.jpeg` (1120×1600).
- Marca: `~/Downloads/Assets-20261222T045035Z-1-001.zip`.

## Alcance

**Entra:**

- Campos nuevos `hero.image` y `hero.imageAlt` en la colección `diagnosticoPage`.
- El hero muestra el video si `hero.video` tiene valor y la foto si está vacío.
- En modo foto, el hero pasa a 2 columnas en desktop (≥ `lg`): título, texto y CTA a la izquierda, y foto 4:5 a la derecha. En mobile se apila con la foto debajo del texto.
- `hero.video` queda en `""` en `src/content/diagnostico-page/index.json`. El mp4 y el póster siguen en `public/` para poder reactivarlos.
- La foto se convierte a `public/images/diagnostico-miura.webp`.
- `public/images/logo-white.svg` se reemplaza por `aprendly-logo-magenta.svg`, con la burbuja "now" en `#F43870`. Afecta al header de la landing y al footer de todo el sitio.
- `public/favicon.svg` se reemplaza por `favicon-aprendly.svg`. Se agrega `public/favicon.png` (96×96) como respaldo con `<link rel="icon" type="image/png">` en `BaseLayout.astro`.
- Astronauta (`public/images/astry-mascot.svg`) y cohete (`public/images/rocket-aprendly.webp`) en `FinalCtaReact.tsx`:
  - Astronauta abajo a la izquierda y cohete arriba a la derecha.
  - Decorativos (`alt=""`, `aria-hidden`).
  - Con `data-float`.
  - Ocultos por debajo de `md`.
- Actualizar en `README.md` la lista de archivos del despliegue manual para que incluya `dist/favicon.png`.
- Rama `feat/diagnostico-foto-y-marca`, que sale de `staging` actualizado. El PR va contra `staging`.

**Fuera de alcance (para otros specs):**

- El video final de Miura: cuando exista, se carga desde el panel en `hero.video`.
- Mover las mascotas o el cohete a otras secciones o páginas del sitio.
- Apple touch icon, `manifest.webmanifest` y otros tamaños de ícono.
- Rediseñar el header de navegación del resto del sitio.
- El merge de `staging` a `main` y el despliegue: los hace el usuario.

## Modelo de datos

Dos campos nuevos dentro de `hero`, en `tina/collections/diagnosticoPage.ts`:

```ts
hero: {
  // ...campos existentes (titleBefore, titleHighlight, titleAfter, text, video, poster, videoBadge, ctaLabel)
  image: image,      // "/images/diagnostico-miura.webp"
  imageAlt: string,  // "Miura, fundadora de Aprendly"
}
```

Cambios de valores en `src/content/diagnostico-page/index.json`:

- `hero.video`: `"/videos/diagnostico.mp4"` → `""`
- `hero.image`: `"/images/diagnostico-miura.webp"`
- `hero.imageAlt`: `"Miura, fundadora de Aprendly"`

Convención:

- Si `hero.video` tiene valor, el hero se ve como en SPEC 01 y se ignora `hero.image`.
- Si `hero.video` está vacío y `hero.image` tiene valor, se ve el hero de 2 columnas.
- Si los dos están vacíos, se ve el hero centrado sin medio.
- La descripción del campo `video` en Tina avisa: "Déjalo vacío para mostrar la foto".

Archivos nuevos o reemplazados en `public/`:

| Archivo | Origen | Nota |
| --- | --- | --- |
| `images/diagnostico-miura.webp` | `miura-aprendly.jpeg` | ≤ 150 KB, 1120 px de alto máximo |
| `images/logo-white.svg` | `aprendly-logo-magenta.svg` | reemplaza al actual |
| `images/astry-mascot.svg` | `astry-mascot (2).svg` | nombre sin espacios ni paréntesis |
| `images/rocket-aprendly.webp` | `rocket-aprendly.png` | con alfa, ≤ 80 KB, 800×800 |
| `favicon.svg` | `favicon-aprendly.svg` | reemplaza al actual |
| `favicon.png` | `favicon-aprendly.png` | 96×96 |

## Plan de implementación

1. Crear la rama `feat/diagnostico-foto-y-marca` desde `staging` actualizado.
2. Convertir y copiar los assets a `public/` según la tabla del modelo de datos. Verificación: cada archivo abre en el navegador y respeta el peso indicado.
3. Agregar `image` e `imageAlt` a `hero` en `tina/collections/diagnosticoPage.ts`. Actualizar la descripción de `video` y cargar los valores en `index.json`, con `video: ""`. Verificación: `npm run dev`, los campos aparecen en `/admin`.
4. Cambiar `HeroReact.tsx` para que elija entre video y foto según `hero.video`. En modo foto, armar el layout de 2 columnas (`lg`) con la foto 4:5, `object-cover`, esquinas redondeadas como el contenedor del video y `loading="eager"`. Verificación: con `video: ""` se ve la foto, y con la ruta del mp4 vuelve el video con su modal.
5. Agregar el astronauta y el cohete a `FinalCtaReact.tsx`. La sección pasa a `relative overflow-hidden`, el contenido queda por encima y las imágenes se ocultan por debajo de `md`. Verificación: en 1280 px no tapan el título ni el CTA, y en 375 px no aparecen.
6. Agregar `<link rel="icon" type="image/png" href="/favicon.png">` en `BaseLayout.astro`, debajo del link SVG. Verificación: la pestaña muestra el favicon nuevo.
7. Actualizar la lista de archivos del despliegue en `README.md` (agregar `dist/favicon.png`).
8. Commits en español con Conventional Commits y PR contra `staging`.

## Criterios de aceptación

- [ ] `npm run build:local` termina sin errores.
- [ ] Con `hero.video` vacío, `/diagnostico-gratis` muestra la foto de Miura y no hay ningún `<video>` en el HTML del hero.
- [ ] En 1280 px el hero tiene 2 columnas: texto y CTA a la izquierda, foto a la derecha.
- [ ] En 375 px la foto aparece debajo del texto y no hay scroll horizontal.
- [ ] La cara de Miura se ve completa (sin recortes de cabeza) en 375, 768 y 1280 px.
- [ ] Si se carga `/videos/diagnostico.mp4` en `hero.video` desde `/admin`, vuelven el video y su modal, sin tocar código.
- [ ] El CTA del hero sigue abriendo el popup de Cal.
- [ ] La foto `diagnostico-miura.webp` pesa ≤ 150 KB y el cohete `.webp` pesa ≤ 80 KB.
- [ ] En el header de la landing se ve la burbuja "now" en rosa `#F43870`.
- [ ] El footer de las demás páginas muestra el logo nuevo.
- [ ] En el CTA final, en ≥ 768 px, el astronauta está a la izquierda y el cohete a la derecha, y ninguno se superpone al título, al texto ni al botón.
- [ ] En < 768 px el astronauta y el cohete no se muestran.
- [ ] Con `prefers-reduced-motion: reduce` el astronauta y el cohete no flotan.
- [ ] La pestaña del navegador muestra el favicon nuevo (la "A" de cohete) y el HTML tiene los links `favicon.svg` y `favicon.png`.
- [ ] Ningún componente nuevo usa colores hex en clases.
- [ ] El `README.md` incluye `dist/favicon.png` en la lista de archivos a subir.

## Decisiones

- **Sí:** el video y la foto conviven, y manda `hero.video`. El video llega pronto y se activa desde el panel sin desarrollo.
- **No:** borrar el video del código. Obligaría a rehacerlo en unos días.
- **Sí:** hero de 2 columnas en modo foto. La foto es vertical y el contenedor 16:9 le cortaría la cabeza.
- **No:** foto recortada en 16:9 ni foto chica centrada. La primera recorta mal y la segunda deja mucho espacio vacío.
- **Sí:** reemplazar `logo-white.svg` y `favicon.svg` en todo el sitio. Son los assets oficiales nuevos de marca.
- **No:** archivos paralelos solo para la landing. Dejarían dos versiones de marca conviviendo.
- **Sí:** el astronauta y el cohete son decorativos y se ocultan en mobile. En pantallas chicas competirían con el CTA.
- **Sí:** cohete convertido a `.webp`. El PNG de 2000 px pesa 384 KB para un adorno.
- **Sí:** el astronauta queda como SVG. Escala sin pérdida y pesa 33 KB.
- **Sí:** rama desde `staging`. El usuario hace el merge a `main` después.
- **Definición rápida:** el usuario pidió asumir todas las secciones después del encabezado, sin revisarlas una por una. Revisar el spec completo antes de aprobarlo.

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| El favicon viejo queda en la caché del navegador y parece que no cambió. | Verificar en una ventana privada. Si hace falta, agregar `?v=2` al `href`. |
| La foto pesa mucho y empeora el LCP en mobile. | `.webp` ≤ 150 KB, con `width`/`height` explícitos y `loading="eager"`. |
| El astronauta tapa el CTA en anchos intermedios (768–1024 px). | Tamaño acotado por breakpoint y verificación en 768 px. |
| La burbuja rosa del logo nuevo baja el contraste en el footer oscuro. | `#F43870` sobre `brand-ink` supera 3:1, suficiente para un gráfico. Verificar a ojo. |
| El despliegue manual omite `favicon.png`. | El README lo agrega a la lista. |

## Lo que **no** entra en este spec

- El video final de Miura.
- Mascotas en otras secciones o páginas.
- Apple touch icon y manifest.
- Cambios en el header de navegación del sitio.
- Merge a `main` y despliegue.

Cada uno, si llega, va en su propio spec.
