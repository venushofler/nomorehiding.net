/**
 * gallery.js
 * Accessible lightbox for the no more hiding gallery component (.gallery-section).
 * One lightbox per section; prev/next roams that section's images.
 * Each .gallery-item carries:
 *   data-gallery-full    — full-size image URL
 *   data-gallery-alt     — alt text for the full-size image
 *   data-gallery-caption — caption HTML shown below the image
 */
(function () {
  'use strict';

  document.querySelectorAll('.gallery-section').forEach(function (section) {
    var lightbox = section.querySelector('.gallery-lightbox');
    if (!lightbox) return;

    var img      = lightbox.querySelector('.gallery-lightbox-img');
    var cap      = lightbox.querySelector('.gallery-lightbox-caption');
    var btnClose = lightbox.querySelector('.gallery-lightbox-close');
    var btnPrev  = lightbox.querySelector('.gallery-lightbox-prev');
    var btnNext  = lightbox.querySelector('.gallery-lightbox-next');
    var items    = Array.prototype.slice.call(section.querySelectorAll('.gallery-item'));
    if (!items.length) return;

    var idx = 0;
    var lastFocused = null;

    function focusable() {
      return Array.prototype.slice.call(
        lightbox.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])')
      ).filter(function (el) { return !el.disabled && !el.hidden; });
    }

    function openAt(n) {
      idx = (n + items.length) % items.length;
      var b = items[idx];
      img.src = b.dataset.galleryFull || '';
      img.alt = b.dataset.galleryAlt || '';
      cap.innerHTML = b.dataset.galleryCaption || '';
      var multi = items.length > 1;
      btnPrev.hidden = !multi;
      btnNext.hidden = !multi;
      lightbox.hidden = false;
      lightbox.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      btnClose.focus();
    }

    function close() {
      lightbox.classList.remove('is-open');
      lightbox.hidden = true;
      document.body.style.overflow = '';
      if (lastFocused) { lastFocused.focus(); }
    }

    items.forEach(function (b, n) {
      b.addEventListener('click', function () { lastFocused = b; openAt(n); });
    });

    btnClose.addEventListener('click', close);
    btnPrev.addEventListener('click', function () { openAt(idx - 1); });
    btnNext.addEventListener('click', function () { openAt(idx + 1); });

    var backdrop = lightbox.querySelector('[data-gallery-close]');
    if (backdrop) backdrop.addEventListener('click', close);

    lightbox.addEventListener('keydown', function (e) {
      if (lightbox.hidden) return;
      switch (e.key) {
        case 'Escape':     e.preventDefault(); close(); break;
        case 'ArrowLeft':  e.preventDefault(); openAt(idx - 1); break;
        case 'ArrowRight': e.preventDefault(); openAt(idx + 1); break;
        case 'Tab': {
          var f = focusable();
          if (!f.length) { e.preventDefault(); break; }
          var first = f[0], last = f[f.length - 1];
          if (e.shiftKey) {
            if (document.activeElement === first) { e.preventDefault(); last.focus(); }
          } else {
            if (document.activeElement === last) { e.preventDefault(); first.focus(); }
          }
          break;
        }
      }
    });
  });
})();
