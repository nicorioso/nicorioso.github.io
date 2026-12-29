# AGENTS.md

Reglas de trabajo para cualquier persona o agente que modifique este repositorio.
Es la fuente única de verdad: si otro documento la contradice, prevalece este.

## Propósito

Portafolio de Nicolas Rios Osorio, desarrollador de software full stack junior.
Debe conseguir que un reclutador o líder técnico entienda en segundos quién es,
qué ha construido y cómo contactarlo, y que quiera hablar con él.

## Reglas fundamentales

Estas dos reglas no admiten excepciones. Una propuesta que incumpla cualquiera de
ellas se descarta, aunque mejore otro aspecto.

### 1. El diseño es retro e inspirado en Omarchy

La estética forma parte del contenido: muestra la personalidad del desarrollador.
Toda interfaz nueva debe parecer una pieza más del mismo escritorio.

- **Ventanas:** el contenido vive en `WindowCard`, dispuesto en mosaico, con el
  título interrumpiendo el borde superior.
- **Forma:** esquinas rectas, bordes sólidos de `--border` y separación `--gap`.
  Sin sombras difusas, degradados decorativos, cristal esmerilado ni tarjetas
  redondeadas.
- **Tipografía:** JetBrains Mono en todo el sitio.
- **Color:** solo variables de `src/styles/tokens.css`. Los temas proceden de
  Omarchy, y todo cambio debe funcionar en todos ellos.
- **Movimiento:** breve y por pasos (`--snap`), nunca suave ni elástico. Siempre
  se puede pausar y respeta `prefers-reduced-motion`.
- **Fondo:** un único shader CRT que acompaña al contenido y no compite con él.
- **Iconos:** pixelados, en rejilla de 16 px, dentro de `Icon.tsx`.

El estilo nunca justifica un texto ilegible, una navegación confusa o esconder
información útil para quien contrata.

### 2. El sitio se optimiza al máximo para GitHub Pages

La salida es exclusivamente estática y debe funcionar sin servicios externos.

- **Stack cerrado:** Astro, Preact, TypeScript, CSS y GLSL. No se añaden
  dependencias, frameworks, CDN, analítica, fuentes remotas ni API de terceros.
  Si algo parece necesitarlos, primero se resuelve con Astro o con la plataforma web.
- **Excepción:** una dependencia nueva requiere aprobación expresa del propietario,
  con el problema que resuelve, su peso y la alternativa sin ella.
- **Sin servidor:** nada de SSR, middleware, funciones, redirecciones de servidor
  ni cabeceras HTTP personalizadas. GitHub Pages no los ofrece.
- **HTML primero:** el contenido debe leerse y los enlaces deben funcionar sin
  JavaScript. Solo se hidrata lo que requiere interacción.
- **Rutas:** los enlaces internos se crean con `src/i18n/index.ts`, que aplica
  `BASE_PATH`. No se escriben rutas absolutas a mano.
- **Imágenes:** en `src/assets/` y con `astro:assets`. En `public/` solo van
  archivos que necesitan una URL fija.

| Presupuesto por página | Límite |
|---|---:|
| Transferencia de la primera carga | 200 KB |
| JavaScript comprimido | 25 KB |
| LCP en móvil simulado | 2,5 s |
| CLS | 0,1 |

## Contenido

- **Veracidad:** no se inventan ni se inflan cifras, funciones, cargos, niveles o
  resultados. Todo dato debe poder comprobarse o haberlo confirmado el propietario.
- **Datos pendientes:** se declaran como `null`. Se avisan en desarrollo y se
  omiten en producción. Nunca se publica texto de relleno.
- **Idiomas:** el inglés es el predeterminado (`/`) y el español vive en `/es/`.
  Todo texto visible, alternativo o de metadatos se entrega en ambos idiomas y en
  el mismo cambio.
- **Redacción:** frases directas y concretas. Los casos de estudio explican
  problema, rol, decisiones con su costo, límites y resultados.
- **Confidencialidad:** de los empleadores solo se cuenta lo que ya es público o
  está autorizado. No se incluyen código, datos ni capturas internas.
- **`privado/`:** contiene datos personales, está excluido de Git y no se copia,
  cita ni publica sin autorización expresa.

## Accesibilidad

El mínimo es WCAG 2.2 nivel AA:

- contraste de 4,5:1 en texto y de 3:1 en controles, en todos los temas;
- navegación completa con teclado y foco siempre visible;
- objetivos táctiles de 24 × 24 px como mínimo y de 44 × 44 px cuando sea posible;
- atajos de una sola tecla desactivables;
- encabezados en orden, `lang` correcto y texto alternativo descriptivo.

## Estructura

| Ruta | Responsabilidad |
|---|---|
| `src/data/site.ts` | Perfil, proyectos, experiencia, stack y enlaces, en ambos idiomas |
| `src/content/projects/{en,es}/` | Casos de estudio en Markdown |
| `src/i18n/index.ts` | Idiomas, textos de interfaz y construcción de rutas |
| `src/views/` | Páginas completas compartidas por los dos idiomas |
| `src/pages/` | Rutas; solo eligen idioma y vista |
| `src/components/` | Piezas de interfaz |
| `src/lib/desktop.ts` | Estado compartido: tema, movimiento, atajos y sección |
| `src/background/` | Fondo CRT en WebGL, con alternativa en Canvas 2D |
| `src/styles/` | Variables de diseño y estilos |
| `scripts/verify.mjs` | Revisión del sitio compilado; la ejecuta GitHub en cada push a `dev` |

## Código

- TypeScript estricto; sin `any` ni errores silenciados.
- La solución más simple que funcione. Sin abstracciones para un caso hipotético.
- Se reutilizan los componentes y variables existentes antes de crear otros.
- Los comentarios se escriben en español y explican el motivo, no lo evidente.
- El estado compartido vive en los `data-*` de `<html>` mediante `desktop.ts`.

## Flujo de trabajo

1. Se trabaja en `dev`. `main` publica el sitio: no se modifica directamente.
2. Se hacen cambios pequeños, con un solo propósito y sin tocar trabajo ajeno.
3. No se hace commit, push, merge ni despliegue sin petición del propietario.
4. Los mensajes de commit van en español, en presente y describen el resultado.
5. Las tareas aplazadas se registran en `ROADMAP.md`.

```sh
npm ci           # instala las versiones fijadas
npm run dev      # desarrollo, con avisos de datos pendientes
npm run build    # comprueba tipos y genera dist/
npm run preview  # sirve dist/ como en producción
npm run verify   # revisa enlaces, idiomas y peso del JavaScript en dist/
```

## Definición de terminado

- [ ] `npm run build` termina sin errores ni advertencias nuevas.
- [ ] La interfaz se revisó a 320, 375 y 1440 px, sin desplazamiento horizontal.
- [ ] Funciona en los dos idiomas, en todos los temas y con el movimiento en pausa.
- [ ] Se comprobó con teclado y la consola no muestra errores.
- [ ] Los enlaces internos funcionan en la raíz y bajo una subruta.
- [ ] Se respetan el presupuesto de rendimiento y las dos reglas fundamentales.
- [ ] Lo que no se pudo comprobar se comunica de forma explícita.
