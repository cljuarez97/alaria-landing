# alaria-landing

Sitio de Alaria Clínica Estética. El nombre de la médica no debe aparecer en el sitio (decisión de la clínica). Astro estático multipágina con experiencia tipo app (ClientRouter + barra inferior en móvil) y PWA.

## Stack

- Astro 7 (`output` estático), `base: '/alaria-landing'`, `trailingSlash: 'always'`, `@astrojs/sitemap` (excluye `offline` y `404`).
- Tailwind CSS 4 vía `@tailwindcss/vite`. Tokens en `src/styles/global.css` (`@theme`): `wine`, `wine-deep`, `gold` (solo líneas/numerales grandes), `gold-ink` (texto dorado pequeño), `cream`, `card`, `paper`, `charcoal`, `muted`, `field`, `mist`, `line`, `danger`, `success`. Los colores por defecto de Tailwind están desactivados: usa solo tokens. Los contrastes calculados están documentados en la cabecera del CSS.
- Tipografía self-hosted (fontsource, subset latin, `@font-face` generado en `BaseLayout`): Playfair Display (solo ≥24px, itálica como acento; precargada) + Plus Jakarta Sans. Clases: `.t-display`, `.t-h2`, `.t-h3`, `.t-lead`, `.t-body`, `.t-eyebrow` (máx. 1 por sección), `.numeral`.
- Iconos: `lucide-static` (y los logos propios de `src/components/icons/`) importados con `?raw` en `src/components/icons/icons.ts` y pintados por `Icon.astro` (trazo 1.5, 20px). Para añadir uno, impórtalo en ese mapa. Sin JS de iconos.
- Imágenes: `<Picture>` de `astro:assets` (AVIF/WebP). Todas salen de `src/data/images.ts`.
- Tests: Vitest (`src/**/*.test.ts`). Type-check: `@astrojs/check` + TypeScript 6 (astro check no soporta TS 7).

## Estructura

- `src/data/content.ts`: TODO el texto del sitio. Los `[pendiente…]` se ven como `<mark class="pending">` vía `Rich.astro` solo en desarrollo; en producción no se publican (`isPublishable`).
- `src/data/ui.ts`: microcopy de interfaz (aria-labels, 404, offline, etiquetas de secciones).
- `src/data/images.ts`: mapa de imágenes de ambiente (`src/assets/ambient/`). Para reemplazar una, sobrescribe el archivo con el mismo nombre. Prompts en `docs/nano-banana-prompts.md`.
- `src/layouts/BaseLayout.astro`: head (SEO, canonical, OG, PWA, fuentes), skip link, `ClientRouter`, header, footer, barra inferior, botón de WhatsApp, foco al h1 tras navegar.
- `src/components/`: `SiteHeader` (nav ≥1024px), `BottomNav` (<1024px, `transition:persist`), `WhatsAppFab` (solo ≥1024px), `SiteFooter`, `TreatmentShowcase` (destacado + lista numerada con `transition:name`), `FramedPicture` (marco firma), `FaqList` (`<details>` animado), `BeforeAfter` (comparador con `input range`), `CtaBand`, `Rich`, `Icon`, `PwaHead`.
- `src/pages/`: `/`, `/tratamientos/`, `/tratamientos/[slug]/`, `/resultados/`, `/visitanos/`, `/agendar/` (calendario de horas libres + solicitud: `src/scripts/booking-page.ts`, `src/scripts/booking.ts`, `src/lib/appointments.ts`), `/privacidad/` (aviso de privacidad, borrador pendiente de revisión legal), `/offline/` (lo precachea `public/sw.js`), `404`.
- `src/lib/`: `url.ts` (`href()` respeta `BASE_URL`; úsalo en todo enlace interno), `pending.ts`, `transitions.ts` (animación de página).
- Reservas: `src/lib/appointments.ts` habla con dos backends. Con `PUBLIC_BOOKING_API` (p. ej. `https://app…/api/public/alaria`) y `PUBLIC_BOOKING_SERVICE` (id del servicio en Bichitech) en el entorno del build, usa la API de Bichitech y añade su origen a `connect-src`; sin ellas, el Apps Script. La web debe estar autorizada en Bichitech (panel de plataforma, «Webs autorizadas»).
- Turnstile (`src/lib/turnstile.ts`): con `PUBLIC_TURNSTILE_SITE_KEY` en el build, antes de pedir el código por WhatsApp se resuelve el desafío de Cloudflare (solo se ve si pide un clic) y el token va en `captcha`; la CSP admite `challenges.cloudflare.com` en `script-src` y `frame-src`. Bichitech lo exige cuando el servidor tiene `TURNSTILE_SECRET_KEY`. El dominio de la web debe estar en el widget de Cloudflare. Claves de prueba de Cloudflare: `1x00000000000000000000AA` pasa, `2x00000000000000000000AB` falla, `3x00000000000000000000FF` pide un clic.
- `apps-script/`: backend de citas en Google Apps Script (`Logic.gs` pura, probada por `src/lib/appointments-backend.test.ts`; `Code.gs` con los servicios de Google). No se despliega con el sitio: ver `docs/citas-google.md`. Si cambias algo aquí, hay que publicar una versión nueva en Apps Script.
- `public/`: favicons, manifest, `sw.js` (sube `VERSION` si cambias el precache), `bichitech-logo.webp`.

## Reglas

- Enlaces internos siempre con `href('/ruta/')`.
- Scripts de cliente se inicializan en `astro:page-load` (el ClientRouter no recarga la página) y deben ser idempotentes (`dataset.ready`).
- Animaciones solo con transform/opacity (excepción: `grid-template-rows` del FAQ y `clip-path` del comparador). Todo queda sin animación con `prefers-reduced-motion: reduce`.
- CSP: `src/lib/csp.mjs` la inyecta por `<meta>` al terminar el build, con los hashes de los scripts inline de todo el sitio (no usar `security.csp`: no soporta ClientRouter). Sin `onclick` ni otros manejadores inline. Un origen externo nuevo hay que añadirlo en `buildPolicy`.
- Sin doble borde, sin glassmorphism, sin franjas laterales `border-l`, sin emojis.

## Comandos

- `pnpm dev` — servidor de desarrollo (http://localhost:4321/alaria-landing/).
- `pnpm build` — build a `dist/`.
- `pnpm preview` — sirve `dist/` (Astro 7 lo deja en segundo plano; detenlo con `pnpm astro preview stop`).
- `pnpm test` — Vitest.
- `pnpm check` — `astro check` (debe quedar en 0 errores/warnings).

## Despliegue

GitHub Actions (`.github/workflows/deploy.yml`, `withastro/action`) publica en GitHub Pages en cada push a `main`: https://cljuarez97.github.io/alaria-landing/
Revisa `pnpm build`, `pnpm check` y `pnpm test` antes de hacer push.

## Pendientes conocidos

- Falta foto real del equipo: la sección de equipo usa `visitanos-consultorio` (foto real).
- Datos `[pendiente…]` en `content.ts` (datos médicos, enlace a Google, plazo de conservación de datos).
- Colegiado del médico responsable y licencia sanitaria MSPAS (pie de página), costo de la valoración y revisión legal del aviso de privacidad.
- `/resultados/` está fuera del menú y de Google hasta tener casos reales con consentimiento (`BeforeAfter` queda listo). Nunca usar imágenes de ejemplo como antes y después.
