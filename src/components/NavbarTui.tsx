import { useEffect, useState } from 'preact/hooks';
import {
  THEMES,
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
  sections: { id: string; label: string }[];
}

const time = () =>
  new Date().toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit', hour12: false });

export default function NavbarTui({ sections }: Props) {
  // Valores iniciales idénticos a los del HTML estático; se corrigen al montar.
  const [state, setState] = useState({ section: 'inicio', theme: THEMES[0] as Theme, motion: true });
  const [clock, setClock] = useState('--:--');

  useEffect(() => {
    const read = () =>
      setState({ section: getSection() || 'inicio', theme: getTheme(), motion: isMotionOn() });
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
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      if ((e.target as HTMLElement).closest?.('input, textarea, select, [contenteditable]')) return;
      const target = sections[Number(e.key) - 1];
      if (target) location.hash = target.id;
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sections]);

  const nextTheme = THEMES[(THEMES.indexOf(state.theme) + 1) % THEMES.length]!;

  return (
    <header class="bar">
      <nav aria-label="Secciones">
        <ul class="bar-spaces">
          {sections.map((s, i) => (
            <li key={s.id}>
              <a href={`#${s.id}`} aria-current={state.section === s.id ? 'true' : undefined}>
                <span class="bar-num" aria-hidden="true">{i + 1}</span>
                <span class="bar-label">{s.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <span class="bar-clock">{clock}</span>
      <div class="bar-tools">
        <button type="button" onClick={() => setTheme(nextTheme)} aria-label={`Cambiar tema a ${nextTheme}`}>
          <Icon name="palette" />
          <span class="bar-theme">{state.theme}</span>
        </button>
        <button
          type="button"
          onClick={() => setMotion(!state.motion)}
          aria-label={state.motion ? 'Pausar animaciones' : 'Activar animaciones'}
        >
          <Icon name={state.motion ? 'pause' : 'play'} />
        </button>
      </div>
    </header>
  );
}
