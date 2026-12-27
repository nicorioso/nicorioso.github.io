# Portafolio

Sitio estático con Astro, estética Omarchy y fondo CRT en WebGL.

```sh
npm install
npm run dev      # muestra también los datos pendientes
npm run build    # comprueba tipos y genera dist/
npm run preview
```

## Contenido

Todo está en `src/data/site.ts`. Un valor `null` o un proyecto con `draft: true`
se ve en desarrollo y se omite en producción; las secciones vacías desaparecen
del menú.

## Publicar en GitHub Pages

1. Crea el repositorio en GitHub y sube la rama `main`.
2. En **Settings > Pages > Source**, elige **GitHub Actions**.
3. Si el primer workflow falló por no tener Pages activo, vuelve a lanzarlo.

`deploy.yml` obtiene la ruta base de GitHub, así que sirve igual para
`usuario.github.io`, `usuario.github.io/repo` o un dominio propio.

## Fondo

`src/background/crt.ts` mantiene un único contexto WebGL y lee de cada `<section>`:

- `data-tone`: variable de color de `tokens.css` (`accent`, `cool`, `deep`, `hot`)
- `data-intensity`: de 0 a 1

Sin WebGL por hardware usa Canvas 2D estático. Se detiene con la pestaña oculta,
con `prefers-reduced-motion` o con el botón de pausa.
