// Página /agendar/: calendario de horas libres y formulario de solicitud.
import {
  confirmCode,
  fetchAvailability,
  formatDate,
  formatMonth,
  formatTime,
  monthCells,
  monthsWithSlots,
  padCells,
  requestAppointment,
  requestCode,
  slotStart,
  type AppointmentRequest,
  type Availability,
  type Backend,
  type RequestResult,
} from '../lib/appointments';
import { track } from '../lib/analytics';
import { createChallenge } from '../lib/turnstile';
import { whatsappUrl } from '../lib/url';
import { isBot, normalizePhone, validateBooking, type BookingFields, type FieldError } from './booking';

type Messages = {
  backend: Backend;
  validation: Record<FieldError['code'] | 'slot', string>;
  submit: string;
  sending: string;
  error: string;
  slotTaken: string;
  rateLimited: string;
  offline: string;
  verify: { sent: string; submit: string; checking: string; resent: string; wrong: string; format: string; sendFailed: string; human: string };
  turnstileSiteKey: string;
  loading: string;
  loadError: string;
  empty: string;
  whatsapp: string;
  whatsappMessage: string;
  contactEmail: string;
  contactPhone: string;
};

const VALIDATED = ['name', 'phone', 'email'] as const;

function setup(form: HTMLFormElement) {
  if (form.dataset.ready) return;
  form.dataset.ready = 'true';

  const msg = JSON.parse(form.dataset.messages ?? '{}') as Messages;
  const q = <T extends HTMLElement>(selector: string) => form.querySelector<T>(selector)!;
  const picker = q('[data-picker]');
  const monthLabel = q('[data-month-label]');
  const prev = q<HTMLButtonElement>('[data-month-prev]');
  const next = q<HTMLButtonElement>('[data-month-next]');
  const daysBox = q('[data-days]');
  const timeSet = q<HTMLFieldSetElement>('[data-time-set]');
  const timesBox = q('[data-times]');
  const summary = q('[data-summary]');
  const slotError = q('#slot-error');
  const timeError = q('#time-error');
  const live = q('[data-picker-live]');
  const retry = q<HTMLButtonElement>('[data-retry]');
  const button = q<HTMLButtonElement>('button[type="submit"]');
  const label = q('[data-submit-label]');
  const status = q('[data-status]');
  const statusText = q('[data-status-text]');
  const touched = new Set<string>();
  const detailsSet = q('[data-details-set]');
  // Avanzar solo tras un toque o clic: con teclado, las flechas cambian de opción y el foco ya manda.
  let usedPointer = false;
  form.addEventListener('pointerdown', () => {
    usedPointer = true;
  });
  form.addEventListener('keydown', () => {
    usedPointer = false;
  });
  const reveal = (target: HTMLElement) => {
    if (!usedPointer) return;
    const { top } = target.getBoundingClientRect();
    if (top >= 0 && top <= innerHeight * 0.5) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
  };

  let availability: Availability = { days: [], starts: {} };
  let months: { year: number; month: number }[] = [];
  let monthIndex = 0;
  let selectedDate = '';
  let selectedTime = '';

  const setPickerState = (state: 'loading' | 'ready' | 'error' | 'empty') => {
    picker.dataset.state = state;
    live.textContent = { loading: msg.loading, ready: '', error: msg.loadError, empty: msg.empty }[state];
  };

  const slotsOf = (date: string) => availability.days.find((d) => d.date === date)?.slots ?? [];

  const renderSummary = () => {
    summary.hidden = !selectedTime;
    if (selectedTime) {
      q('[data-summary-text]').textContent = `${formatDate(selectedDate)}, ${formatTime(selectedTime)}`;
      slotError.hidden = true;
    }
  };

  const renderTimes = () => {
    timesBox.replaceChildren(
      ...slotsOf(selectedDate).map((time) => {
        const option = document.createElement('label');
        option.className = 'slot';
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = 'time';
        input.value = time;
        input.checked = time === selectedTime;
        input.addEventListener('change', () => {
          selectedTime = time;
          timeError.hidden = true;
          renderSummary();
          track('hora-elegida');
          reveal(detailsSet);
        });
        const text = document.createElement('span');
        text.textContent = formatTime(time);
        option.append(input, text);
        return option;
      }),
    );
    timeSet.hidden = !selectedDate;
    renderSummary();
  };

  const renderMonth = () => {
    const month = months[monthIndex];
    if (!month) return;
    monthLabel.textContent = formatMonth(month.year, month.month);
    const lastFocused = document.activeElement;
    const atStart = monthIndex === 0;
    const atEnd = monthIndex === months.length - 1;
    // Un botón deshabilitado pierde el foco: se pasa al otro antes de que caiga en <body>.
    // Ese otro aún puede estar deshabilitado, y entonces no aceptaría el foco.
    prev.disabled = atStart;
    next.disabled = atEnd;
    if (atStart && !atEnd && lastFocused === prev) next.focus();
    if (atEnd && !atStart && lastFocused === next) prev.focus();
    daysBox.replaceChildren(
      ...padCells(monthCells(month.year, month.month)).map((date) => {
        if (!date) return document.createElement('span');
        const option = document.createElement('label');
        option.className = 'day';
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = 'date';
        input.value = date;
        input.disabled = slotsOf(date).length === 0;
        input.checked = date === selectedDate;
        input.setAttribute('aria-label', formatDate(date));
        input.addEventListener('change', () => {
          selectedDate = date;
          selectedTime = '';
          timeError.hidden = true;
          renderTimes();
          track('dia-elegido');
          reveal(timeSet);
        });
        const text = document.createElement('span');
        text.textContent = String(Number(date.slice(8)));
        text.setAttribute('aria-hidden', 'true');
        option.append(input, text);
        return option;
      }),
    );
  };

  const load = async () => {
    setPickerState('loading');
    try {
      availability = await fetchAvailability(msg.backend);
    } catch {
      setPickerState('error');
      return;
    }
    if (!availability.days.length) {
      setPickerState('empty');
      return;
    }
    months = monthsWithSlots(availability.days);
    if (selectedDate && !slotsOf(selectedDate).length) selectedDate = '';
    if (!slotsOf(selectedDate).includes(selectedTime)) selectedTime = '';
    monthIndex = Math.max(0, Math.min(monthIndex, months.length - 1));
    setPickerState('ready');
    renderMonth();
    renderTimes();
  };

  prev.addEventListener('click', () => {
    monthIndex -= 1;
    renderMonth();
  });
  next.addEventListener('click', () => {
    monthIndex += 1;
    renderMonth();
  });
  retry.addEventListener('click', async () => {
    await load();
    if (picker.dataset.state === 'error') retry.focus();
    else form.querySelector<HTMLInputElement>('.day input:not(:disabled)')?.focus();
  });

  // Enter en un radio selecciona la opción en vez de enviar el formulario a medias.
  form.addEventListener('keydown', (event) => {
    const target = event.target;
    if (event.key === 'Enter' && target instanceof HTMLInputElement && target.type === 'radio') {
      event.preventDefault();
      target.click();
    }
  });

  // El error que muestra el blur desplaza el botón y el clic se perdería: se valida al enviar.
  button.addEventListener('mousedown', (event) => event.preventDefault());

  const read = (): BookingFields => {
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? '');
    return {
      name: get('name'),
      phone: get('phone'),
      email: get('email'),
      treatment: get('treatment'),
      slot: selectedTime,
      message: get('message'),
      botcheck: get('botcheck'),
    };
  };

  const showErrors = (errors: FieldError[], only?: Set<string>) => {
    for (const field of VALIDATED) {
      if (only && !only.has(field)) continue;
      const input = form.elements.namedItem(field) as HTMLInputElement | null;
      const box = form.querySelector<HTMLElement>(`#${field}-error`);
      if (!input || !box) continue;
      const err = errors.find((e) => e.field === field);
      input.setAttribute('aria-invalid', err ? 'true' : 'false');
      box.hidden = !err;
      box.querySelector<HTMLElement>('[data-error-text]')!.textContent = err ? msg.validation[err.code] : '';
    }
    if (!only) {
      slotError.querySelector<HTMLElement>('[data-error-text]')!.textContent = msg.validation.slot;
      slotError.hidden = !errors.some((e) => e.field === 'slot');
    }
  };

  const setStatus = (kind: 'none' | 'error' | 'offline', text = '') => {
    status.dataset.kind = kind;
    statusText.textContent = text;
  };

  // Valida al salir de un campo ya tocado, no a cada tecla.
  for (const field of VALIDATED) {
    const input = form.elements.namedItem(field) as HTMLInputElement | null;
    input?.addEventListener('blur', () => {
      if (!input.value.trim() && !touched.has(field)) return;
      touched.add(field);
      showErrors(validateBooking(read()), new Set([field]));
    });
    input?.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true') showErrors(validateBooking(read()), new Set([field]));
    });
  }

  // La hora elegida se ocupó: el aviso y el foco van a donde hay que elegir otra.
  const showSlotTaken = () => {
    const stillOnDay = Boolean(selectedDate) && !timeSet.hidden;
    const box = stillOnDay ? timeError : slotError;
    box.querySelector<HTMLElement>('[data-error-text]')!.textContent = msg.slotTaken;
    box.hidden = false;
    (stillOnDay ? timeSet : box).scrollIntoView({ block: 'start' });
    form.querySelector<HTMLInputElement>(stillOnDay ? '.slot input' : '.day input:not(:disabled)')?.focus({ preventScroll: true });
  };

  const clearSelection = () => {
    selectedDate = '';
    selectedTime = '';
  };

  const confirmation = document.querySelector<HTMLElement>('[data-confirmation]')!;
  const showConfirmation = (fields: BookingFields, when: string) => {
    const email = fields.email.trim();
    confirmation.querySelector('[data-confirmation-when]')!.textContent = when;
    confirmation.querySelector('[data-confirmation-contact]')!.textContent = email
      ? msg.contactEmail.replace('{email}', email)
      : msg.contactPhone.replace('{phone}', normalizePhone(fields.phone));
    confirmation.querySelector<HTMLAnchorElement>('[data-confirmation-whatsapp]')!.href = whatsappUrl(
      msg.whatsapp,
      msg.whatsappMessage.replace('{name}', fields.name.trim()).replace('{when}', when),
    );
    form.hidden = true;
    confirmation.hidden = false;
    // El foco va al título para que el lector de pantalla anuncie el resultado.
    confirmation.querySelector<HTMLElement>('[data-confirmation-title]')!.focus({ preventScroll: true });
    confirmation.scrollIntoView({ block: 'start' });
  };
  confirmation.querySelector('[data-confirmation-again]')!.addEventListener('click', () => {
    confirmation.hidden = true;
    form.hidden = false;
    picker.scrollIntoView({ block: 'start' });
    form.querySelector<HTMLInputElement>('.day input:not(:disabled)')?.focus({ preventScroll: true });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.dataset.state === 'sending') return;
    setStatus('none');
    const fields = read();
    const when = selectedTime ? `${formatDate(selectedDate)}, ${formatTime(selectedTime)}` : '';

    // Un bot recibe "éxito" y no se envía nada.
    if (isBot(fields)) {
      form.reset();
      showConfirmation(fields, when);
      return;
    }

    const errors = validateBooking(fields);
    VALIDATED.forEach((f) => touched.add(f));
    showErrors(errors);
    if (errors.length) {
      if (errors.some((e) => e.field === 'slot')) {
        const missing = selectedDate ? '.slot input' : '.day input:not(:disabled)';
        form.querySelector<HTMLInputElement>(missing)?.focus({ preventScroll: true });
        slotError.scrollIntoView({ block: 'start' });
        return;
      }
      const first = VALIDATED.find((f) => errors.some((e) => e.field === f));
      (form.elements.namedItem(first!) as HTMLInputElement).focus();
      return;
    }

    pending = {
      payload: {
        name: fields.name.trim(),
        phone: normalizePhone(fields.phone),
        email: fields.email.trim(),
        treatment: fields.treatment,
        message: (fields.message ?? '').trim(),
        followup: q<HTMLInputElement>('#followup').checked,
        slotStart: slotStart(availability, selectedDate, selectedTime),
        origin: location.origin,
      },
      fields,
      when,
    };
    await send();
  });

  // --- Confirmación del teléfono por WhatsApp (solo si la clínica la pide) ---
  const verifyBox = q('[data-verify]');
  const verifyText = q('[data-verify-text]');
  const verifyInput = q<HTMLInputElement>('#verify-code');
  const verifyError = q('[data-verify-error]');
  const verifyErrorText = q('[data-verify-error-text]');
  const verifySubmit = q<HTMLButtonElement>('[data-verify-submit]');
  const verifyResend = q<HTMLButtonElement>('[data-verify-resend]');
  const submitArea = q('[data-submit-area]');
  let pending: { payload: AppointmentRequest; fields: BookingFields; when: string } | null = null;

  const setVerifyError = (text: string) => {
    verifyErrorText.textContent = text;
    verifyError.hidden = text === '';
    verifyInput.setAttribute('aria-invalid', text === '' ? 'false' : 'true');
  };
  const closeVerify = () => {
    verifyBox.hidden = true;
    submitArea.hidden = false;
    verifyInput.value = '';
    setVerifyError('');
  };
  const busy = (on: boolean, text: string) => {
    button.dataset.state = on ? 'sending' : 'idle';
    button.disabled = on;
    button.toggleAttribute('aria-busy', on);
    label.textContent = text;
  };

  // Cada token de Turnstile sirve una vez: se pide uno nuevo con cada código.
  const challenge = msg.turnstileSiteKey ? createChallenge({ siteKey: msg.turnstileSiteKey, container: q('[data-turnstile]') }) : null;

  const startVerification = async (again = false) => {
    if (!pending) return;
    // Ocupado mientras dura el desafío: si Cloudflare pide un clic, otro envío no debe empezar otro flujo.
    busy(true, msg.sending);
    const captcha = challenge ? await challenge() : null;
    const sent: RequestResult =
      challenge && captcha === null ? { ok: false, error: 'captcha' } : await requestCode(msg.backend, pending.payload.phone, captcha);
    busy(false, msg.submit);
    if (!sent.ok) {
      closeVerify();
      setStatus(
        sent.error === 'offline' ? 'offline' : 'error',
        sent.error === 'offline'
          ? msg.offline
          : sent.error === 'rate_limited'
            ? msg.rateLimited
            : sent.error === 'captcha'
              ? msg.verify.human
              : msg.verify.sendFailed,
      );
      status.scrollIntoView({ block: 'nearest' });
      return;
    }
    verifyText.textContent = `${again ? `${msg.verify.resent} ` : ''}${msg.verify.sent.replace('{phone}', pending.payload.phone.replace(/^(\d{4})(\d{4})$/, '$1 $2'))}`;
    submitArea.hidden = true;
    verifyBox.hidden = false;
    setVerifyError('');
    setStatus('none');
    verifyInput.focus();
    verifyBox.scrollIntoView({ block: 'nearest' });
    track(again ? 'codigo-reenviado' : 'codigo-enviado');
  };

  verifySubmit.addEventListener('click', async () => {
    if (!pending) return;
    const code = verifyInput.value.replace(/\D/g, '');
    if (code.length !== 6) {
      setVerifyError(msg.verify.format);
      verifyInput.focus();
      return;
    }
    verifySubmit.disabled = true;
    verifySubmit.textContent = msg.verify.checking;
    const confirmed = await confirmCode(msg.backend, pending.payload.phone, code);
    verifySubmit.disabled = false;
    verifySubmit.textContent = msg.verify.submit;
    if (!confirmed.ok) {
      setVerifyError(confirmed.error === 'offline' ? msg.offline : msg.verify.wrong);
      verifyInput.focus();
      return;
    }
    pending.payload.verification = confirmed.token;
    closeVerify();
    await send();
  });
  verifyInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      verifySubmit.click();
    }
  });
  verifyResend.addEventListener('click', () => void startVerification(true));

  async function send() {
    if (!pending) return;
    busy(true, msg.sending);
    const result = await requestAppointment(msg.backend, pending.payload);
    busy(false, msg.submit);

    track(result.ok ? 'solicitud-enviada' : `solicitud-error-${result.error}`);
    if (result.ok) {
      const { fields, when } = pending;
      pending = null;
      form.reset();
      touched.clear();
      clearSelection();
      showErrors([]);
      showConfirmation(fields, when);
      void load();
      return;
    }
    if (result.error === 'verification_required') {
      pending.payload.verification = undefined;
      await startVerification();
      return;
    }
    if (result.error === 'slot_taken') {
      selectedTime = '';
      await load();
      showSlotTaken();
      return;
    }
    setStatus(
      result.error === 'offline' ? 'offline' : 'error',
      result.error === 'offline' ? msg.offline : result.error === 'rate_limited' ? msg.rateLimited : msg.error,
    );
    // El botón estuvo deshabilitado y perdió el foco: vuelve a él, con el aviso a la vista.
    button.focus({ preventScroll: true });
    status.scrollIntoView({ block: 'nearest' });
  }

  // Quien llega desde un tratamiento no tiene que volver a elegirlo.
  const slug = new URLSearchParams(location.search).get('tratamiento');
  const option = slug ? [...q<HTMLSelectElement>('#treatment').options].find((o) => o.dataset.slug === slug) : undefined;
  if (option) {
    option.selected = true;
    q<HTMLDetailsElement>('[data-extras]').open = true;
  }

  void load();
}

document.addEventListener('astro:page-load', () => {
  document.querySelectorAll<HTMLFormElement>('form[data-booking]').forEach(setup);
});
