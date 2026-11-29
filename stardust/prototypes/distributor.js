// partner-form (distributor / suppliers): regulated-pii form — UI rebuilt, submission DISABLED until a secured
// backend is connected (stardust/dynamic-features.md #8/#9). Nothing is sent anywhere.
document.querySelectorAll('form[data-submission="disabled"]').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const status = form.querySelector('.partner-form__status');
    if (status) status.textContent = 'Submission is not available: no backend connected.';
  });
});
