/**
 * Todo el contenido del portafolio vive aquí.
 *
 * `null` = dato pendiente. En `npm run dev` se ve como aviso; en el build de
 * producción se omite, para no publicar texto de relleno por accidente.
 */
import type { IconName } from '../components/Icon';

export interface Project {
  name: string;
  description: string | null;
  tech: string[];
  repo: string | null;
  url: string | null;
  /** true = solo visible en desarrollo */
  draft?: boolean;
}

export const site = {
  /** Se dibuja como wordmark en bloque: solo letras A-Z y espacios. */
  name: 'nicorioso',
  description: 'Portafolio personal de nicorioso.',
  role: null as string | null,
  bio: null as string | null,
};

export const projects: Project[] = [
  {
    name: 'portafolio',
    description:
      'Este sitio. HTML estático con un fondo CRT en GLSL que cambia de tono según la sección, y ventanas en mosaico como las de un escritorio Omarchy.',
    tech: ['Astro', 'Preact', 'TypeScript', 'GLSL'],
    repo: null,
    url: null,
  },
  { name: 'proyecto-02', description: null, tech: [], repo: null, url: null, draft: true },
  { name: 'proyecto-03', description: null, tech: [], repo: null, url: null, draft: true },
];

export const stack: { group: string; items: string[] | null }[] = [
  { group: 'Lenguajes', items: null },
  { group: 'Frameworks', items: null },
  { group: 'Herramientas', items: null },
];

/** `text` es lo que se lee; `href`, el destino (para correo, `mailto:...`). */
export const links: { label: string; icon: IconName; text: string; href: string | null }[] = [
  { label: 'GitHub', icon: 'code', text: '@usuario', href: null },
  { label: 'Correo', icon: 'mail', text: 'tu correo', href: null },
  { label: 'LinkedIn', icon: 'link', text: 'tu perfil', href: null },
];
