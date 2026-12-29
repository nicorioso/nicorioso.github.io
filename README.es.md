# nicorioso.github.io

[English](README.md) · **Español**

Portafolio de Nicolas Rios Osorio, desarrollador full stack junior en Medellín, Colombia.

**Sitio publicado: [nicorioso.github.io/es](https://nicorioso.github.io/es/)**

[![Inicio del portafolio: ventanas en mosaico de esquinas rectas sobre un fondo CRT naranja](docs/img/inicio-es.webp)](https://nicorioso.github.io/es/)

## Qué es

Un sitio estático y bilingüe que muestra quién soy, qué he construido y cómo contactarme. Su diseño se inspira en el escritorio [Omarchy](https://omarchy.org): ventanas en mosaico, esquinas rectas, letra monoespaciada y un fondo CRT.

Lo desarrollo con Claude Code, bajo las reglas de [AGENTS.md](AGENTS.md).

## Dónde mirar

| Para ver | Abre |
|---|---|
| El fondo CRT, en WebGL y GLSL | [`crt.ts`](src/background/crt.ts) y [`crt-shader.frag`](src/background/crt-shader.frag) |
| El estado que comparten interfaz, CSS y shader | [`desktop.ts`](src/lib/desktop.ts) |
| El contenido tipado en dos idiomas | [`site.ts`](src/data/site.ts) e [`i18n/index.ts`](src/i18n/index.ts) |
| Los temas y estilos, sin framework de CSS | [`tokens.css`](src/styles/tokens.css) y [`retro-dom.css`](src/styles/retro-dom.css) |
| La compilación y el despliegue | [`deploy.yml`](.github/workflows/deploy.yml) |

## Decisiones y costos

### Primero el HTML

Astro genera todas las páginas al compilar. Solo se hidrata la barra de navegación, con Preact. El contenido y los enlaces funcionan sin JavaScript.

**Costo:** cualquier cambio de contenido exige compilar de nuevo. **Beneficio:** la página se puede leer antes de que cargue ningún script.

### Un fondo que no estorba

Un único contexto WebGL dibuja todo el fondo a 24 fotogramas por segundo, y a media resolución en pantallas de alta densidad. Se detiene si la pestaña está oculta, si el visitante lo pausa o si el sistema pide menos movimiento. Sin WebGL por hardware, se dibuja una versión estática con Canvas 2D.

**Costo:** hay que mantener dos formas de dibujar. **Beneficio:** el efecto no depende de una biblioteca gráfica ni de que el visitante tenga GPU.

### Dos idiomas que revisa el compilador

Los textos de la interfaz y los datos del perfil exigen inglés y español. Si falta una traducción, la compilación falla.

**Costo:** cada texto se escribe dos veces, en el mismo cambio. **Beneficio:** ninguna versión se queda atrás sin que se note.

### Sin servicios externos

No hay analítica, CDN, fuentes remotas ni API de terceros. GitHub Pages solo sirve archivos.

**Costo:** no hay formulario de contacto ni datos de visitas. **Beneficio:** hay menos cosas que puedan fallar, y el sitio no rastrea a quien lo visita.

## Límites por página

| Medida | Límite | Resultado |
|---|---:|---:|
| Primera carga | 200 KB | unos 170 KB en el inicio, la más pesada |
| JavaScript comprimido | 25 KB | unos 15 KB, con lo escrito en el HTML |
| Cambios de diseño (CLS) | 0,1 | 0 |
| LCP en un móvil simulado | 2,5 s | unos 2,1 s en el inicio y en los casos |

Medido el 29 de diciembre de 2026 en el sitio publicado, en Chromium y sin caché. El LCP es la mediana de cinco cargas a 412 px de ancho, con una red 4G lenta (1,47 Mbps y 562 ms de latencia) y un procesador cuatro veces más lento. Lo demás se midió a 1440 px.

**Se comprueba solo:** cada push a `dev` revisa tipos, enlaces internos, igualdad entre idiomas y límite de JavaScript, sin publicar ([`validate.yml`](.github/workflows/validate.yml)).

**Falta:** el sitio no tiene pruebas automáticas de interfaz, y no consta una prueba con lector de pantalla. Lo pendiente está en [ROADMAP.md](ROADMAP.md).

## Ejecutarlo

Necesita Node.js 22.23.4 o posterior. El despliegue usa Node.js 24.

```sh
git clone https://github.com/nicorioso/nicorioso.github.io.git
cd nicorioso.github.io
npm ci
npm run dev      # desarrollo; muestra también los datos pendientes
npm run build    # comprueba tipos y genera dist/
npm run preview  # sirve dist/ como en producción
npm run verify   # revisa enlaces, idiomas y peso del JavaScript en dist/
```

## Cambiar el contenido

| Qué | Dónde |
|---|---|
| Perfil, proyectos, experiencia, stack y enlaces | `src/data/site.ts` |
| Casos de estudio | `src/content/projects/{en,es}/<slug>.md` |
| Textos de la interfaz | `src/i18n/index.ts` |

- El inglés se publica en `/` y el español en `/es/`. Un proyecto con `slug` necesita su caso en ambos idiomas.
- Un valor `null` o un proyecto con `draft: true` se ve en desarrollo y se omite en producción.
- Cada `<section>` define su fondo con `data-tone` (`accent`, `cool`, `deep` o `hot`) y `data-intensity` (de 0 a 1).
- `public/og.png` (1200 × 630) es la imagen que aparece al compartir el sitio. Es un archivo fijo: hay que rehacerlo si cambian el nombre o el rol.

## Publicar

Se trabaja en `dev`. Cada push a `main` compila y publica el sitio con GitHub Actions. En **Settings > Pages > Source**, elige **GitHub Actions**.

El flujo obtiene de GitHub el origen y la ruta base, así que el sitio funciona también bajo una subruta o con un dominio propio.
