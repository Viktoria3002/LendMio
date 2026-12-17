(() => {
  const form = document.getElementById('subscribe');
  const status = document.getElementById('form-message');
  const button = form.querySelector('button[type="submit"]');
  let submitting = false;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submitting || !form.reportValidity()) return;
    submitting = true;
    button.disabled = true;
    status.textContent = 'Отправляем заявку…';
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(12000)
      });
      if (!response.ok) {
        status.textContent = response.status === 429
          ? 'Слишком много попыток. Попробуй чуть позже.'
          : 'Не удалось сохранить адрес. Проверь почту и попробуй снова.';
        return;
      }
      const result = await response.json();
      if (result.ok !== true) throw new Error('Submission not acknowledged');
      form.reset();
      status.textContent = 'Ты в списке! Сообщим, когда MIO откроется.';
    } catch {
      status.textContent = 'Не удалось подтвердить отправку. Попробуй чуть позже.';
    } finally {
      submitting = false;
      button.disabled = false;
    }
  });
})();
