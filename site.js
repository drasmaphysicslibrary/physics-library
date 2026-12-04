document.documentElement.classList.add('js');

for (const button of document.querySelectorAll('[data-copy]')) {
  button.addEventListener('click', async () => {
    const feedback = button.parentElement.querySelector('[role="status"]');
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      feedback.textContent = 'Checksum copied.';
    } catch {
      feedback.textContent = 'Select the checksum above to copy it.';
    }
  });
}
