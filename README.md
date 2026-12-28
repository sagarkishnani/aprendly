# Aprendly

Academia de inglés online en vivo: cursos grupales, clases 1 a 1 y preparación de exámenes internacionales.

Sitio estático construido con **Astro 5** (islas de **React 19**) y **TinaCMS 2**
como CMS sobre git: el contenido son archivos versionados en `src/content/`, así
que cada edición desde el panel es un commit.

## Requisitos

- Node 20 o superior

## Empezar

```bash
cp .env.example .env     # deja TINA_CLIENT_ID/TOKEN vacíos para modo local
npm install
npm run dev              # sitio en :4321 y panel del CMS en /admin
```

| Comando | Qué hace |
|---------|----------|
| `npm run dev` | TinaCMS + Astro juntos (el panel necesita ambos) |
| `npm run build` | `tinacms build` y luego `astro build` → `dist/` |
| `npm run build:local` | Build sin credenciales de TinaCloud, para verificar |
| `npm run preview` | Sirve el build de producción |
| `npm run typecheck` | `tsc --noEmit` — va **después** de un build |
| `npm run check:standard` | Audita `dist/` contra el Estándar de desarrollo web |

### Antes de mergear a `main`

```bash
npm run build          # de producción: build:local infla el peso del JS
npm run typecheck
npm run check:standard
```

`check:standard` revisa secretos en el build, `.env` versionado, el SEO
obligatorio y los presupuestos de peso. **Los errores bloquean**; los avisos se
revisan. El aviso de `og:image` es esperado hasta que subas una imagen de
1200×630 desde el panel.

Lo mismo corre solo en GitHub: en cada PR hacia `main` (¿se puede mergear?) y en
cada push a `main` (¿se puede desplegar?). Ver `.github/workflows/estandar.yml`.

## Estructura

```
src/
  components/     # una pareja Componente.astro + ComponenteReact.tsx por sección
  content/        # el contenido editable (JSON/MDX) — esto es lo que edita el CMS
  layouts/        # BaseLayout.astro: <head>, header, footer, SEO
  pages/          # una ruta por archivo
  styles/         # global.css (Tailwind + clases reutilizables)
  utils/          # helpers de i18n, media y formularios
tina/
  config.ts       # schema del CMS (índice de colecciones)
  collections/    # una colección por archivo
public/           # assets servidos tal cual
```

## Editar contenido

Con `npm run dev` corriendo, entra a `/admin`. Cada cambio guardado escribe el
archivo correspondiente en `src/content/` y queda como commit en la rama activa.

## Formularios

Los formularios se definen desde el CMS (colección *Formularios Dinámicos*), no
en el código. El envío va a `public/send-email.php`, que necesita PHP con
PHPMailer en el servidor y un `site-config.php` con los secretos SMTP
(plantilla en `public/config.example.php`). En local, sin ese archivo, el envío
responde error: el resto del sitio funciona igual.

## Despliegue manual de la landing

Mientras el resto del rediseño no sale, solo se publica la landing
`/diagnostico-gratis` (contenido en la colección *Landing · Diagnóstico gratis*).
Se sube a mano al hosting (cPanel/Apache, por FTP o el administrador de
archivos) sin tocar el sitio que ya vive en la raíz.

1. Compila desde la rama que tiene la colección `diagnosticoPage`:

   ```bash
   npm run build:local
   ```

   Si usas `npm run build` con TinaCloud, `TINA_BRANCH` tiene que apuntar a esa
   misma rama.

2. Sube a la raíz pública del dominio, respetando las rutas:

   | Desde `dist/` | Qué es |
   |---|---|
   | `diagnostico-gratis/` | La página |
   | `_astro/` | CSS y JS compilados |
   | `images/` | Logo, logos, testimonios, foto, mascotas, póster e imagen de la landing |
   | `videos/` | Video del hero (solo si `hero.video` tiene valor) |
   | `favicon.svg` | Favicon |
   | `favicon.png` | Favicon de respaldo |

3. **No** subas nada más: ni el resto de páginas (`index.html`, `cursos/`,
   `blog/`, `404.html`…), ni `admin/`, `sitemap-*.xml`, `robots.txt`,
   `send-email.php`, `woo-api.php`, `config.example.php`, `form-config.json`,
   `search-index.json`, `phpmailer/`, `data/` o `uploads/`. El sitemap listaría páginas que todavía no existen en el servidor.

4. Abre `https://aprendlynow.com/diagnostico-gratis` y prueba un CTA: tiene que
   abrir el popup de Cal.com.

Para cambiar el video preliminar, sube el nuevo `.mp4` a `public/videos/` y
actualiza la ruta desde el panel; luego repite los pasos 1 y 2 (basta con
`diagnostico-gratis/` y `videos/`).

## Preguntas del formulario de reserva en Cal.com

`/agenda` muestra directamente el calendario de Cal (`miura-aprendly-5mr7wg/15min`).
Los datos de la persona se piden en el formulario de reserva de Cal, no en el sitio.
Cal ya pide nombre y correo. Estas preguntas se crean a mano en el panel de Cal.com, en el evento de 15 minutos, dentro de **Avanzado → Preguntas de reserva**:

| Pregunta | Tipo | Obligatoria | Opciones |
| --- | --- | --- | --- |
| Celular / WhatsApp | Teléfono | Sí | — |
| ¿Para qué necesitas el inglés? | Selección única | Sí | Para mi trabajo · Para viajar · Para un examen (IELTS o Cambridge) · Para conversar con confianza |
| ¿Cómo describirías tu inglés hoy? | Selección única | Sí | A1 (Empiezo desde cero) · A2 (Básico) · B1 (Intermedio) · B2+ (Avanzado) |

Si estas preguntas no existen, la reserva funciona igual, pero sin celular, meta ni nivel.

## Flujo de trabajo

Ramas desde `staging`: `feat/`, `fix/`, `chore/` + descripción corta en
minúsculas y con guiones. Commits en formato Conventional Commits
(`feat: agrega formulario de contacto`). Detalle completo en `CLAUDE.md`.
