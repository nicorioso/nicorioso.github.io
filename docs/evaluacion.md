# Evaluación desde selección técnica

Revisión del 28 de diciembre de 2026 sobre `dev` en `9a93cfa`. El
[plan de mejoras](README.md) traduce estas observaciones en tareas numeradas.
Antes de aplicar una recomendación, contrastarla con la versión actual.

## Decisión de entrevista

**Invitaría a Nicolas a una primera entrevista junior, especialmente para
backend.** La práctica empresarial, un proyecto grupal con responsabilidades
delimitadas y un producto propio publicado según su caso dan material para una
conversación técnica. La principal duda para una vacante .NET es dónde revisar
código C# de su autoría.

La revisión incluyó fuentes, documentación, capturas y el HTML disponible en
`dist/`. Las funciones, pruebas y publicaciones de proyectos externos son
declaraciones de sus casos de estudio. Quedaron fuera la auditoría de esos
repositorios, la comprobación de perfiles externos y las pruebas en navegador,
lector de pantalla y dispositivos reales.

### Valoración subjetiva de partida

| Aspecto | Sobre 10 | Motivo |
|---|---:|---|
| Primera impresión | 8 | Identidad y rol reconocibles |
| Claridad profesional | 7 | Compiten backend, web y móvil |
| Experiencia laboral | 8 | Práctica pertinente con pocos resultados descritos |
| Proyectos | 8 | Problemas técnicos concretos y límites explícitos |
| Profundidad técnica | 8,5 | Decisiones explicadas con sus costos |
| Código del sitio | 8,5 | Organización proporcionada al proyecto |
| Documentación | 8 | Buenos casos de estudio y guía de mantenimiento |
| Experiencia de usuario | 7,5 | Acciones claras con fricciones en móvil |
| Accesibilidad | 7,5 | Estimación de implementación pendiente de validación |
| Facilidad de contratación | 6,5 | Falta CV descargable |
| Diferenciación | 9 | Identidad Omarchy coherente con Carbon |
| Global junior | 8 | Candidato que merece una conversación técnica |

Estas notas expresan juicio editorial. Para evaluar una mejora, usar los
criterios de cierre del plan y las mediciones correspondientes.

## Primera lectura y orientación laboral

[La portada](../src/views/HomePage.astro) y [los datos](../src/data/site.ts)
permiten identificar nombre, rol, Medellín, modalidad presencial o remota,
inglés básico y contacto. Hay acceso a proyectos, correo, WhatsApp, GitHub y
LinkedIn. El selector de idioma y los casos completos en inglés favorecen
la revisión internacional. El inglés básico puede limitar vacantes que exijan
conversación frecuente. Mantener el nivel confirmado.

La promesa «Ayudo a empresas a convertir sus procesos en aplicaciones web,
sistemas internos y apps móviles» abarca tres áreas. «Primer empleo profesional»
puede hacer que pase inadvertida la práctica. Aviatur aparece en la biografía,
pero su detalle llega después de los tres proyectos. AstraMusic está destacado
y `site.cv` es `null`. Un reclutador interesado en .NET debe buscar por su
cuenta evidencia adicional. Ver tareas 01, 02, 04 y 05.

| Ajuste percibido | Puestos | Evidencia y dudas |
|---|---|---|
| Alto | Backend junior y full stack junior | APIs, SQL, pagos, colaboración y experiencia empresarial |
| Medio-alto | .NET junior | Aviatur con Framework 4.8. Falta muestra pública de C# y evidencia de .NET moderno |
| Medio-alto | Java junior | TechCol permite discutir Spring Boot y reglas de negocio |
| Medio-alto | Flutter junior | AstraMusic muestra autonomía. Falta la experiencia visual Android |
| Medio | Frontend junior | El sitio permite revisar código. La contribución propia a React queda menos clara |
| Bajo | DevOps junior | Docker, Linux y Actions con profundidad operativa poco documentada |
| Bajo | Rust junior | El orquestador está aplazado |

### Propuesta de portada

Borradores para la tarea 02, sujetos a la orientación laboral que confirme
Nicolas. Conservar el nombre, las ventanas y los enlaces de contacto. Valorar
una ventana breve de experiencia reciente si ayuda a localizar Aviatur sin
duplicar la introducción.

**Español**

> Desarrollador full stack junior · Backend y .NET
>
> Durante seis meses de práctica en Aviatur desarrollé un módulo de reservas
> con ASP.NET Framework y SQL Server como parte de la migración del sistema
> de ventas.
>
> También trabajé en pagos y autenticación con Spring Boot y publiqué
> AstraMusic, mi aplicación para Android y Linux.
>
> Medellín, Colombia · Disponible para trabajo presencial o remoto.

**English**

