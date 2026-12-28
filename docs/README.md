# Plan de mejora del portafolio

El objetivo es que quien contrata pueda identificar en segundos el puesto buscado,
comprobar una contribución técnica propia y contactar a Nicolas. La orientación
propuesta es full stack junior con énfasis en backend y .NET. El
[diagnóstico](evaluacion.md) explica los motivos y contiene ejemplos de redacción.

## Trabajar por sesiones con Claude

Copia esta petición y cambia el número para elegir otra tarea.

> Lee AGENTS.md, CLAUDE.md, ROADMAP.md y docs/README.md. Trabaja únicamente en
> la tarea 02. Consulta su evidencia en docs/evaluacion.md y contrástala con
> el código actual. Aplica la mejora en ambos idiomas y comprueba los criterios
> de cierre. Actualiza ROADMAP.md con lo verificado y lo pendiente. Resume los
> archivos cambiados, las pruebas y cualquier dato que falte. Deja el commit
> para cuando te lo pida.

Empieza por **02** si aún faltan los PDF. **06** y **09** también se pueden
abordar desde este repositorio. Para retomar una tarea parcial, consulta la
nota bajo su casilla en [ROADMAP.md](../ROADMAP.md). Marca la casilla al
cumplir el criterio de cierre. Si queda trabajo, anota qué se comprobó, qué
falta y dónde continuar. Conserva el diagnóstico como referencia histórica.

[AGENTS.md](../AGENTS.md) rige cada cambio. Aplica su definición de terminado
a los cambios del sitio. Incluye las comprobaciones pendientes en el informe.
Los cambios en otros repositorios, perfiles y mensajes a terceros requieren
su propio encargo. Las estimaciones son horas de trabajo, sin tiempos de espera.

## P0 · Presentación y evidencia para backend y .NET

### 01 · CV público

**Impacto muy alto · 3–6 h.** Facilita compartir la candidatura.

Preparar con el propietario una página por idioma, texto seleccionable, datos
de contacto actualizados y sin datos de terceros. Confirmar la dirección nueva.
Describir TechCol como proyecto en equipo de 2025–2026, sin atribuirlo a una
empresa local. Guardar los PDF aprobados en `public/`. Adaptar `site.cv` en
[src/data/site.ts](../src/data/site.ts) para seleccionar por idioma y usar
`asset()` en [HomePage.astro](../src/views/HomePage.astro).

**Cierre.** Cada portada abre el PDF correcto desde la raíz y una subruta.
Una versión pendiente sigue el tratamiento de datos faltantes de AGENTS.md.

### 02 · Portada y Aviatur

**Impacto muy alto · 1–2 h.** Aclara el puesto y la experiencia desde el inicio.

