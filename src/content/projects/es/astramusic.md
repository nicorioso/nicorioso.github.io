---
description: Cómo gestiona AstraMusic, un reproductor local hecho con Flutter, su biblioteca, la cola y las playlists portátiles, y cuáles son sus límites.
---

## El problema

Quien conserva sus propios archivos de audio necesita un reproductor que funcione sin cuenta, catálogo remoto ni suscripción. AstraMusic cubre ese caso: la biblioteca, las playlists, la búsqueda y la cola viven en el dispositivo.

## Mi rol

Soy la única persona que ha contribuido al repositorio. Diseñé la interfaz, el modelo de datos y la capa de reproducción, y publiqué las versiones de Android y Linux.

Lo desarrollé con ayuda de Codex. Las [reglas de trabajo](https://github.com/nicorioso/AstraMusic/blob/c0c9bb08282b3c0a3777534a9fdd50bda33ece1a/AGENTS.md) están en el repositorio: piden pasar el análisis y las pruebas en cada tarea, acompañar cada error corregido con una prueba y respetar los límites de la arquitectura.

## Decisiones y costos

### Separar la base de datos de la interfaz

Los datos se guardan en SQLite mediante Drift. Las pantallas nunca reciben filas de la base: los repositorios las convierten en modelos de dominio como `Track` y `Playlist`. Se ve en [la conversión de una canción](https://github.com/nicorioso/AstraMusic/blob/c0c9bb08282b3c0a3777534a9fdd50bda33ece1a/lib/features/library/data/track_mapper.dart#L6-L25).

**Costo:** una capa de conversión más que mantener. **Beneficio:** el almacenamiento y la interfaz se pueden cambiar y probar por separado.

### Mezclar la cola manualmente

El modo aleatorio es una permutación que controla la app, en lugar del modo propio del motor de audio. Conserva la canción y la posición actuales, y al desactivarlo recupera el orden original. Se puede leer [el algoritmo](https://github.com/nicorioso/AstraMusic/blob/c0c9bb08282b3c0a3777534a9fdd50bda33ece1a/lib/features/player/domain/manual_queue_order.dart#L29-L57) y [las pruebas que lo comprueban](https://github.com/nicorioso/AstraMusic/blob/c0c9bb08282b3c0a3777534a9fdd50bda33ece1a/test/features/player/domain/manual_queue_order_test.dart#L7-L26).

**Costo:** hay que guardar el orden original y mantenerlo sincronizado. **Beneficio:** las canciones añadidas a mano se reproducen en el orden en que se agregaron.

### Exportar playlists con sus audios

Los archivos M3U solo guardan rutas y dejan de funcionar si los audios se mueven. El formato `.amplaylist` es un ZIP con un manifiesto, los audios y carátulas opcionales. [La importación](https://github.com/nicorioso/AstraMusic/blob/c0c9bb08282b3c0a3777534a9fdd50bda33ece1a/lib/features/playlists/application/smart_package_service.dart#L110-L243) se valida y se revierte si algo falla; [una prueba](https://github.com/nicorioso/AstraMusic/blob/c0c9bb08282b3c0a3777534a9fdd50bda33ece1a/test/features/playlists/smart_package_service_test.dart#L172-L199) comprueba que un paquete incompleto no crea la playlist.

**Costo:** archivos mucho más pesados. **Beneficio:** la playlist funciona en otro dispositivo sin los archivos originales.

### Cargar la biblioteca por ventanas

La lista principal observa 100 canciones y pide más al acercarse al final, así que abrir la biblioteca no carga todo el catálogo. Lo controla [este proveedor](https://github.com/nicorioso/AstraMusic/blob/c0c9bb08282b3c0a3777534a9fdd50bda33ece1a/lib/features/library/presentation/library_providers.dart#L98-L126).

## Límites conocidos

- La sincronización procesa las canciones por lotes, pero guarda en memoria las rutas escaneadas hasta terminar, y esa lista crece con la biblioteca.
- El historial de reproducción conserva los últimos 10.000 inicios y descarta los anteriores.
- El contador registra inicios, no minutos escuchados.

## Resultado

- La versión 1.3.0 está publicada para Android y Linux x86-64. La de Windows está aplazada.
- El repositorio incluye pruebas automáticas de [migraciones de la base de datos](https://github.com/nicorioso/AstraMusic/blob/c0c9bb08282b3c0a3777534a9fdd50bda33ece1a/test/core/db/app_database_migration_test.dart), reglas de la cola, sincronización y flujos de interfaz.
- El código es abierto, con licencia MIT y arquitectura documentada.
