// Desafío anti-bots de Cloudflare Turnstile antes de pedir el código por WhatsApp. Bichitech lo exige
// cuando el servidor tiene su clave secreta; la web lo activa con PUBLIC_TURNSTILE_SITE_KEY en el build.
// El widget solo se ve si Cloudflare necesita que la persona haga clic (appearance: interaction-only).

export const TURNSTILE_ORIGIN = 'https://challenges.cloudflare.com';
export const TURNSTILE_SCRIPT = `${TURNSTILE_ORIGIN}/turnstile/v0/api.js?render=explicit`;

/** Lo que usamos de `window.turnstile`. */
export type TurnstileApi = {
  render(container: HTMLElement, options: Record<string, unknown>): string | undefined;
  execute(container: HTMLElement): void;
  reset(widgetId: string): void;
};

type Options = {
  siteKey: string;
  container: HTMLElement;
  /** Carga el script de Cloudflare; en las pruebas se reemplaza. */
  load?: () => Promise<TurnstileApi>;
  /** Tiempo para que la persona resuelva el desafío si Cloudflare se lo pide. */
  timeoutMs?: number;
};

/**
 * Devuelve una función que entrega un token nuevo en cada llamada (cada token sirve una sola vez),
 * o null si el desafío falla, vence o Cloudflare no carga.
 */
export function createChallenge({ siteKey, container, load = loadTurnstile, timeoutMs = 120_000 }: Options) {
  let widget: string | undefined;
  let settle: ((token: string | null) => void) | null = null;
  const finish = (token: string | null) => {
    settle?.(token);
    settle = null;
  };

  return async function token(): Promise<string | null> {
    let api: TurnstileApi;
    try {
      api = await load();
    } catch {
      return null;
    }

    finish(null);
    const result = new Promise<string | null>((resolve) => {
      settle = resolve;
      setTimeout(() => finish(null), timeoutMs);
    });

    if (widget === undefined) {
      widget = api.render(container, {
        sitekey: siteKey,
        action: 'verify_phone',
        execution: 'execute',
        appearance: 'interaction-only',
        language: 'es',
        callback: (value: string) => finish(value),
        'error-callback': () => {
          finish(null);
          return true; // Ya lo manejamos: Cloudflare no lo reporta en la consola.
        },
        'expired-callback': () => finish(null),
        'timeout-callback': () => finish(null),
        // El contenedor va oculto: solo aparece mientras Cloudflare pide un clic.
        'before-interactive-callback': () => {
          container.hidden = false;
        },
        'after-interactive-callback': () => {
          container.hidden = true;
        },
      });
    } else {
      api.reset(widget);
    }
    api.execute(container);

    return result;
  };
}

let loading: Promise<TurnstileApi> | null = null;

/** Inserta el script una sola vez por documento, aunque el ClientRouter cambie de página. */
export function loadTurnstile(): Promise<TurnstileApi> {
  const existing = (window as unknown as { turnstile?: TurnstileApi }).turnstile;
  if (existing) return Promise.resolve(existing);
  loading ??= new Promise<TurnstileApi>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = TURNSTILE_SCRIPT;
    script.async = true;
    script.addEventListener('load', () => {
      const api = (window as unknown as { turnstile?: TurnstileApi }).turnstile;
      if (api) resolve(api);
      else reject(new Error('turnstile'));
    });
    script.addEventListener('error', () => {
      loading = null;
      reject(new Error('turnstile'));
    });
    document.head.append(script);
  });
  return loading;
}
