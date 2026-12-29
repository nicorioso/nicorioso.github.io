/**
 * Estado compartido del "escritorio": tema, movimiento, atajos, sección y renderer.
 * Vive en los data-* de <html>, así CSS, islas y shader leen la misma fuente.
 */
/** El primero es el predeterminado. */
export const THEMES = ['starship', 'retro-82', 'tokyo-night'] as const;
export type Theme = (typeof THEMES)[number];

const EVENT = 'desktop:change';
const root = () => document.documentElement;

function store(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Almacenamiento bloqueado: la preferencia dura lo que dure la página.
  }
}

function set(key: 'theme' | 'motion' | 'keys' | 'section' | 'renderer', value: string) {
  if (root().dataset[key] === value) return;
  root().dataset[key] = value;
  window.dispatchEvent(new Event(EVENT));
}

export const getTheme = () => (root().dataset.theme ?? THEMES[0]) as Theme;
export const getSection = () => root().dataset.section ?? '';
export const getRenderer = () => root().dataset.renderer ?? '';
export const isMotionOn = () => root().dataset.motion !== 'off';

export function setTheme(theme: Theme) {
  store('theme', theme);
  set('theme', theme);
}

export function setMotion(on: boolean) {
  store('motion', on ? 'on' : 'off');
  set('motion', on ? 'on' : 'off');
}

/** Los atajos de una sola tecla deben poder desactivarse (WCAG 2.1.4). */
export const areKeysOn = () => root().dataset.keys !== 'off';

export function setKeys(on: boolean) {
  store('keys', on ? 'on' : 'off');
  set('keys', on ? 'on' : 'off');
}

export const setRenderer = (name: string) => set('renderer', name);

/** Ejecuta `fn` ante cualquier cambio. Devuelve la función para darse de baja. */
export function onDesktopChange(fn: () => void) {
  window.addEventListener(EVENT, fn);
  return () => window.removeEventListener(EVENT, fn);
}

/** Sección activa = la que cruza una línea a un cuarto de la ventana, donde cae un salto por ancla. */
export function watchSections() {
  const active = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) set('section', e.target.id);
    },
    { rootMargin: '-25% 0px -75% 0px' },
  );
  const reveal = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-in');
        reveal.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  root().dataset.ready = '';
  document.querySelectorAll('section[data-tone]').forEach((s) => active.observe(s));
  document.querySelectorAll('[data-reveal]').forEach((s) => reveal.observe(s));
}