> Junior Full Stack Developer · Backend & .NET
>
> During a six-month internship at Aviatur, I built a booking module with
> ASP.NET Framework and SQL Server as part of a sales system migration.
>
> I also worked on payments and authentication with Spring Boot and released
> AstraMusic, my app for Android and Linux.
>
> Medellín, Colombia · Available for on-site or remote work.

Acciones sugeridas cuando estén disponibles los PDF: «Ver proyectos»,
«Descargar CV», «Contactar» y sus equivalentes «View projects», «Download CV»,
«Contact me». En el estado, valorar «Busco una posición junior backend o full
stack con .NET» y «Looking for a junior backend or full stack role with .NET».

## Evidencia por experiencia y proyecto

### Aviatur · tareas 02 y 05

La [experiencia](../src/data/site.ts) identifica práctica SENA de seis meses
en 2026, migración de PHP a .NET, reservas, procedimientos almacenados,
Postman y revisiones de un desarrollador senior. Trabajar sobre un sistema
existente es relevante para empresas que mantienen aplicaciones empresariales.

Faltan el alcance preciso del flujo, cómo se validó y hasta dónde llegó la
entrega. Una integración comprobada o un comportamiento preservado pueden
servir como resultado si se confirman y se autoriza su divulgación.

Posible síntesis con los datos disponibles:

> Durante seis meses participé en la migración del sistema de ventas de
> Aviatur de PHP a .NET. Desarrollé un módulo de reservas de viajes con
> ASP.NET Framework 4.8 y SQL Server, implementé sus procedimientos almacenados
> y validé integraciones con Postman. Trabajé junto a un desarrollador senior
> e incorporé sus revisiones de código.

### AstraMusic · 9/10 en presentación · tareas 07, 11 y 12

El [caso](../src/content/projects/es/astramusic.md) atribuye a Nicolas la
interfaz, el modelo de datos, la reproducción y la publicación de la versión
1.3.0 para Android y Linux x86-64 con licencia MIT. Es la evidencia más fuerte
de autonomía. Hay enlaces a código y descarga.

Conservar los ejemplos de conversión de filas Drift a modelos de dominio,
mezcla reversible de la cola y exportación ZIP con manifiesto, audio y reversión
ante fallos. La ventana de 100 canciones de la interfaz convive con una
sincronización que carga el catálogo completo. El historial crece sin política
de retención y el contador registra inicios. Estas distinciones demuestran
criterio al explicar los límites.

Las dos capturas son de escritorio. Faltan una vista Android, enlaces a pruebas
representativas y mediciones que permitan evaluar el crecimiento de memoria.

### TechCol · 7/10 en presentación · tareas 03, 07 y 08

El [caso](../src/content/projects/es/techcol.md) identifica agosto de 2025 a
abril de 2026, trabajo grupal y responsabilidad principal en PayPal sandbox,
verificación por correo y SMS, tokens y preparación del despliegue. Atribuye
la interfaz, reportes y mayoría de pruebas a compañeros. Conservar ese reparto.
Las 61 pruebas declaradas son del backend del equipo. También se mencionan
OpenAPI y Dockerfiles.

Calcular el total en servidor y explicar la renovación de sesiones son buenos
puntos de entrevista. El caso declara que el valor en COP se interpreta como USD,
se omiten IVA y envío y la compra no verifica ni descuenta existencias. Esto
afecta la confianza en una función central. Comprobar un identificador previo
de PayPal deja abierta la pregunta sobre confirmaciones concurrentes. También
se declaran migraciones sin versionar y ausencia de pruebas del frontend.

El [catálogo](../src/assets/proyectos/techcol-catalogo.png) muestra «ITEM» en
las tarjetas. El [panel](../src/assets/proyectos/techcol-admin.png) comunica
mejor precios, existencias y acciones. Ambas imágenes muestran principalmente
la interfaz, mientras la contribución más relevante fue el backend.

### Carbon · 6/10 en presentación · tarea 17

La ficha describe Arch Linux, Hyprland, Waybar, Kitty, dotfiles y guía de
instalación y respaldo. Su identidad monocromática conecta con la estética
del sitio. Falta una captura para apreciar el resultado visual y una explicación
de qué configuró o automatizó Nicolas. Mantenerlo como proyecto complementario.

### Tecnologías · tarea 06

| Contexto | Evidencia presentada |
|---|---|
| Aviatur | C#, ASP.NET Framework 4.8, SQL Server, Postman |
| TechCol | Java, Spring Boot, MySQL, Docker. Delimitar la contribución en React |
| AstraMusic | Flutter, Dart, Drift, SQLite |
| Portafolio | Astro, Preact, TypeScript y GLSL. TypeScript falta en la lista principal |
| Carbon | Linux y personalización del entorno |
| Pendiente de contextualizar | Python y Blazor carecen de ejemplo visible. Rust figura en el stack y su proyecto sigue aplazado |

## El sitio como muestra de ingeniería · 8,5/10

