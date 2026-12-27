/**
 * Todo el contenido del portafolio vive aquí, salvo los casos de estudio
 * (`src/content/projects/`).
 *
 * `null` o lista vacía = dato pendiente. En `npm run dev` se ve como aviso; en
 * el build de producción se omite, para no publicar relleno por accidente.
 */
import type { ImageMetadata } from 'astro';
import type { IconName } from '../components/Icon';
import type { Text } from '../i18n';
import astraInicio from '../assets/proyectos/astramusic-inicio.png';
import astraCola from '../assets/proyectos/astramusic-cola.png';
import techcolCatalogo from '../assets/proyectos/techcol-catalogo.png';
import techcolAdmin from '../assets/proyectos/techcol-admin.png';

export interface Project {
  name: string;
  description: Text | null;
  /** Participación en el proyecto */
  role: Text;
  /** Versión, plataformas o licencia: solo datos comprobables */
  status: Text;
  tech: string[];
  /** `label` distingue los repositorios cuando hay más de uno */
  repos: { href: string; label?: string }[];
  url: string | null;
  /** Texto del botón de `url` */
  urlLabel?: Text;
  /** Nombre del caso en `src/content/projects/{en,es}/`; debe existir en ambos */
  slug?: string;
  shots?: { src: ImageMetadata; alt: Text }[];
  /** true = solo visible en desarrollo */
  draft?: boolean;
}

const REPO = 'https://github.com/nicorioso/nicorioso.github.io';

export const site = {
  /** Se dibuja como wordmark en bloque: solo letras A-Z y espacios. */
  name: 'nicorioso',
  fullName: 'Nicolas Rios Osorio',
  repo: REPO,
  shader: `${REPO}/blob/main/src/background/crt-shader.frag`,
  /** PDF dentro de `public/`, por ejemplo 'cv.pdf'. Sin datos de terceros. */
  cv: null as string | null,
  role: {
    en: 'Junior full stack developer',
    es: 'Desarrollador full stack junior',
  } satisfies Text,
  description: {
    en: 'Portfolio of Nicolas Rios Osorio, a junior full stack developer in Medellín, Colombia. Web applications, internal systems and mobile apps.',
    es: 'Portafolio de Nicolas Rios Osorio, desarrollador full stack junior en Medellín, Colombia. Aplicaciones web, sistemas internos y apps móviles.',
  } satisfies Text,
  /** A quién ayuda y con qué: se lee antes que la experiencia. */
  pitch: {
    en: 'I help companies turn their processes into web applications, internal systems and mobile apps.',
    es: 'Ayudo a empresas a convertir sus procesos en aplicaciones web, sistemas internos y apps móviles.',
  } satisfies Text,
  /** La prueba: cada tecnología, junto a lo que se hizo con ella. */
  bio: {
    en: 'I have worked with .NET and SQL Server on a sales system migration at Aviatur, with Spring Boot and React on TechCol, an online store built as a team, and with Flutter on AstraMusic, my own music player. If you need a junior developer who adapts to the stack and learns from code reviews, let’s talk.',
    es: 'He trabajado con .NET y SQL Server en la migración de un sistema de ventas en Aviatur, con Spring Boot y React en TechCol, tienda en línea hecha en equipo, y con Flutter en AstraMusic, mi reproductor de música. Si buscas un desarrollador junior que se adapte al stack y aprenda de las revisiones de código, hablemos.',
  } satisfies Text,
  about: {
    en: 'A static site inspired by the Omarchy desktop: tiled windows, square corners and a CRT background written in GLSL that changes tone with each section. The animation stops when the tab is hidden, when paused, or when your system asks for reduced motion.',
    es: 'Un sitio estático inspirado en el escritorio Omarchy: ventanas en mosaico, esquinas rectas y un fondo CRT escrito en GLSL que cambia de tono con cada sección. La animación se detiene si la pestaña está oculta, si la pausas o si tu sistema pide menos movimiento.',
  } satisfies Text,
  aboutTech: ['Astro', 'Preact', 'TypeScript', 'GLSL'],
};

