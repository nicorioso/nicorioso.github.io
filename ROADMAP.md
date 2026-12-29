# Pendientes

Las reglas están en [AGENTS.md](AGENTS.md). Este archivo registra el estado de las
tareas. La [guía de mejoras](docs/README.md) explica cómo abordar cada una y el
[diagnóstico](docs/evaluacion.md) recoge la evidencia de partida.

## P0 · Presentación y evidencia para backend y .NET

- [x] **01** Preparar el CV público en español e inglés con el propietario.
      Aprobado el 29 de diciembre de 2026. Los PDF están en `public/cv/` y la portada los
      enlaza por idioma. Se regeneran con `privado/cv/generar.py`.
- [x] **02** Enfocar la portada y destacar la práctica en Aviatur.
      Rol «full stack junior», sin énfasis: en Aviatur hizo sobre todo frontend y el
      backend se demuestra en TechCol. Portada, metadatos, imagen y CV coinciden.
- [ ] **04** Incorporar MDA_project con capturas y caso de estudio cuando esté listo.
      El caso y los enlaces a código C# ya están en ambos idiomas. Faltan las capturas.

## P1 · Facilitar la evaluación técnica

- [x] **05** Contar Aviatur como caso con un resultado autorizado.
      En el bloque de experiencia: flujo de reservas, parte propia, quién hacía las
      pruebas y que el módulo se llegó a usar.
- [x] **07** Enlazar ejemplos concretos de código, pruebas y documentación.
      Enlaces permanentes en los tres casos. TechCol distingue el código propio de las
      pruebas de sus compañeros.
- [x] **08** Mostrar la contribución al backend de TechCol.
      Reparto por commits y líneas, y recorrido de la compra en seis pasos enlazados al
      código. Los pasos cumplen la función del diagrama y de su equivalente textual.
- [x] **09** Mejorar el acceso al código y las capturas en móvil.
      Los detalles y los enlaces van antes del artículo y cada captura abre la imagen
      completa, también sin JavaScript. No se añadió otro acceso al destacado en la
      portada móvil: «Ver proyectos» ya lleva a él y el cuadro ocupa toda la pantalla.
- [ ] **10** Alinear GitHub, LinkedIn y el portafolio anterior con el propietario.
      README del perfil y biografía de GitHub listos el 29 de diciembre de 2026. Faltan las
      descripciones de los repositorios. LinkedIn lo lleva el propietario.

## P2 · Verificación y documentación

- [x] **11** Añadir una captura de AstraMusic en Android.
- [ ] **12** Medir el sitio, incluido WebGL en un teléfono real, y AstraMusic.
      LCP del sitio publicado (`c0b82c9`) el 29 de diciembre de 2026, mediana de cinco cargas
      sin caché. Chromium 159 con WebGL, 412 × 823 px, 1,47 Mbps, 562 ms de latencia y
      procesador 4 veces más lento:

      | Página | LCP | Elemento |
      |---|---:|---|
      | Inicio (en / es) | 2,09 / 2,05 s | texto de presentación |
      | Caso de AstraMusic (es) | 2,08 s; antes 2,60 s | primera captura |
      | Caso de TechCol (en) | 2,11 s; antes 2,40 s | primera captura |
      | Caso de MDA_project (en) | 2,08 s | texto |

      CLS de 0 y sin bloqueos del procesador en todas. AstraMusic superaba los 2,5 s: ahora
      la primera captura de cada caso se pide sin esperar. El inicio y MDA_project se
      midieron en `8b41c28`; ese cambio no los toca. Faltan WebGL en un teléfono real y las mediciones de AstraMusic.
- [x] **13** Revisar accesibilidad, lector de pantalla, temas y navegación móvil.
      Revisado el 29 de diciembre de 2026 en Chromium, a 320, 375 y 1440 px, en los tres
      temas: teclado, foco, contraste, tamaños, espaciado de texto, movimiento reducido, sin
      JavaScript y con módulos que no cargan. Corregidos: las ventanas quedaban ocultas si
      fallaba un módulo, el foco no se veía en la sección activa, el cursor parpadeaba sin
      pausa posible, el nombre del botón de tema y los botones móviles de 36 px. Las capturas
      se amplían en una ventana que se cierra con el botón, Esc o tocando fuera.
      El propietario lo probó en su teléfono y dio la tarea por cerrada. No consta una prueba
      con lector de pantalla.
- [x] **14** Completar el README para quienes evalúan el proyecto.
      En inglés, con versión en español: enlace, captura, decisiones con su costo y límites
      medidos. Incluye el LCP; añadir el resto cuando se cierre la 12.
- [x] **15** Validar cambios antes de publicar.
      Hecho el flujo `validate.yml` para `dev` y pull requests, sin permisos de publicación:
      tipos, compilación, rutas, anclas, igualdad entre idiomas, HTML sin JavaScript y peso
      del JavaScript, en la raíz y bajo una subruta. En local detectó diez fallos provocados.
      La primera ejecución en GitHub pasó el 29 de diciembre de 2026. No mide la carga
      total, el LCP ni el CLS: corresponden a la 12.
- [x] **16** Explicar cómo se revisa y prueba el código hecho con asistentes.
      Los casos ya dicen dónde se usó: Codex en AstraMusic y MDA_project, Claude Code en
      este sitio. El README cuenta una corrección real, el cierre de las capturas, con
      commits e imágenes de antes y después. La sección «Este sitio» lo enlaza.

## P3 · Evidencia complementaria

- [ ] **17** Mostrar Carbon y documentar las aportaciones propias.

## Descartadas por decisión del propietario

- **03** Corregir el backend de TechCol: fue su proyecto de grado en el SENA, ya entregado.
  El caso conserva los límites conocidos.
- **06** Indicar en el stack dónde se usó cada tecnología: se probó el 29 de diciembre de
  2026 y no convenció. La sección se queda como estaba.
- **18** Pedir una recomendación profesional.
- Añadir MTI al portafolio: es el proyecto de grado del colegio y es muy antiguo.

## Otros pendientes del proyecto

- [ ] **Orquestador de IA en Rust:** aplazado, en desarrollo. Añadirlo cuando haya una
      versión que mostrar y, entonces, incluir Rust en la presentación del inicio.
      El repositorio `SoftwareMultiagentes` es una versión descartada que el propietario
      borrará; la nueva se hace con Codex y Claude Code.
- [ ] Registrar el sitio en Google Search Console y enviar `sitemap.xml`.
- [ ] Reemplazar el CV antiguo donde se haya subido: incluye datos de la referencia laboral.
