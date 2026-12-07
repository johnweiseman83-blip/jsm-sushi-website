// Gallery lightbox: each photo button opens a native <dialog> with the photo large and its dish name.
// Escape closes it (the dialog does that itself), Left and Right arrows and the two buttons move
// through the photos, and focus goes back to the photo that opened it without moving the page.
export function initGallery() {
  const buttons = [...document.querySelectorAll('.gallery__button')];
  const dialog = document.querySelector('.lightbox');
  if (!buttons.length || !dialog || typeof dialog.showModal !== 'function') return;

  const image = dialog.querySelector('.lightbox__image');
  const caption = dialog.querySelector('.lightbox__caption');
  let current = 0;
  let opener = null;

  function show(index) {
    current = (index + buttons.length) % buttons.length;
    const button = buttons[current];
    const photo = button.querySelector('img');
    image.src = photo.currentSrc || photo.src; // the same file the grid already loaded (WebP or JPEG)
    image.alt = photo.alt;
    image.width = Number(photo.getAttribute('width'));
    image.height = Number(photo.getAttribute('height'));
    caption.textContent = button.dataset.caption || photo.alt;
  }

  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      opener = button;
      show(index);
      dialog.showModal();
    });
  });

  dialog.querySelector('.lightbox__close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.lightbox__nav--prev').addEventListener('click', () => show(current - 1));
  dialog.querySelector('.lightbox__nav--next').addEventListener('click', () => show(current + 1));

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      show(current - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + 1);
    }
  });

  // A click on the dark backdrop (the dialog box itself, not its content) also closes it.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  // Back to the photo that opened the viewer, without scrolling the page.
  dialog.addEventListener('close', () => {
    opener?.focus({ preventScroll: true });
    opener = null;
  });
}
