# CLAUDE.md

@AGENTS.md

Las reglas del proyecto están en `AGENTS.md`, importado arriba. Este archivo solo
añade indicaciones para Claude Code; no se duplican reglas aquí.

## Prioridades

1. **Diseño retro inspirado en Omarchy.** Es la personalidad del desarrollador y no
   se sustituye por patrones genéricos de interfaz.
2. **Optimización para GitHub Pages.** Salida estática y ligera, sin tecnologías
   adicionales que puedan introducir errores.

Si una petición entra en conflicto con alguna de las dos, explica el conflicto y
propone una alternativa compatible antes de escribir código.

## Forma de trabajar

- Para mejoras de la revisión de reclutamiento, consulta [el plan](docs/README.md)
  y el estado de cada tarea en [ROADMAP.md](ROADMAP.md).
- Responde en español, de forma directa y sin adornos.
- Confirma que la rama activa es `dev` antes de editar.
- Lee el componente y sus estilos antes de modificarlos.
- No instales paquetes ni actualices versiones sin aprobación expresa.
- No leas `privado/` salvo que la tarea lo requiera, y no traslades su contenido a
  archivos versionados sin autorización.
- Si falta un dato del propietario, déjalo como `null` y pregúntalo; no lo deduzcas.

## Verificación

- Ejecuta `npm run build` después de cada cambio funcional.
- Comprueba los cambios visuales en un navegador real, en móvil y en escritorio;
  que compile no demuestra que se vea bien.
- Informa qué comprobaste, qué falló y qué quedó sin probar.
