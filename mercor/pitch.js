document.addEventListener('DOMContentLoaded', () => {
  const dialog = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxVideo = document.getElementById('lightbox-video');
  const lightboxIframe = document.getElementById('lightbox-iframe');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxLink = document.getElementById('lightbox-link');
  const lightboxFooter = document.getElementById('lightbox-footer');
  const closeBtn = document.getElementById('lightbox-close');

  if (!dialog || !lightboxImg || !lightboxTitle || !lightboxCaption) return;

  const resetMedia = () => {
    lightboxImg.hidden = true;
    lightboxImg.src = '';
    lightboxImg.alt = '';
    if (lightboxVideo) {
      lightboxVideo.pause();
      lightboxVideo.hidden = true;
      lightboxVideo.removeAttribute('src');
      lightboxVideo.removeAttribute('poster');
      lightboxVideo.load();
    }
    if (lightboxIframe) {
      lightboxIframe.hidden = true;
      lightboxIframe.removeAttribute('src');
    }
  };

  const triggers = document.querySelectorAll('[data-lightbox-src]');
  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = btn.getAttribute('data-lightbox-src') || '';
      const rawType = btn.getAttribute('data-lightbox-type') || '';
      const type = rawType || (/\.mp4(\?|$)/i.test(src) ? 'video' : /\.html(\?|$)/i.test(src) ? 'iframe' : 'image');
      const poster = btn.getAttribute('data-lightbox-poster') || '';
      const title = btn.getAttribute('data-lightbox-title') || 'Selected Work';
      const caption = btn.getAttribute('data-lightbox-caption') || '';
      const alt = btn.getAttribute('data-lightbox-alt') || title;
      const extLink = btn.getAttribute('data-lightbox-link') || '';
      const extLabel = btn.getAttribute('data-lightbox-link-label') || 'Open project →';

      resetMedia();

      if (type === 'video' && lightboxVideo) {
        lightboxVideo.src = src;
        if (poster) lightboxVideo.setAttribute('poster', poster);
        lightboxVideo.hidden = false;
        lightboxVideo.load();
        const playPromise = lightboxVideo.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {});
        }
      } else if (type === 'iframe' && lightboxIframe) {
        lightboxIframe.src = src;
        lightboxIframe.title = title;
        lightboxIframe.hidden = false;
      } else {
        lightboxImg.src = src;
        lightboxImg.alt = alt;
        lightboxImg.hidden = false;
      }

      lightboxTitle.textContent = title;
      lightboxCaption.textContent = caption;
      lightboxCaption.hidden = !caption;

      if (lightboxLink) {
        if (extLink) {
          lightboxLink.href = extLink;
          lightboxLink.textContent = extLabel;
          lightboxLink.hidden = false;
        } else {
          lightboxLink.hidden = true;
          lightboxLink.removeAttribute('href');
        }
      }
      if (lightboxFooter) {
        lightboxFooter.hidden = !caption && !extLink;
      }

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

  dialog.addEventListener('close', resetMedia);
});
