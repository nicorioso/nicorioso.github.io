---
description: How AstraMusic, a local music player built with Flutter, handles its library, queue and portable playlists, and what its current limits are.
---

## The problem

People who keep their own audio files need a player that works without an account, a remote catalog or a subscription. AstraMusic covers that case: the library, playlists, search and queue live on the device.

## My role

I am the only contributor to the repository. I designed the interface, the data model and the playback layer, and I published the Android and Linux builds.

## Decisions and trade-offs

### Keep the database away from the interface

Data is stored in SQLite through Drift. Screens never receive database rows: repositories translate them into domain models such as `Track` and `Playlist`.

**Cost:** an extra mapping layer to maintain. **Benefit:** storage and interface can be changed and tested separately.

### Shuffle the queue manually

Shuffle is a permutation the app controls instead of the audio engine's own mode. It keeps the current song and position, and turning it off restores the original order.

**Cost:** the original order has to be stored and kept in sync. **Benefit:** songs added by hand still play in the order they were added.

### Export playlists with their audio

M3U files only store paths, so they break when files move. The `.amplaylist` format is a ZIP file with a manifest, the audio and optional covers. Imports are validated and rolled back if anything fails.

**Cost:** much larger files. **Benefit:** the playlist works on another device without the original files.

### Load the library in windows

The main list observes 100 songs at a time and asks for more near the end, so opening the library does not load the whole catalog.

## Known limits

- Syncing still loads the full catalog in memory, so memory use grows with the library. Fixing it means redesigning the repository contract to work in pages.
- Playback history has no retention policy and grows with every song started.
- The play counter records starts, not minutes listened.

## Result

- Version 1.3.0 is published for Android and Linux x86-64. The Windows release is on hold.
- The repository includes automated tests for database migrations, queue rules, library sync and interface flows.
- The code is open source under the MIT license, with its architecture documented.
