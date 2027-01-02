/* Visual-only sample renderer for the One Day Tour master preview. Product pages do not load this file. */
(async () => {
  const root = document.querySelector('main[data-template-id="one-day-tour-template"]');
  if (!root || !document.body.classList.contains('bt-one-day-tour-page')) return;
  try {
    const response = await fetch('./data/one-day-tour-template-preview.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('Preview data unavailable: ' + response.status);
    const preview = await response.json();
    for (const [id, html] of Object.entries(preview.sections || {})) {
      const section = root.querySelector('[data-template-section="' + id + '"]');
      if (section) section.innerHTML = html;
    }
    // Keep the master preview visually identical to generated product pages.
    const packageSection = root.querySelector('[data-template-section="tour-packages"]');
    if (packageSection) {
      packageSection.querySelectorAll('a.one-day-tour-package-cta').forEach((button) => {
        button.innerHTML = '<i class="fa-brands fa-whatsapp" aria-hidden="true"></i><span>Tanya paket ini</span>';
      });
    }
    root.dataset.previewReady = 'true';
    document.documentElement.dataset.oneDayTourPreview = 'ready';
  } catch (error) {
    console.error('One Day Tour master preview could not be rendered.', error);
    root.dataset.previewReady = 'error';
  }
})();
