for (const form of document.querySelectorAll('[data-demo]')) {
  const status = document.getElementById(form.dataset.status);
  const fields = [...form.querySelectorAll('input, textarea, select')];

  function validateField(field) {
    const error = document.getElementById(`${field.id}-fehler`);
    let message = '';

    if (field.validity.valueMissing) {
      message = 'Bitte füllen Sie dieses Feld aus.';
    } else if (field.validity.typeMismatch && field.type === 'email') {
      message = 'Bitte geben Sie eine gültige E-Mail-Adresse ein.';
    } else if (field.validity.tooLong) {
      message = `Bitte geben Sie höchstens ${field.maxLength} Zeichen ein.`;
    }

    field.setAttribute('aria-invalid', String(Boolean(message)));
    if (error) {
      error.textContent = message;
      error.hidden = !message;
    }
    return !message;
  }

  for (const field of fields) {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true') validateField(field);
    });
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const invalidField = fields.find((field) => !validateField(field));
    if (invalidField) {
      invalidField.focus();
      return;
    }
    form.reset();
    for (const field of fields) {
      field.removeAttribute('aria-invalid');
      const error = document.getElementById(`${field.id}-fehler`);
      if (error) {
        error.textContent = '';
        error.hidden = true;
      }
    }
    status.textContent = form.dataset.confirmation;
    status.focus();
  });
  form.hidden = false;
}
