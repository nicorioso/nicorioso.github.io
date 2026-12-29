/** Glifos en rejilla de 16px, inline: sustituyen a una Nerd Font completa. */
const PATHS = {
  code: 'M5 4h2v2H5v1H3v2h2v1h2v2H5v-2H3V9H1V7h2V6h2zM11 4H9v2h2v1h2v2h-2v1H9v2h2v-2h2V9h2V7h-2V6h-2z',
  mail: 'M1 3h14v10H1V3zm2 2v6h10V5h-1v1h-1v1h-1v1H9v1H7V8H6V7H5V6H4V5H3z',
  chat: 'M1 2h14v9H7v1H6v1H5v1H3v-3H1V2zm3 3v1h8V5H4zm0 2v1h5V7H4z',
  link: 'M6 3h7v7h-2V7h-1v1H9v1H8v1H7v1H6v1H5v1H3v-2h1v-1h1V9h1V8h1V7h1V6h1V5H6V3z',
  expand: 'M2 2h5v2H4v3H2V2zm7 0h5v5h-2V4H9V2zM2 9h2v3h3v2H2V9zm10 0h2v5H9v-2h3V9z',
  close: 'M3 3h2v1h1v1h1v1h2V5h1V4h1V3h2v2h-1v1h-1v1h-1v2h1v1h1v1h1v2h-2v-1h-1v-1H9v-1H7v1H6v1H5v1H3v-2h1v-1h1V9h1V7H5V6H4V5H3z',
  play: 'M4 2h2v1h2v1h2v1h2v1h1v4h-1v1h-2v1H8v1H6v1H4V2z',
  pause: 'M3 2h4v12H3V2zm6 0h4v12H9V2z',
  palette: 'M2 2h5v5H2V2zm7 0h5v5H9V2zM2 9h5v5H2V9zm7 0h5v5H9V9z',
} as const;

export type IconName = keyof typeof PATHS;

export default function Icon({ name }: { name: IconName }) {
  return (
    <svg class="icon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path fill="currentColor" fill-rule="evenodd" d={PATHS[name]} />
    </svg>
  );
}
