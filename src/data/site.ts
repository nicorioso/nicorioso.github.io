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
import astraMovilInicio from '../assets/proyectos/astramusic-android-inicio.jpg';
import astraMovilPlaylist from '../assets/proyectos/astramusic-android-playlist.jpg';
import astraMovilReproductor from '../assets/proyectos/astramusic-android-reproductor.jpg';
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
  /** Ejemplo de una corrección a la IA, en el README de cada idioma. */
  aiReview: {
    en: `${REPO}/blob/main/README.md#working-with-ai`,
    es: `${REPO}/blob/main/README.es.md#trabajo-con-ia`,
  } satisfies Text,
  /** PDF dentro de `public/`, uno por idioma. Sin datos de terceros. */
  cv: { en: 'cv/Nicolas-Rios-Osorio-CV-en.pdf', es: 'cv/Nicolas-Rios-Osorio-CV-es.pdf' } as Text | null,
  role: {
    en: 'Junior full stack developer',
    es: 'Desarrollador full stack junior',
  } satisfies Text,
  description: {
    en: 'Portfolio of Nicolas Rios Osorio, a junior full stack developer in Medellín, Colombia. ASP.NET, SQL Server, Spring Boot, React, Flutter and Python.',
    es: 'Portafolio de Nicolas Rios Osorio, desarrollador full stack junior en Medellín, Colombia. ASP.NET, SQL Server, Spring Boot, React, Flutter y Python.',
  } satisfies Text,
  /** A quién ayuda y con qué: se lee antes que la experiencia. */
  pitch: {
    en: 'I help teams build and modernize web applications, from the frontend to the database.',
    es: 'Ayudo a equipos a construir y modernizar aplicaciones web, del frontend a la base de datos.',
  } satisfies Text,
  /** La prueba: cada tecnología, junto a lo que se hizo con ella. */
  bio: {
    en: 'During a six-month internship at Aviatur, I worked mainly on the frontend of a booking module with ASP.NET, as part of its sales system migration. I also worked on the backend of TechCol, a team-built store with Spring Boot and React, and released AstraMusic, my Flutter app.',
    es: 'Durante seis meses de práctica en Aviatur desarrollé sobre todo el frontend de un módulo de reservas con ASP.NET, dentro de la migración de su sistema de ventas. También trabajé en el backend de TechCol, una tienda hecha en equipo con Spring Boot y React, y publiqué AstraMusic, mi app en Flutter.',
  } satisfies Text,
  about: {
    en: 'A static site inspired by the Omarchy desktop: tiled windows, square corners and a CRT background written in GLSL that changes tone with each section. The animation stops when the tab is hidden, when paused, or when your system asks for reduced motion. I develop it with Claude Code, under the rules in the repository’s AGENTS.md.',
    es: 'Un sitio estático inspirado en el escritorio Omarchy: ventanas en mosaico, esquinas rectas y un fondo CRT escrito en GLSL que cambia de tono con cada sección. La animación se detiene si la pestaña está oculta, si la pausas o si tu sistema pide menos movimiento. Lo desarrollo con Claude Code, bajo las reglas del archivo AGENTS.md del repositorio.',
  } satisfies Text,
  aboutTech: ['Astro', 'Preact', 'TypeScript', 'GLSL'],
};