- **Arquitectura.** Datos centralizados, rutas pequeñas, vistas compartidas,
  componentes reutilizables y Markdown por idioma. El tipo `Text` en
  [i18n](../src/i18n/index.ts) exige claves en ambos idiomas. La
  [colección](../src/content.config.ts) valida la descripción con Zod y la
  [vista del caso](../src/views/CasePage.astro) falla si falta el Markdown.
  El modelo permite una ficha visible con descripción nula. Las fichas actuales
  tienen descripción. Evaluar esa combinación en la tarea 15.
- **Identidad.** [WindowCard](../src/components/WindowCard.tsx), las
  [paletas](../src/styles/tokens.css), la fuente local y el
  [fondo CRT](../src/background/crt.ts) forman una identidad coherente.
  Conservar hidratación selectiva, alternativa Canvas 2D y preferencias en
  [desktop.ts](../src/lib/desktop.ts). La sección [Este sitio](../src/components/SystemPanel.astro)
  enlaza al código y al shader.
- **Rendimiento.** La salida local existente contenía seis HTML, imágenes WebP
  en varias resoluciones, fuente de unos 39 KB y CSS de unos 9,4 KB sin comprimir.
  La suma de JS externo comprimido individualmente con gzip fue de 15 737 bytes.
  Excluye scripts en línea. El panel suma cuerpos codificados, incluidos
  recursos de caché. La transferencia inicial efectiva, LCP, CLS y costo móvil
  siguen pendientes de medición. Objetivos por página: 200 KB iniciales, 25 KB
  de JS comprimido, LCP móvil de 2,5 s y CLS de 0,1. Ver tarea 12.
- **Entrega.** El [workflow](../.github/workflows/deploy.yml) ejecuta
  `npm ci` y `npm run build` en pushes a main y por ejecución manual.
  Falta validación automática en dev o PR y una suite propia visible. El
  [README](../README.md) explica mantenimiento, idiomas, despliegue y fondo.
  Faltan acceso directo al sitio y evidencia visual para evaluar desde GitHub.
  Ver tareas 14 y 15.

## Navegación y accesibilidad · tareas 09 y 13

La [barra](../src/components/NavbarTui.tsx) da acceso a cinco secciones,
idioma, tema y pausa. La comprobación estática de los seis HTML locales no
detectó rutas internas ni anclas ausentes. Hay enlace de salto, foco visible,
textos alternativos, atajos desactivables y preferencias de movimiento.

| Observación comprobable en el código | Riesgo a verificar |
|---|---|
| El [CSS](../src/styles/retro-dom.css) oculta el destacado por debajo de 60 rem | Menor visibilidad del acceso directo en móvil |
| Barra móvil en dos filas y texto mínimo de 0,6875 rem, unos 11 px | Comodidad de lectura a 320 y 375 px |
| Capturas originales de 1896 × 974 recortadas a 4:3 desde la izquierda | Se pierde cerca del 31 % del ancho, incluida parte de la cola y acciones administrativas |
| [Shots](../src/components/Shots.astro) carece de enlace a la imagen íntegra | Dificultad para examinar detalles |
| El panel de enlaces sigue al artículo en el HTML del caso | En una columna el código queda después de todo el texto |
| El cursor se anima con CSS y la pausa depende de JS | Parpadeo sin control operativo si se deshabilita JS |
| El script inicial activa movimiento y otro módulo añade `.is-in` | Si falla el segundo, las ventanas pueden quedar con opacidad cero |
| Algunos títulos de ventana son párrafos | Verificar orientación con lector de pantalla |
| [BaseLayout](../src/layouts/BaseLayout.astro) fija en inglés el texto alternativo de Open Graph | Metadato sin traducir en español |

## Preguntas para preparar la entrevista

Responder con una decisión concreta, su motivo y una forma de comprobar el
resultado. Usar ejemplos públicos o autorizados.

1. ¿Qué parte del módulo de reservas implementaste personalmente?
2. ¿Cómo comprobaste el comportamiento migrado desde PHP?
3. ¿Qué cambiaste después de una revisión del desarrollador senior?
4. ¿Por qué usaste procedimientos almacenados y qué implicaciones tuvieron?
5. ¿Cómo detectaste el problema de moneda y qué prueba lo habría identificado?
6. ¿Qué ocurre si dos personas compran la última unidad?
7. ¿Cómo evitas duplicados y qué ocurre si falla el registro tras confirmar el pago?
8. ¿Qué pruebas de TechCol escribiste personalmente?
9. ¿Cómo se revierte una importación fallida de AstraMusic?
10. ¿Cómo recuperas el orden si alguien añade canciones durante la mezcla?
11. ¿Cómo cambia la memoria al sincronizar bibliotecas grandes?
12. ¿Por qué elegiste Astro y Preact y qué parte necesita JavaScript?
13. ¿Cómo verificas las sugerencias de Codex o Claude Code?
