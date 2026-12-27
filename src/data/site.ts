/**
 * Todo el contenido del portafolio vive aquí.
 *
 * `null` o lista vacía = dato pendiente. En `npm run dev` se ve como aviso; en
 * el build de producción se omite, para no publicar relleno por accidente.
 */
import type { ImageMetadata } from 'astro';
import type { IconName } from '../components/Icon';
import astraInicio from '../assets/proyectos/astramusic-inicio.png';
import astraCola from '../assets/proyectos/astramusic-cola.png';

export interface Project {
  name: string;
  description: string | null;
  tech: string[];
  repo: string | null;
  url: string | null;
  /** Texto del botón de `url`; por defecto "Abrir" */
  urlLabel?: string;
  /** Con capturas, el proyecto ocupa todo el ancho */
  shots?: { src: ImageMetadata; alt: string }[];
  /** true = solo visible en desarrollo */
  draft?: boolean;
}

export const site = {
  /** Se dibuja como wordmark en bloque: solo letras A-Z y espacios. */
  name: 'nicorioso',
  fullName: 'Nicolas Rios Osorio',
  description:
    'Portafolio de Nicolas Rios Osorio, desarrollador de software full stack junior en Medellín, Colombia.',
  role: 'Desarrollador de software full stack junior' as string | null,
  bio: 'Trabajo con .NET, Spring Boot, React y Flutter. En mis prácticas desarrollé un módulo de reservas de viajes en ASP.NET y SQL Server, dentro de la migración de un sistema de ventas de PHP a .NET. Vivo en Medellín y busco mi primera oportunidad profesional en desarrollo web, en Colombia o en el exterior, presencial o remota.' as
    | string
    | null,
};

export const projects: Project[] = [
  {
    name: 'AstraMusic',
    description:
      'Reproductor de música local para Android y Linux, gratuito y de código abierto. Organiza tu biblioteca en playlists, permite reordenar la cola, crear temas propios y exportar playlists con sus audios. Sin anuncios ni suscripciones.',
    tech: ['Flutter', 'Dart', 'Drift'],
    repo: 'https://github.com/nicorioso/AstraMusic',
    url: 'https://github.com/nicorioso/AstraMusic/releases/latest',
    urlLabel: 'Descargar',
    shots: [
      { src: astraInicio, alt: 'Inicio de AstraMusic con playlists y canciones añadidas recientemente' },
      { src: astraCola, alt: 'Reproductor ampliado de AstraMusic junto a la cola de reproducción' },
    ],
  },
  {
    name: 'Carbon',
    description:
      'Mi personalización de Arch Linux y Hyprland: identidad monocromática inspirada en Omarchy, esquinas cuadradas y animaciones discretas. Reúne los dotfiles con su guía de instalación y respaldo. En desarrollo.',
    tech: ['Arch Linux', 'Hyprland', 'Waybar', 'Kitty'],
    repo: 'https://github.com/nicorioso/Carbon',
    url: null,
  },
  {
    name: 'portafolio',
    description:
      'Este sitio. HTML estático con un fondo CRT en GLSL que cambia de tono según la sección, y ventanas en mosaico como las de un escritorio Omarchy.',
    tech: ['Astro', 'Preact', 'TypeScript', 'GLSL'],
    repo: 'https://github.com/nicorioso/PortafolioRetro',
    url: null,
  },
];

export const experience: { title: string; place: string; date: string; points: string[] }[] = [
  {
    title: 'Desarrollador full stack (práctica SENA)',
    place: 'Agencia de Viajes y Turismo Aviatur S.A.S.',
    date: '2026, 6 meses',
    points: [
      'Desarrollé un módulo de reservas de viajes con ASP.NET Framework 4.8 y SQL Server, dentro de la migración del sistema de ventas de PHP a .NET.',
      'Implementé los procedimientos almacenados del módulo en SQL Server.',
      'Consumí y validé APIs con Postman.',
      'Trabajé junto a un desarrollador senior y apliqué sus revisiones de código.',
    ],
  },
  {
    title: 'Desarrollador web',
    place: 'Proyecto independiente',
    date: '2025',
    points: [
      'Desarrollé una aplicación web con React y Spring Boot para que una empresa local vendiera sus productos en línea.',
    ],
  },
];

export const education: { title: string; place: string; date: string }[] = [
  { title: 'Tecnólogo en Análisis y Desarrollo de Software', place: 'SENA, Colombia', date: '2024-2026' },
  { title: 'Técnico en Programación de Software', place: 'SENA, Colombia', date: '2023' },
];

export const stack: { group: string; items: string[] | null }[] = [
  { group: 'Lenguajes', items: ['C#', 'Java', 'Python', 'Dart', 'Rust', 'JavaScript', 'HTML', 'CSS'] },
  { group: 'Frameworks', items: ['.NET', '.NET Framework 4.8', 'Blazor', 'Spring Boot', 'React', 'Flutter'] },
  { group: 'Bases de datos', items: ['SQL Server'] },
  {
    group: 'Herramientas',
    items: ['Linux', 'Git', 'Docker', 'Postman', 'VS Code', 'Visual Studio', 'Codex', 'Claude Code'],
  },
  { group: 'Idiomas', items: ['Español (nativo)', 'Inglés (básico)'] },
];

/** `text` es lo que se lee; `href`, el destino (para correo, `mailto:...`). */
export const links: { label: string; icon: IconName; text: string; href: string | null }[] = [
  { label: 'Correo', icon: 'mail', text: 'nicorioso@gmail.com', href: 'mailto:nicorioso@gmail.com' },
  { label: 'WhatsApp', icon: 'chat', text: '+57 321 873 8945', href: 'https://wa.me/573218738945' },
  { label: 'GitHub', icon: 'code', text: 'nicorioso', href: 'https://github.com/nicorioso' },
  {
    label: 'LinkedIn',
    icon: 'link',
    text: 'Nicolas Rios Osorio',
    href: 'https://www.linkedin.com/in/nicol%C3%A1s-r%C3%ADos-osorio-882556287',
  },
];
