interface FormResponse {
  ok?: boolean;
  message?: string;
}

type FormStatus = 'pending' | 'success' | 'error';

const statusClasses: Record<FormStatus, string> = {
  pending: 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200',
  success:
    'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100',
  error: 'border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-100',
};

function showStatus(status: HTMLElement, message: string, state: FormStatus): void {
  status.textContent = message;
  status.dataset.state = state;
  status.className = `rounded-xl border p-4 text-sm font-medium ${statusClasses[state]}`;
}

export function enhanceFormSubmission(): void {
  document.querySelectorAll<HTMLFormElement>('form[data-async-form]').forEach((form) => {
    if (form.dataset.asyncEnhanced === 'true') return;
    form.dataset.asyncEnhanced = 'true';

    const status = form.querySelector<HTMLElement>('[data-form-status]');
    const submitButton = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    if (!status || !submitButton) return;

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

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
        submitButton.disabled = false;
      }
    });
  });
}
