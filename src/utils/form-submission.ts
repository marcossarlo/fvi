interface FormResponse {
  ok?: boolean;
  message?: string;
}

type FormStatus = 'pending' | 'success' | 'error';

interface TurnstileApi {
  render(
    container: HTMLElement,
    options: {
      sitekey: string;
      action: string;
      callback: (token: string) => void;
      'expired-callback': () => void;
      'error-callback': () => void;
    }
  ): string;
  reset(widgetId?: string): void;
}

interface TurnstileController {
  hasValidToken(): boolean;
  reset(): void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const statusClasses: Record<FormStatus, string> = {
  pending: 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200',
  success:
    'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100',
  error: 'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-100',
};

let turnstileScriptPromise: Promise<TurnstileApi> | undefined;

function showStatus(status: HTMLElement, message: string, state: FormStatus): void {
  status.hidden = false;
  status.classList.remove('hidden');
  status.textContent = message;
  status.dataset.state = state;
  status.className = `rounded-xl border p-4 text-sm font-medium ${statusClasses[state]}`;
}

function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (turnstileScriptPromise) return turnstileScriptPromise;

  const scriptPromise = new Promise<TurnstileApi>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.defer = true;
    script.addEventListener(
      'load',
      () => {
        if (window.turnstile) resolve(window.turnstile);
        else reject(new Error('Turnstile did not initialize.'));
      },
      { once: true }
    );
    script.addEventListener('error', () => reject(new Error('Turnstile script failed to load.')), { once: true });
    document.head.append(script);
  }).catch((error: unknown) => {
    turnstileScriptPromise = undefined;
    throw error;
  });

  turnstileScriptPromise = scriptPromise;
  return scriptPromise;
}

async function initializeTurnstile(
  form: HTMLFormElement,
  status: HTMLElement,
  submitButton: HTMLButtonElement
): Promise<TurnstileController> {
  const widget = form.querySelector<HTMLElement>('[data-turnstile-widget]');
  const siteKey = widget?.dataset.sitekey;
  if (!widget || !siteKey) {
    showStatus(status, 'La verificación de seguridad aún no está configurada.', 'error');
    return { hasValidToken: () => false, reset: () => (submitButton.disabled = true) };
  }

  let tokenIsValid = false;
  let widgetId: string | undefined;

  try {
    const api = await loadTurnstile();
    widgetId = api.render(widget, {
      sitekey: siteKey,
      action: widget.dataset.action ?? 'contact',
      callback: () => {
        tokenIsValid = true;
        submitButton.disabled = false;
        status.hidden = true;
        status.textContent = '';
      },
      'expired-callback': () => {
        tokenIsValid = false;
        submitButton.disabled = true;
        showStatus(status, 'La verificación venció. Complétala nuevamente para continuar.', 'error');
      },
      'error-callback': () => {
        tokenIsValid = false;
        submitButton.disabled = true;
        showStatus(status, 'No se pudo completar la verificación. Inténtalo nuevamente.', 'error');
      },
    });
  } catch {
    showStatus(
      status,
      'No se pudo cargar la verificación de seguridad. Revisa tu conexión y recarga la página para intentarlo nuevamente.',
      'error'
    );
    submitButton.disabled = true;
  }

  return {
    hasValidToken: () => tokenIsValid,
    reset: () => {
      tokenIsValid = false;
      submitButton.disabled = true;
      if (widgetId && window.turnstile) window.turnstile.reset(widgetId);
    },
  };
}

export function enhanceFormSubmission(): void {
  document.querySelectorAll<HTMLFormElement>('form[data-async-form]').forEach((form) => {
    if (form.dataset.asyncEnhanced === 'true') return;
    form.dataset.asyncEnhanced = 'true';

    const status = form.querySelector<HTMLElement>('[data-form-status]');
    const submitButton = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    if (!status || !submitButton) return;

    let turnstile: TurnstileController = {
      hasValidToken: () => false,
      reset: () => (submitButton.disabled = true),
    };
    let turnstileInitializationStarted = false;
    const startTurnstile = () => {
      if (turnstileInitializationStarted) return;
      turnstileInitializationStarted = true;
      void initializeTurnstile(form, status, submitButton).then((controller) => {
        turnstile = controller;
      });
    };

    if ('IntersectionObserver' in window) {
      const turnstileObserver = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          turnstileObserver.disconnect();
          startTurnstile();
        },
        { rootMargin: '300px 0px' }
      );
      turnstileObserver.observe(form);
    } else {
      startTurnstile();
    }

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      if (!turnstile.hasValidToken()) {
        showStatus(status, 'Completa la verificación de seguridad para enviar el formulario.', 'error');
        return;
      }

      showStatus(status, form.dataset.pendingMessage ?? 'Enviando…', 'pending');
      form.setAttribute('aria-busy', 'true');
      submitButton.disabled = true;

      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' },
          credentials: 'same-origin',
        });
        const result = (await response.json()) as FormResponse;

        if (!response.ok || result.ok !== true) {
          showStatus(
            status,
            result.message ?? form.dataset.errorMessage ?? 'No se pudo enviar el formulario.',
            'error'
          );
          return;
        }

        showStatus(
          status,
          result.message ?? form.dataset.successMessage ?? 'Formulario enviado correctamente.',
          'success'
        );
        form.reset();
      } catch {
        showStatus(status, form.dataset.errorMessage ?? 'No se pudo conectar. Inténtalo de nuevo más tarde.', 'error');
      } finally {
        form.removeAttribute('aria-busy');
        turnstile.reset();
      }
    });
  });
}
