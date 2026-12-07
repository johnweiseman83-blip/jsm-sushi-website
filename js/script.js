import AOS from 'aos';
import 'aos/dist/aos.css';
import { initGallery } from './gallery.js';

// Scroll animations (lesson 01-07). Started once; switched off for visitors who ask for less motion,
// in which case AOS leaves every element fully visible. The hidden starting state only applies once
// <html> has .aos-ready (css/style.css), so if AOS cannot start, every section stays visible.
try {
  AOS.init({
    duration: 1000,
    offset: 100,
    disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  });
  document.documentElement.classList.add('aos-ready');
} catch (error) {
  console.warn('Scroll animations unavailable, showing everything without them.', error);
}

initGallery();

// Desktop 3D layer (R03). Starts only on wide screens with WebGL and no reduced motion request,
// loads `three` through a dynamic import after the page has loaded (its own chunk, never in this file),
// and leaves the flat 2D page untouched if anything fails.
const desktop3D = window.matchMedia('(min-width: 1024px)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let stop3D = null;
let loading3D = false;
let failed3D = false; // once the 3D fails (frame error, lost WebGL context) it stays off for this visit

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}

function want3D() {
  return !failed3D && desktop3D.matches && !reducedMotion.matches && hasWebGL();
}

// Full stop: removes both canvases and the hero--3d class, so the hero photo comes back.
function end3D() {
  const stop = stop3D;
  stop3D = null;
  stop?.();
}

// Called by the 3D layer when a frame throws or the WebGL context is lost, at any time after start.
function fail3D(error) {
  console.warn('3D layer stopped, showing the 2D page.', error);
  failed3D = true;
  end3D();
}

async function update3D() {
  if (want3D()) {
    if (stop3D || loading3D) return;
    loading3D = true;
    try {
      const { start3D } = await import('./three/index.js');
      if (want3D() && !stop3D) stop3D = start3D({ onFail: fail3D });
    } catch (error) {
      console.warn('3D layer unavailable, keeping the 2D page.', error);
    } finally {
      loading3D = false;
    }
  } else {
    end3D();
  }
}

function whenIdle(callback) {
  if ('requestIdleCallback' in window) window.requestIdleCallback(callback, { timeout: 2000 });
  else window.setTimeout(callback, 200);
}

function schedule3D() {
  whenIdle(() => {
    update3D();
    desktop3D.addEventListener('change', update3D);
    reducedMotion.addEventListener('change', update3D);
  });
}

if (document.readyState === 'complete') schedule3D();
else window.addEventListener('load', schedule3D, { once: true });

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