/** Lo que un reclutador filtra primero. */
export const status: { label: Text; value: Text }[] = [
  {
    label: { en: 'looking for', es: 'busco' },
    value: { en: 'first professional role', es: 'primer empleo profesional' },
  },
  {
    label: { en: 'mode', es: 'modalidad' },
    value: { en: 'on-site or remote', es: 'presencial o remota' },
  },
  {
    label: { en: 'based in', es: 'ubicación' },
    value: { en: 'Medellín, CO (UTC-5)', es: 'Medellín, CO (UTC-5)' },
  },
  {
    label: { en: 'languages', es: 'idiomas' },
    value: { en: 'Spanish, basic English', es: 'español, inglés básico' },
  },
];

/** El primero se destaca en el inicio. */
export const projects: Project[] = [
  {
    name: 'TechCol',
    description: {
      en: 'An online store for computer components, with a public catalog, two-step sign-in, a cart, PayPal sandbox payments and an administration panel. I worked mainly on the backend.',
      es: 'Tienda en línea de componentes de computador, con catálogo público, acceso en dos pasos, carrito, pagos de prueba con PayPal y panel de administración. Trabajé sobre todo en el backend.',
    },
    role: { en: 'Team project, mainly backend', es: 'Proyecto en equipo, sobre todo backend' },
    status: { en: '2025-2026', es: '2025-2026' },
    tech: ['Java', 'Spring Boot', 'MySQL', 'React', 'Docker'],
    repos: [
      { href: 'https://github.com/nicorioso/Backend_TechCol', label: 'Backend' },
      { href: 'https://github.com/nicorioso/frontend_TechCol', label: 'Frontend' },
    ],
    url: null,
    slug: 'techcol',
    shots: [
      {
        src: techcolCatalogo,
        alt: {
          en: 'TechCol catalog with search, filters and three computer components',
          es: 'Catálogo de TechCol con búsqueda, filtros y tres componentes de computador',
        },
      },
      {
        src: techcolAdmin,
        alt: {
          en: 'TechCol administration panel listing products with price and stock',
          es: 'Panel de administración de TechCol con la lista de productos, precios y existencias',
        },
      },
    ],
  },
  {
    name: 'AstraMusic',
    description: {
      en: 'A free, open source local music player for Android and Linux. It organizes your library into playlists, lets you reorder the queue, create your own themes and export playlists together with their audio files. No ads, no subscriptions.',
      es: 'Reproductor de música local para Android y Linux, gratuito y de código abierto. Organiza tu biblioteca en playlists, permite reordenar la cola, crear temas propios y exportar playlists con sus audios. Sin anuncios ni suscripciones.',
    },
    role: { en: 'Solo project', es: 'Proyecto individual' },
    status: { en: 'v1.3.0, MIT license', es: 'v1.3.0, licencia MIT' },
    tech: ['Flutter', 'Dart', 'Drift', 'SQLite'],
    repos: [{ href: 'https://github.com/nicorioso/AstraMusic' }],
    url: 'https://github.com/nicorioso/AstraMusic/releases/latest',
    urlLabel: { en: 'Download', es: 'Descargar' },
    slug: 'astramusic',
    shots: [
      {
        src: astraInicio,
        alt: {
          en: 'AstraMusic home screen with playlists and recently added songs',
          es: 'Inicio de AstraMusic con playlists y canciones añadidas recientemente',
        },
      },
      {
        src: astraCola,
        alt: {
          en: 'AstraMusic expanded player next to the playback queue',
          es: 'Reproductor ampliado de AstraMusic junto a la cola de reproducción',
        },
      },
    ],
  },
  {
    name: 'Carbon',
    description: {
      en: 'My Arch Linux and Hyprland setup: a monochrome identity inspired by Omarchy, with square corners and restrained animations. It gathers the dotfiles with an installation and backup guide.',
      es: 'Mi personalización de Arch Linux y Hyprland: identidad monocromática inspirada en Omarchy, esquinas cuadradas y animaciones discretas. Reúne los dotfiles con su guía de instalación y respaldo.',
    },
    role: { en: 'Solo project', es: 'Proyecto individual' },
    status: { en: 'In development', es: 'En desarrollo' },
    tech: ['Arch Linux', 'Hyprland', 'Waybar', 'Kitty'],
    repos: [{ href: 'https://github.com/nicorioso/Carbon' }],
    url: null,
  },
];

