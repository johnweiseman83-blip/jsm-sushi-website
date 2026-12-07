import AOS from 'aos';
import 'aos/dist/aos.css';

// Scroll animations (lesson 01-07). Started once; switched off for visitors who ask for less motion,
// in which case AOS leaves every element fully visible.
AOS.init({
  duration: 1000,
  offset: 100,
  disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
});

// Subscribe form: nothing is ever sent or stored. A valid address just gets a thank you in the page.
const subscribeForm = document.querySelector('.subscribe__form');
const subscribeMessage = document.querySelector('.subscribe__message');

if (subscribeForm && subscribeMessage) {
  subscribeForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = subscribeForm.elements.email;

    if (!email.checkValidity()) {
      email.setAttribute('aria-invalid', 'true');
      subscribeMessage.textContent = 'Please enter a valid email address.';
      email.focus();
      return;
    }

    email.removeAttribute('aria-invalid');
    subscribeMessage.textContent = 'Thank you! This is a demo site, so your address was not sent anywhere.';
    subscribeForm.reset();
  });
}

// Mobile menu: the menu button opens and closes the header links on narrow screens.
const toggle = document.querySelector('.header__toggle');
const menu = document.getElementById('header-menu');

function setMenuOpen(open) {
  menu.classList.toggle('header__menu--open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    setMenuOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  // Close after choosing a link, so the page section is not hidden behind the menu.
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenuOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      toggle.focus();
    }
  });

  // Reset when the screen grows past the phone layout.
  window.matchMedia('(min-width: 901px)').addEventListener('change', (event) => {
    if (event.matches) setMenuOpen(false);
  });
}