Revisar `role`, `pitch`, `bio` y `status` en `site.ts` con los
[ejemplos bilingües](evaluacion.md#propuesta-de-portada). Priorizar la práctica
de seis meses, el módulo de reservas y las tecnologías. Conservar las acciones
de proyectos y contacto. Si cambia el rol, revisar también `public/og.png`,
los metadatos y sus traducciones.

**Cierre.** En móvil y escritorio se identifica el rol, el carácter de práctica
y una contribución concreta al leer la introducción. La información del puesto
coincide entre portada, título, vista previa al compartir y CV disponible.

### 03 · Integridad de las compras en TechCol

**Impacto muy alto · 12–32 h.** Refuerza la confianza en el trabajo de backend.
Requiere acceso al proyecto externo. Dividir en sesiones independientes.

1. Verificar moneda, conversión, IVA y envío frente a las reglas del proyecto.
   Comparar el importe esperado con la orden de PayPal en sandbox.
2. Probar una compra sin stock, dos compras de la última unidad y el reintento
   de una confirmación. Verificar el estado final del pedido y del inventario.
3. Revisar el pendiente previo de generación de códigos con el responsable del
   backend y documentar el comportamiento esperado antes de darlo por resuelto.
4. Vincular pruebas de regresión y la revisión del código que las supera.
   Actualizar por separado los casos [ES](../src/content/projects/es/techcol.md)
   y [EN](../src/content/projects/en/techcol.md) con los resultados comprobados.

**Cierre.** Hay evidencia reproducible para cada corrección. Los casos distinguen
pagos de prueba, contribución propia y límites que siguen vigentes.

### 04 · Caso público de MDA_project

**Impacto muy alto para .NET · 8–24 h si ya funciona.** Permite revisar C#.

Confirmar qué versión es pública, qué hace, qué tecnologías utiliza y cuál fue
el aporte personal. Documentar problema, rol, decisiones, costos, pruebas,
límites y resultado. Incluir capturas en `src/assets/proyectos/`, datos en
`site.ts` y Markdown en ambos idiomas. Valorar su posición frente a AstraMusic
según la calidad de la evidencia disponible.

**Cierre.** Un visitante llega desde el inicio al caso y puede revisar una
decisión de implementación en código público. Mantener el borrador mientras
falte material esencial.

## P1 · Facilitar la evaluación técnica

### 05 · Caso de Aviatur

**Impacto alto · 2–5 h.** Hace evaluable la experiencia empresarial.

Preguntar qué flujo se implementó, cómo se validó la migración, qué cambió
tras una revisión y qué resultado se puede divulgar. Usar el bloque de
experiencia o un caso breve según el material. Preservar la confidencialidad.

**Cierre.** El texto explica una responsabilidad individual, su validación y
un resultado autorizado. Se distingue la práctica del proyecto grupal TechCol.

### 06 · Tecnologías con evidencia

**Impacto alto · 1–2 h.** Reduce dudas sobre la profundidad de conocimientos.

Revisar `stack` en `site.ts` con la tabla del diagnóstico. Relacionar cada
tecnología con trabajo empresarial, proyectos o aprendizaje confirmado.
Incluir TypeScript por el propio portafolio. Aclarar Python, Rust y Blazor
con el propietario y distinguir .NET Framework 4.8 de otras versiones.

**Cierre.** Se reconoce dónde se usó cada tecnología y qué parte fue propia,
sin atribuir niveles de dominio por inferencia.

### 07 · Enlaces de evidencia

**Impacto alto · 2–4 h.** Acorta la revisión de código.

Seleccionar ejemplos públicos de la cola o migraciones de AstraMusic y del
backend de TechCol. Preferir enlaces permanentes a una revisión identificable.
Indicar qué demuestra cada enlace y quién escribió las pruebas.

**Cierre.** Desde cada caso se llega a un ejemplo pertinente sin iniciar sesión.
Comprobar destinos y equivalencia de los textos en ambos idiomas.

### 08 · Backend de TechCol

**Impacto alto · 3–6 h.** Da visibilidad a la contribución propia.

Mostrar el flujo real de compra con un diagrama, una captura pública de OpenAPI
o una petición y respuesta anonimizadas. Identificar dónde se calcula el total,
se confirma el pago y se registra el pedido. Revisar las miniaturas «ITEM».

**Cierre.** La explicación se corresponde con la versión documentada y deja
claro qué implementó Nicolas. La representación visual tiene equivalente textual.

### 09 · Recorrido móvil

**Impacto alto · 3–6 h.** Facilita abrir el código y examinar las capturas.

Revisar [CasePage.astro](../src/views/CasePage.astro),
[Shots.astro](../src/components/Shots.astro) y
[retro-dom.css](../src/styles/retro-dom.css). Acercar los enlaces al comienzo
del caso en una columna. Permitir ver la imagen completa. Evaluar un acceso
compacto al proyecto destacado en la portada móvil.

**Cierre.** A 320 y 375 px se llega al repositorio sin recorrer el artículo
entero y se puede ver el extremo derecho de las capturas. Comprobar orden de
foco y lectura, navegación sin JS y diseño a 1440 px.

### 10 · Perfiles y portafolio anterior

**Impacto alto · 2–4 h.** Evita discrepancias entre canales.

Con el propietario, revisar biografía y enlace de GitHub, descripciones y temas
de repositorios fijados, LinkedIn y fechas del CV. En el sitio antiguo, enlazar
al actual o retirarlo según decida el propietario.

**Cierre.** Verificar públicamente los destinos y la coherencia de rol, fechas,
práctica y proyectos. Registrar cualquier gestión externa pendiente.

## P2 · Verificación y documentación

### 11 · AstraMusic en Android

**Impacto medio-alto · 1–2 h.** Permite evaluar la adaptación entre plataformas.

Obtener una captura real de la versión Android con contenido publicable.
Integrarla mediante `astro:assets` y textos alternativos en ambos idiomas.

**Cierre.** Se distingue la vista móvil de la de escritorio y la captura
vertical conserva la información relevante en portada y caso de estudio.

### 12 · Mediciones reproducibles

**Impacto medio-alto · 4–8 h.** Sustenta las decisiones de rendimiento.

Separar el trabajo en dos mediciones. En el sitio, registrar versión, dispositivo,
condiciones de red, caché fría, transferencia inicial, JS comprimido, LCP y CLS.
Comparar WebGL activo y pausado en un teléfono real. En AstraMusic, registrar
versión, dispositivo, tamaño de biblioteca, apertura y memoria al sincronizar.
Usar la sección «Este sitio» y el caso de AstraMusic para los resultados pertinentes.

**Cierre.** Cada cifra publicada tiene método y contexto reproducibles.
Contrastar el sitio con los límites de AGENTS.md y anotar desviaciones.

### 13 · Accesibilidad y resiliencia

**Impacto medio-alto · 4–8 h.** Reduce obstáculos de navegación y lectura.

Dividir por escenarios. Registrar navegador, dispositivo, idioma y resultado.

- Recorrer la página con teclado y lector de pantalla. Revisar salto al
  contenido, encabezados, foco, nombres accesibles y desactivación de atajos.
- Revisar los tres temas, contraste, tamaños táctiles, barra a 320 y 375 px,
  zoom y escritorio a 1440 px. Comprobar también el texto alternativo de Open Graph.
- Probar pausa, movimiento reducido, JS deshabilitado y fallo de carga del
  módulo que activa las ventanas después de ejecutar el script inicial.

**Cierre.** El contenido sigue visible y navegable en esos escenarios. Registrar
las barreras encontradas y volver a probar las correcciones antes de cerrar.

### 14 · README para evaluación

**Impacto medio · 1–2 h.** Permite entender el sitio desde GitHub.

Añadir URL publicada verificada, captura, propósito, decisiones de arquitectura
y versión de Node indicada en `package.json`. Incorporar resultados de 12 cuando
estén disponibles. Conservar las instrucciones de instalación y despliegue.

**Cierre.** El README permite localizar el sitio y reproducir la compilación
desde una instalación limpia. Comprobar enlaces y vista previa de la captura.

### 15 · Validación antes de publicar

**Impacto medio · 2–4 h.** Detecta regresiones antes de llegar a main.

Estudiar el [workflow](../.github/workflows/deploy.yml) y ejecutar instalación,
tipos y compilación en dev o en pull requests. Mantener el despliegue limitado
a la publicación autorizada. Priorizar comprobaciones de rutas, anclas,
equivalencia entre idiomas, HTML sin JS y presupuestos con herramientas existentes.

**Cierre.** La validación detecta un fallo reproducible y una ejecución de
validación en dev o PR carece de pasos de publicación. Documentar qué parte
se verificó localmente y cuál en GitHub.

### 16 · Trabajo con asistentes

**Impacto medio · 1–2 h.** Explica el criterio propio al usar Codex y Claude Code.

Pedir un ejemplo real de una sugerencia, cómo se revisó, qué se corrigió y
qué prueba confirmó el resultado. Ubicarlo en el caso al que corresponda.

**Cierre.** El lector puede distinguir la ayuda recibida, la decisión de Nicolas
y el procedimiento de verificación sin exponer datos internos.

## P3 · Evidencia complementaria

### 17 · Carbon

**Impacto medio-bajo · 1–3 h.** Hace visible el trabajo de personalización.

Añadir una captura publicable del escritorio, componentes configurados y una
explicación de instalación, respaldo y automatizaciones que existan.

**Cierre.** La ficha muestra el resultado y permite identificar una aportación
propia comprobable en el repositorio.

### 18 · Recomendación profesional

**Impacto medio · 1–2 h más la espera.** Aporta una referencia externa.

El propietario elige a quién consultar y autoriza cualquier contacto. Confirmar
el texto, la atribución, la traducción y el permiso para publicarlos.

**Cierre.** Se dispone de permiso para la versión publicada en ambos idiomas y
solo se muestran los datos de atribución acordados.
