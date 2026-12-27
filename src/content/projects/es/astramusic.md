---
description: Cómo gestiona AstraMusic, un reproductor local hecho con Flutter, su biblioteca, la cola y las playlists portátiles, y cuáles son sus límites.
---

## El problema

Quien conserva sus propios archivos de audio necesita un reproductor que funcione sin cuenta, catálogo remoto ni suscripción. AstraMusic cubre ese caso: la biblioteca, las playlists, la búsqueda y la cola viven en el dispositivo.

## Mi rol

Soy la única persona que ha contribuido al repositorio. Diseñé la interfaz, el modelo de datos y la capa de reproducción, y publiqué las versiones de Android y Linux.

## Decisiones y costos

### Separar la base de datos de la interfaz

Los datos se guardan en SQLite mediante Drift. Las pantallas nunca reciben filas de la base: los repositorios las convierten en modelos de dominio como `Track` y `Playlist`.

**Costo:** una capa de conversión más que mantener. **Beneficio:** el almacenamiento y la interfaz se pueden cambiar y probar por separado.

### Mezclar la cola manualmente

El modo aleatorio es una permutación que controla la app, en lugar del modo propio del motor de audio. Conserva la canción y la posición actuales, y al desactivarlo recupera el orden original.

**Costo:** hay que guardar el orden original y mantenerlo sincronizado. **Beneficio:** las canciones añadidas a mano se reproducen en el orden en que se agregaron.

### Exportar playlists con sus audios

Los archivos M3U solo guardan rutas y dejan de funcionar si los audios se mueven. El formato `.amplaylist` es un ZIP con un manifiesto, los audios y carátulas opcionales. La importación se valida y se revierte si algo falla.

**Costo:** archivos mucho más pesados. **Beneficio:** la playlist funciona en otro dispositivo sin los archivos originales.

### Cargar la biblioteca por ventanas

La lista principal observa 100 canciones y pide más al acercarse al final, así que abrir la biblioteca no carga todo el catálogo.

## Límites conocidos

- La sincronización todavía carga el catálogo completo en memoria, y su consumo crece con la biblioteca. Corregirlo exige rediseñar el contrato del repositorio para trabajar por páginas.
- El historial de reproducción no tiene política de retención y crece con cada canción iniciada.
- El contador registra inicios, no minutos escuchados.

## Resultado

- La versión 1.3.0 está publicada para Android y Linux x86-64. La de Windows está aplazada.
- El repositorio incluye pruebas automáticas de migraciones, reglas de la cola, sincronización y flujos de interfaz.
- El código es abierto, con licencia MIT y arquitectura documentada.
