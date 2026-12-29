/** Idiomas, textos de interfaz y rutas. El contenido vive en `src/data/site.ts`. */
export const LANGS = ['en', 'es'] as const;
export type Lang = (typeof LANGS)[number];
/** Un texto sin traducir no compila. */
export type Text = Record<Lang, string>;

export const DEFAULT_LANG: Lang = 'en';
export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'es' : 'en');

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Archivo de `public/` o ruta sin idioma. */
export const asset = (file: string) => `${BASE}/${file}`;

/** Ruta interna: el idioma predeterminado va en la raíz y el resto en `/<idioma>/`. */
export const path = (lang: Lang, route = '') =>
  asset(lang === DEFAULT_LANG ? route : `${lang}/${route}`);

const en = {
  skip: 'Skip to content',
  sections: 'Sections',
  home: 'home',
  projects: 'projects',
  experience: 'experience',
  stack: 'stack',
  contact: 'contact',
  viewProjects: 'View projects',
  contactMe: 'Contact me',
  downloadCv: 'Download CV',
  status: 'status',
  featured: 'featured project',
  caseStudy: 'Case study',
  code: 'Code',
  codeOf: 'for',
  fullImage: '(enlarge)',
  screenshot: 'screenshot',
  close: 'Close',
  allProjects: 'All projects',
  work: 'work',
  education: 'education',
  tools: 'tools I work with',
  links: 'links',
  system: 'This site',
  about: 'how it is built',
  settings: 'settings',
  background: 'background',
  animation: 'animation',
  on: 'on',
  off: 'paused',
  weight: 'page weight',
  viewport: 'window',
  source: 'Source',
  shader: 'CRT shader',
  aiReview: 'How I work with AI',
  shortcuts: 'keys 1-5 jump to a section',
  enabled: 'on',
  disabled: 'off',
  switchTheme: 'Switch theme to',
  pause: 'Pause animations',
  resume: 'Resume animations',
  details: 'details',
  role: 'role',
  release: 'status',
};

const es: typeof en = {
  skip: 'Saltar al contenido',
  sections: 'Secciones',
  home: 'inicio',
  projects: 'proyectos',
  experience: 'experiencia',
  stack: 'stack',
  contact: 'contacto',
  viewProjects: 'Ver proyectos',
  contactMe: 'Contactar',
  downloadCv: 'Descargar CV',
  status: 'estado',
  featured: 'proyecto destacado',
  caseStudy: 'Caso de estudio',
  code: 'Código',
  codeOf: 'de',
  fullImage: '(ampliar)',
  screenshot: 'captura',
  close: 'Cerrar',
  allProjects: 'Todos los proyectos',
  work: 'trabajo',
  education: 'formación',
  tools: 'herramientas de trabajo',
  links: 'enlaces',
  system: 'Este sitio',
  about: 'cómo está hecho',
  settings: 'ajustes',
  background: 'fondo',
  animation: 'animación',
  on: 'activa',
  off: 'en pausa',
  weight: 'peso de la página',
  viewport: 'ventana',
  source: 'Código',
  shader: 'Shader CRT',
  aiReview: 'Cómo trabajo con IA',
  shortcuts: 'teclas 1-5 para cambiar de sección',
  enabled: 'sí',
  disabled: 'no',
  switchTheme: 'Cambiar tema a',
  pause: 'Pausar animaciones',
  resume: 'Activar animaciones',
  details: 'detalles',
  role: 'rol',
  release: 'estado',
};

export type Ui = typeof en;
export const ui: Record<Lang, Ui> = { en, es };
