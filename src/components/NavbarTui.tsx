import { useEffect, useState } from 'preact/hooks';
import {
  THEMES,
  areKeysOn,
  getSection,
  getTheme,
  isMotionOn,
  onDesktopChange,
  setMotion,
  setTheme,
  type Theme,
} from '../lib/desktop';
import Icon from './Icon';

interface Props {
  sections: { id: string; label: string; href: string }[];
  /** Sección marcada en el HTML estático */
  current: string;
  /** La misma página en el otro idioma */
  alt: { lang: string; href: string; label: string };
  labels: Record<'sections' | 'switchTheme' | 'pause' | 'resume', string>;
}

const time = () =>
  new Date().toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit', hour12: false });

export default function NavbarTui({ sections, current, alt, labels }: Props) {
  // Valores iniciales idénticos a los del HTML estático; se corrigen al montar.
  const [state, setState] = useState({ section: current, theme: THEMES[0] as Theme, motion: true });
  const [clock, setClock] = useState('--:--');

  useEffect(() => {
    const read = () =>
      setState({ section: getSection() || current, theme: getTheme(), motion: isMotionOn() });
    read();
    return onDesktopChange(read);
  }, []);

  useEffect(() => {
    const tick = () => setClock(time());
    tick();
    const id = setInterval(tick, 5000);
    return () => clearInterval(id);
  }, []);

  // 1..n saltan de sección, como los workspaces de Hyprland.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!areKeysOn() || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      if ((e.target as HTMLElement).closest?.('input, textarea, select, [contenteditable]')) return;
      if (document.querySelector('dialog[open]')) return;
      const target = sections[Number(e.key) - 1];
      if (target) location.href = target.href;
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sections]);

  const nextTheme = THEMES[(THEMES.indexOf(state.theme) + 1) % THEMES.length]!;

  // Al cambiar de idioma se conserva la sección, salvo en el inicio de la página.
  const keepsHash = sections[0]!.href.startsWith('#') && state.section !== sections[0]!.id;

  return (
    <header class="bar">
      <nav aria-label={labels.sections}>
        <ul class="bar-spaces">
          {sections.map((s, i) => (
            <li key={s.id}>
              <a href={s.href} aria-current={state.section === s.id ? 'true' : undefined}>
                <span class="bar-num" aria-hidden="true">{i + 1}</span>
                <span class="bar-label">{s.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <span class="bar-clock">{clock}</span>
      <div class="bar-tools">
        <a
          class="bar-lang"
          href={keepsHash ? `${alt.href}#${state.section}` : alt.href}
          lang={alt.lang}
          hreflang={alt.lang}
          aria-label={alt.label}
        >
          {alt.lang.toUpperCase()}
        </a>
        <button type="button" onClick={() => setTheme(nextTheme)} aria-label={`${state.theme}. ${labels.switchTheme} ${nextTheme}`}>
          <Icon name="palette" />
          <span class="bar-theme">{state.theme}</span>
        </button>
        <button
          type="button"
          onClick={() => setMotion(!state.motion)}
          aria-label={state.motion ? labels.pause : labels.resume}
        >
          <Icon name={state.motion ? 'pause' : 'play'} />
        </button>
      </div>
    </header>
  );
}
