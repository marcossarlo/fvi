interface FormResponse {
  ok?: boolean;
  message?: string;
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

      status.textContent = form.dataset.pendingMessage ?? 'Enviando…';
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
          status.textContent = result.message ?? form.dataset.errorMessage ?? 'No se pudo enviar el formulario.';
          return;
        }

        status.textContent = result.message ?? form.dataset.successMessage ?? 'Formulario enviado correctamente.';
        form.reset();
      } catch {
        status.textContent = form.dataset.errorMessage ?? 'No se pudo conectar. Inténtalo de nuevo más tarde.';
      } finally {
        form.removeAttribute('aria-busy');
        submitButton.disabled = false;
      }
    });
  });
}