/** Lo que un reclutador filtra primero. */
export const status: { label: Text; value: Text }[] = [
  {
    label: { en: 'looking for', es: 'busco' },
    value: { en: 'junior full stack role', es: 'puesto junior full stack' },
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
      {
        src: astraMovilInicio,
        alt: {
          en: 'AstraMusic on Android: home screen with playlists, recently added songs and the mini player',
          es: 'AstraMusic en Android: inicio con playlists, canciones añadidas recientemente y minirreproductor',
        },
      },
      {
        src: astraMovilPlaylist,
        alt: {
          en: 'AstraMusic on Android: a playlist with 18 songs and its play and shuffle buttons',
          es: 'AstraMusic en Android: playlist de 18 canciones con botones para reproducir y mezclar',
        },
      },
      {
        src: astraMovilReproductor,
        alt: {
          en: 'AstraMusic on Android: full screen player with cover art and playback controls',
          es: 'AstraMusic en Android: reproductor a pantalla completa con carátula y controles',
        },
      },
    ],
  },
  {
    name: 'TechCol',
    description: {
      en: 'My SENA graduation project: an online store for computer components, with a public catalog, two-step sign-in, a cart, PayPal sandbox payments and an administration panel. I worked mainly on the backend.',
      es: 'Mi proyecto de grado en el SENA: una tienda en línea de componentes de computador, con catálogo público, acceso en dos pasos, carrito, pagos de prueba con PayPal y panel de administración. Trabajé sobre todo en el backend.',
    },
    role: { en: 'Team graduation project, mainly backend', es: 'Proyecto de grado en equipo, sobre todo backend' },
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
    name: 'MDA_project',
    description: {
      en: 'A web app that publishes an interactive story as a social network wall: characters, threads, replies and clippings. It has a private editorial panel and a read-only API in C# with ASP.NET Core 10, a PostgreSQL database and a public site in Next.js.',
      es: 'Aplicación web que publica una historia interactiva como el muro de una red social: personajes, hilos, respuestas y recortes. Tiene un panel editorial privado y una API de solo lectura en C# con ASP.NET Core 10, base de datos PostgreSQL y un sitio público en Next.js.',
    },
    role: { en: 'Solo project', es: 'Proyecto individual' },
    status: { en: 'In development', es: 'En desarrollo' },
    tech: ['C#', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'Next.js'],
    repos: [{ href: 'https://github.com/nicorioso/MDA_project' }],
    url: null,
    slug: 'mda-project',
  },
  {
    name: 'DescargadorVideos',
    description: {
      en: 'A desktop app in Python for Linux and Windows that downloads YouTube videos and playlists as MKV or MP3, using yt-dlp and FFmpeg. Downloads run on a separate thread, so the interface keeps showing progress and lets you cancel.',
      es: 'Aplicación de escritorio en Python para Linux y Windows que descarga videos y playlists de YouTube en MKV o MP3, con yt-dlp y FFmpeg. La descarga corre en un hilo aparte, así la interfaz sigue mostrando el progreso y permite cancelar.',
    },
    role: { en: 'Solo project', es: 'Proyecto individual' },
    status: { en: '2026', es: '2026' },
    tech: ['Python', 'CustomTkinter', 'yt-dlp', 'FFmpeg'],
    repos: [{ href: 'https://github.com/nicorioso/DescargadorVideos' }],
    url: null,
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
        en: 'Developed mainly the frontend of the travel booking module, with ASP.NET MVC (.NET Framework 4.8) and Razor, as part of the migration of the sales system from PHP to .NET.',
        es: 'Desarrollé sobre todo el frontend del módulo de reservas de viajes, con ASP.NET MVC (.NET Framework 4.8) y Razor, dentro de la migración del sistema de ventas de PHP a .NET.',
      },
      {
        en: 'The module was put into use. It quotes the trip, creates the booking once the client agrees, hands it over to the payments area and completes it after payment.',
        es: 'El módulo se llegó a usar. Cotiza el viaje, crea la reserva cuando el cliente acepta, la pasa al área de pagos y la finaliza tras el pago.',
      },
      {
        en: 'Implemented stored procedures for the module in SQL Server and, in the backend code, the check that the employee is registered and has permission.',
        es: 'Implementé procedimientos almacenados del módulo en SQL Server y, en el código del backend, la validación de que el trabajador esté registrado y tenga permisos.',
      },
      {
        en: 'Consumed and validated APIs with Postman.',
        es: 'Consumí y validé APIs con Postman.',
      },
      {
        en: 'Worked alongside a senior developer, who did most of the testing, and applied their code reviews.',
        es: 'Trabajé junto a un desarrollador senior, que hacía la mayoría de las pruebas, y apliqué sus revisiones de código.',
      },
    ],
  },
  {
    title: { en: 'Web developer', es: 'Desarrollador web' },
    place: { en: 'TechCol, SENA graduation project', es: 'TechCol, proyecto de grado del SENA' },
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
    items: ['C#', 'Java', 'Python', 'Dart', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    group: { en: 'Frameworks', es: 'Frameworks' },
    items: ['.NET', '.NET Framework 4.8', 'Spring Boot', 'React', 'Flutter'],
  },
  { group: { en: 'Databases', es: 'Bases de datos' }, items: ['SQL Server', 'PostgreSQL', 'MySQL', 'SQLite'] },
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
