/* CodeHaven site scripts.
   Plain JavaScript, no libraries. Everything here is an extra: the pages
   still work and read fine if this file fails to load. */

(function () {
  'use strict';

  /* Phone menu ------------------------------------------------------------
     Below 860px wide the main links fold into a drop-down panel behind the
     menu button. */
  const header = document.querySelector('.site-header');
  const menuButton = document.querySelector('.menu-btn');
  const nav = document.getElementById('site-nav');

  if (header && menuButton && nav) {
    const phoneWidth = window.matchMedia('(max-width: 859.98px)');

    const isOpen = () => menuButton.getAttribute('aria-expanded') === 'true';

    const setMenu = (open, options = {}) => {
      menuButton.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
      if (open) {
        const firstLink = nav.querySelector('a');
        if (firstLink) firstLink.focus();
      } else if (options.returnFocus) {
        menuButton.focus();
      }
    };

    menuButton.addEventListener('click', () => setMenu(!isOpen()));

    // Close after picking a link, so the page is visible again.
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a') && isOpen()) setMenu(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isOpen()) setMenu(false, { returnFocus: true });
    });

    // Close when tapping or tabbing anywhere outside the header.
    document.addEventListener('click', (event) => {
      if (isOpen() && !header.contains(event.target)) setMenu(false);
    });

    header.addEventListener('focusout', (event) => {
      if (isOpen() && event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
    });

    // Reset when the screen gets wide enough for the full menu.
    phoneWidth.addEventListener('change', (event) => {
      if (!event.matches) setMenu(false);
    });
  }

  /* Pause button for moving demo headlines ------------------------------- */
  document.querySelectorAll('.motion-btn').forEach((button) => {
    const preview = button.parentElement;

    button.addEventListener('click', () => {
      const paused = button.getAttribute('aria-pressed') !== 'true';
      button.setAttribute('aria-pressed', String(paused));
      preview.classList.toggle('is-paused', paused);
    });
  });

  /* Care plans: monthly or yearly prices ---------------------------------
     Each price has its monthly and yearly text in data attributes. */
  const billing = document.querySelector('[data-billing]');

  if (billing) {
    const options = billing.querySelectorAll('[data-period]');
    const status = document.querySelector('[data-billing-status]');

    billing.hidden = false;

    billing.addEventListener('click', (event) => {
      const choice = event.target.closest('[data-period]');
      if (!choice) return;

      const period = choice.dataset.period;

      options.forEach((option) => {
        option.setAttribute('aria-pressed', String(option === choice));
      });

      document.querySelectorAll('[data-monthly][data-yearly]').forEach((el) => {
        el.textContent = el.dataset[period];
      });

      if (status) {
        status.textContent = period === 'yearly'
          ? 'Showing yearly prices, with 2 months free.'
          : 'Showing monthly prices.';
      }
    });
  }
})();
