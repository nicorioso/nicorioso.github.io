# nicorioso.github.io

Portafolio de Nicolas Rios Osorio. Sitio estático y bilingüe hecho con Astro, con
estética de escritorio Omarchy y fondo CRT en WebGL.

```sh
npm ci
npm run dev      # muestra también los datos pendientes
npm run build    # comprueba tipos y genera dist/
npm run preview
```

Antes de cambiar algo, lee [AGENTS.md](AGENTS.md). Las tareas aplazadas están en
[ROADMAP.md](ROADMAP.md). La [guía de mejoras](docs/README.md) reúne la evaluación
del portafolio y los criterios para completar cada tarea.

## Contenido

| Qué | Dónde |
|---|---|
| Perfil, proyectos, experiencia, stack y enlaces | `src/data/site.ts` |
| Casos de estudio | `src/content/projects/{en,es}/<slug>.md` |
| Textos de la interfaz | `src/i18n/index.ts` |

El inglés se publica en `/` y el español en `/es/`. Un texto sin traducir no compila,
y un proyecto con `slug` necesita su caso en ambos idiomas.

Un valor `null` o un proyecto con `draft: true` se ve en desarrollo y se omite en
producción.

`public/og.png` (1200 x 630) es la imagen que aparece al compartir el sitio. Es un
archivo fijo: hay que rehacerlo si cambian el nombre o el rol.

## Publicar en GitHub Pages

1. El repositorio debe llamarse `nicorioso.github.io` para publicarse en la raíz.
2. En **Settings > Pages > Source**, elige **GitHub Actions**.
3. Cada push a `main` compila y publica.

`deploy.yml` obtiene de GitHub el origen y la ruta base, así que el sitio funciona
también bajo una subruta o con un dominio propio.

## Fondo

`src/background/crt.ts` mantiene un único contexto WebGL y lee de cada `<section>`:

- `data-tone`: variable de color de `tokens.css` (`accent`, `cool`, `deep`, `hot`)
- `data-intensity`: de 0 a 1

Sin WebGL por hardware usa Canvas 2D estático. Se detiene con la pestaña oculta,
con `prefers-reduced-motion` o con el botón de pausa.