export const experience: { title: Text; place: Text; date: Text; points: Text[] }[] = [
  {
    title: { en: 'Full stack developer (SENA internship)', es: 'Desarrollador full stack (práctica SENA)' },
    place: { en: 'Agencia de Viajes y Turismo Aviatur S.A.S.', es: 'Agencia de Viajes y Turismo Aviatur S.A.S.' },
    date: { en: '2026, 6 months', es: '2026, 6 meses' },
    points: [
      {
        en: 'Developed a travel booking module with ASP.NET Framework 4.8 and SQL Server, as part of the migration of the sales system from PHP to .NET.',
        es: 'Desarrollé un módulo de reservas de viajes con ASP.NET Framework 4.8 y SQL Server, dentro de la migración del sistema de ventas de PHP a .NET.',
      },
      {
        en: 'Implemented the stored procedures for the module in SQL Server.',
        es: 'Implementé los procedimientos almacenados del módulo en SQL Server.',
      },
      {
        en: 'Consumed and validated APIs with Postman.',
        es: 'Consumí y validé APIs con Postman.',
      },
      {
        en: 'Worked alongside a senior developer and applied their code reviews.',
        es: 'Trabajé junto a un desarrollador senior y apliqué sus revisiones de código.',
      },
    ],
  },
  {
    title: { en: 'Web developer', es: 'Desarrollador web' },
    place: { en: 'TechCol, team project', es: 'TechCol, proyecto en equipo' },
    date: { en: '2025-2026', es: '2025-2026' },
    points: [
      {
        en: 'Developed, as part of a team, an online store for computer components with Spring Boot and React.',
        es: 'Desarrollé en equipo una tienda en línea de componentes de computador con Spring Boot y React.',
      },
      {
        en: 'Worked mainly on the backend: PayPal sandbox payments, email and SMS verification codes, and session tokens.',
        es: 'Trabajé sobre todo en el backend: pagos de prueba con PayPal, códigos de verificación por correo y SMS, y tokens de sesión.',
      },
    ],
  },
];

export const education: { title: Text; place: Text; date: string }[] = [
  {
    title: {
      en: 'Technologist in Software Analysis and Development',
      es: 'Tecnólogo en Análisis y Desarrollo de Software',
    },
    place: { en: 'SENA, Colombia', es: 'SENA, Colombia' },
    date: '2024-2026',
  },
  {
    title: { en: 'Technician in Software Programming', es: 'Técnico en Programación de Software' },
    place: { en: 'SENA, Colombia', es: 'SENA, Colombia' },
    date: '2023',
  },
];

export const stack: { group: Text; items: string[] | Record<keyof Text, string[]> }[] = [
  {
    group: { en: 'Languages', es: 'Lenguajes' },
    items: ['C#', 'Java', 'Python', 'Dart', 'Rust', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    group: { en: 'Frameworks', es: 'Frameworks' },
    items: ['.NET', '.NET Framework 4.8', 'Blazor', 'Spring Boot', 'React', 'Flutter'],
  },
  { group: { en: 'Databases', es: 'Bases de datos' }, items: ['SQL Server', 'MySQL', 'SQLite'] },
  {
    group: { en: 'Tools', es: 'Herramientas' },
    items: ['Linux', 'Git', 'Docker', 'Postman', 'VS Code', 'Visual Studio', 'Codex', 'Claude Code'],
  },
  {
    group: { en: 'Spoken', es: 'Idiomas' },
    items: { en: ['Spanish (native)', 'English (basic)'], es: ['Español (nativo)', 'Inglés (básico)'] },
  },
];

/** `text` es lo que se lee; `href`, el destino (para correo, `mailto:...`). */
export const links: { label: Text; icon: IconName; text: string; href: string | null }[] = [
  {
    label: { en: 'Email', es: 'Correo' },
    icon: 'mail',
    text: 'nicorioso@gmail.com',
    href: 'mailto:nicorioso@gmail.com',
  },
  {
    label: { en: 'WhatsApp', es: 'WhatsApp' },
    icon: 'chat',
    text: '+57 321 873 8945',
    href: 'https://wa.me/573218738945',
  },
  { label: { en: 'GitHub', es: 'GitHub' }, icon: 'code', text: 'nicorioso', href: 'https://github.com/nicorioso' },
  {
    label: { en: 'LinkedIn', es: 'LinkedIn' },
    icon: 'link',
    text: 'Nicolas Rios Osorio',
    href: 'https://www.linkedin.com/in/nicol%C3%A1s-r%C3%ADos-osorio-882556287',
  },
];

/** Perfiles públicos que identifican a la misma persona en los datos estructurados. */
export const profiles = links.flatMap((l) => (l.icon === 'code' || l.icon === 'link') && l.href ? [l.href] : []);
