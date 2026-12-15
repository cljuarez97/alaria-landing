import { describe, expect, it, vi } from 'vitest';
import { createChallenge, type TurnstileApi } from './turnstile';

type Callbacks = Record<string, (value?: string) => unknown>;

/** Turnstile de mentira: guarda las opciones y responde cuando la prueba lo indica. */
function fakeTurnstile() {
  let callbacks: Callbacks = {};
  const api = {
    render: vi.fn((_container: HTMLElement, options: Record<string, unknown>) => {
      callbacks = options as Callbacks;
      return 'widget-1';
    }),
    execute: vi.fn(),
    reset: vi.fn(),
  } satisfies TurnstileApi;
  return { api, options: () => callbacks as Record<string, unknown>, solve: (token: string) => callbacks.callback(token), fail: () => callbacks['error-callback']() };
}

const container = { hidden: true } as HTMLElement;

describe('createChallenge', () => {
  it('renderiza una vez, sin auto-ejecutar, y entrega el token', async () => {
    const t = fakeTurnstile();
    const token = createChallenge({ siteKey: 'clave', container, load: async () => t.api });

    const first = token();
    await vi.waitFor(() => expect(t.api.execute).toHaveBeenCalledTimes(1));
    expect(t.options()).toMatchObject({ sitekey: 'clave', action: 'verify_phone', execution: 'execute', appearance: 'interaction-only' });
    t.solve('token-1');
    expect(await first).toBe('token-1');

    const second = token();
    await vi.waitFor(() => expect(t.api.execute).toHaveBeenCalledTimes(2));
    t.solve('token-2');
    expect(await second).toBe('token-2');
    expect(t.api.render).toHaveBeenCalledTimes(1);
    expect(t.api.reset).toHaveBeenCalledWith('widget-1');
  });

  it('muestra el contenedor solo mientras Cloudflare pide un clic', async () => {
    const t = fakeTurnstile();
    const box = { hidden: true } as HTMLElement;
    const token = createChallenge({ siteKey: 'clave', container: box, load: async () => t.api });
    const pending = token();
    await vi.waitFor(() => expect(t.api.execute).toHaveBeenCalled());
    const options = t.options() as Record<string, () => void>;
    options['before-interactive-callback']();
    expect(box.hidden).toBe(false);
    options['after-interactive-callback']();
    expect(box.hidden).toBe(true);
    t.solve('token');
    expect(await pending).toBe('token');
  });

  it('devuelve null si el desafío falla', async () => {
    const t = fakeTurnstile();
    const token = createChallenge({ siteKey: 'clave', container, load: async () => t.api });
    const pending = token();
    await vi.waitFor(() => expect(t.api.execute).toHaveBeenCalled());
    expect(t.fail()).toBe(true);
    expect(await pending).toBeNull();
  });

  it('devuelve null si Cloudflare no carga', async () => {
    const token = createChallenge({ siteKey: 'clave', container, load: async () => Promise.reject(new Error('red')) });
    expect(await token()).toBeNull();
  });

  it('devuelve null si nadie resuelve el desafío a tiempo', async () => {
    vi.useFakeTimers();
    const t = fakeTurnstile();
    const token = createChallenge({ siteKey: 'clave', container, load: async () => t.api, timeoutMs: 1000 });
    const pending = token();
    await vi.advanceTimersByTimeAsync(1000);
    expect(await pending).toBeNull();
    vi.useRealTimers();
  });
});
