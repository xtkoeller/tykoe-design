document.addEventListener('DOMContentLoaded', () => {
  const dialog = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close');

  if (!dialog || !lightboxImg || !lightboxTitle || !lightboxCaption) return;

  const triggers = document.querySelectorAll('[data-lightbox-src]');
  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = btn.getAttribute('data-lightbox-src');
      const title = btn.getAttribute('data-lightbox-title') || 'Selected Work';
      const caption = btn.getAttribute('data-lightbox-caption') || '';
      const alt = btn.getAttribute('data-lightbox-alt') || title;

      lightboxImg.src = src;
      lightboxImg.alt = alt;
      lightboxTitle.textContent = title;
      lightboxCaption.textContent = caption;
      lightboxCaption.hidden = !caption;

      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      dialog.close();
    });
  }

  // Fallback for browsers without native <dialog closedby="any"> support (e.g., Safari)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;

      const rect = dialog.getBoundingClientRect();
      const isDialogContent = (
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      );

      if (isDialogContent) return;
      dialog.close();
    });
  }

  // Clear image on close so previous high-res image never flashes on next open
  dialog.addEventListener('close', () => {
    lightboxImg.src = '';
    lightboxImg.alt = '';
  });
});
