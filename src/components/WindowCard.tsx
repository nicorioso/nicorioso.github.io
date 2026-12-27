import type { ComponentChildren } from 'preact';

interface Props {
  title: string;
  /** Texto corto en el extremo derecho del borde */
  meta?: string | undefined;
  /** 2 o 3 si el título de la ventana es también un encabezado */
  heading?: 2 | 3;
  class?: string;
  children?: ComponentChildren;
}

/** Ventana TUI: el título interrumpe el borde superior. Se usa sin hidratar. */
export default function WindowCard({ title, meta, heading, class: extra = '', children }: Props) {
  const Title = heading ? (`h${heading}` as 'h2' | 'h3') : 'p';
  return (
    <article class={`win ${extra}`} data-reveal>
      <header class="win-bar">
        <i class="win-rule is-end" />
        <Title class="win-title">{title}</Title>
        <i class="win-rule" />
        {meta && <span class="win-meta">{meta}</span>}
        {meta && <i class="win-rule is-end" />}
      </header>
      <div class="win-body">{children}</div>
    </article>
  );
}
