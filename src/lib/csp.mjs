// CSP por <meta> (GitHub Pages no permite cabeceras). No se usa `security.csp` de Astro porque no
// soporta el ClientRouter: este no recarga el documento, así que la política de la primera página
// rige todas las siguientes. Por eso se calcula una sola política con los hashes de todo el sitio.
// .mjs y no .ts: lo importa astro.config.mjs.
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_RE = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
const EXECUTABLE_TYPE = /^(text\/javascript|application\/javascript|module)$/i;
const CHARSET_META = '<meta charset="utf-8">';
const TURNSTILE_ORIGIN = 'https://challenges.cloudflare.com';

/**
 * Hashes de los scripts inline ejecutables de un HTML. Los de datos (JSON-LD) no los bloquea la CSP.
 * @param {string} html
 * @returns {string[]}
 */
export function inlineScriptHashes(html) {
  const hashes = [];
  for (const [, attrs, body] of html.matchAll(SCRIPT_RE)) {
    if (/\ssrc\s*=/i.test(attrs)) continue;
    const type = attrs.match(/\stype\s*=\s*["']?([^"'\s>]+)/i)?.[1];
    if (type && !EXECUTABLE_TYPE.test(type)) continue;
    hashes.push(`'sha256-${createHash('sha256').update(body, 'utf8').digest('base64')}'`);
  }
  return hashes;
}

/**
 * Origen del script de analítica, si la página lo incluye.
 * @param {string} html
 * @returns {string | null}
 */
export function analyticsOrigin(html) {
  const tag = html.match(/<script\b[^>]*data-website-id[^>]*>/i)?.[0];
  const src = tag?.match(/\ssrc=["']([^"']+)["']/i)?.[1];
  return src ? new URL(src).origin : null;
}

/**
 * `style-src` lleva 'unsafe-inline': el sitio usa `style="--d:1"` y el ClientRouter inserta estilos.
 * `connect-src`: Apps Script responde desde script.google.com y redirige a script.googleusercontent.com.
 * `frame-ancestors` no se puede poner aquí: se ignora en <meta>.
 * Con Turnstile (verificación del teléfono), `script-src` y `frame-src` admiten a Cloudflare.
 * @param {string[]} hashes
 * @param {string | null} [analytics] origen de la analítica
 * @param {string[]} [connect] orígenes extra a los que la página puede llamar (API de reservas)
 * @param {boolean} [turnstile] si la página carga el desafío de Cloudflare Turnstile
 * @returns {string}
 */
export function buildPolicy(hashes, analytics = null, connect = [], turnstile = false) {
  const scripts = [...new Set(hashes)].sort();
  const extra = analytics ? [analytics] : [];
  const challenge = turnstile ? [TURNSTILE_ORIGIN] : [];
  return [
    "default-src 'self'",
    `script-src ${["'self'", ...scripts, ...extra, ...challenge].join(' ')}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    `connect-src ${["'self'", 'https://script.google.com', 'https://script.googleusercontent.com', ...connect, ...extra].join(' ')}`,
    `frame-src ${turnstile ? TURNSTILE_ORIGIN : "'none'"}`,
    "manifest-src 'self'",
    "worker-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ');
}

/**
 * Inserta la política justo tras el charset: una CSP por <meta> solo cubre lo que viene después.
 * @param {string} html
 * @param {string} policy
 * @returns {string}
 */
export function injectPolicy(html, policy) {
  if (!html.includes(CHARSET_META)) throw new Error(`CSP: no se encontró ${CHARSET_META} en el HTML`);
  return html.replace(CHARSET_META, () => `${CHARSET_META}<meta http-equiv="content-security-policy" content="${policy}">`);
}

/**
 * @param {{ connect?: string[], turnstile?: boolean }} [options] `connect`: orígenes extra para connect-src;
 *   `turnstile`: la web usa el desafío de Cloudflare
 * @returns {import('astro').AstroIntegration}
 */
export function cspIntegration({ connect = [], turnstile = false } = {}) {
  return {
    name: 'alaria-csp',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const entries = await readdir(root, { recursive: true });
        const files = entries.filter((f) => f.endsWith('.html')).map((f) => join(root, f));
        const pages = await Promise.all(files.map(async (file) => ({ file, html: await readFile(file, 'utf8') })));
        const analytics = pages.map(({ html }) => analyticsOrigin(html)).find(Boolean) ?? null;
        const policy = buildPolicy(pages.flatMap(({ html }) => inlineScriptHashes(html)), analytics, connect, turnstile);
        await Promise.all(pages.map(({ file, html }) => writeFile(file, injectPolicy(html, policy))));
        logger.info(`política aplicada a ${pages.length} páginas`);
      },
    },
  };
}
