---
description: How AstraMusic, a local music player built with Flutter, handles its library, queue and portable playlists, and what its current limits are.
---

## The problem

People who keep their own audio files need a player that works without an account, a remote catalog or a subscription. AstraMusic covers that case: the library, playlists, search and queue live on the device.

## My role

I am the only contributor to the repository. I designed the interface, the data model and the playback layer, and I published the Android and Linux builds.

I developed it with help from Codex. The [working rules](https://github.com/nicorioso/AstraMusic/blob/c0c9bb08282b3c0a3777534a9fdd50bda33ece1a/AGENTS.md) are in the repository: they require analysis and tests to pass on every task, a test with every fixed bug, and respect for the limits of the architecture.

## Decisions and costs

### Keep the database away from the interface

Data is stored in SQLite through Drift. Screens never receive database rows: repositories translate them into domain models such as `Track` and `Playlist`. You can see it in [the mapping of a song](https://github.com/nicorioso/AstraMusic/blob/c0c9bb08282b3c0a3777534a9fdd50bda33ece1a/lib/features/library/data/track_mapper.dart#L6-L25).

**Cost:** an extra mapping layer to maintain. **Benefit:** storage and interface can be changed and tested separately.

### Shuffle the queue manually

Shuffle is a permutation the app controls instead of the audio engine's own mode. It keeps the current song and position, and turning it off restores the original order. You can read [the algorithm](https://github.com/nicorioso/AstraMusic/blob/c0c9bb08282b3c0a3777534a9fdd50bda33ece1a/lib/features/player/domain/manual_queue_order.dart#L29-L57) and [the tests that check it](https://github.com/nicorioso/AstraMusic/blob/c0c9bb08282b3c0a3777534a9fdd50bda33ece1a/test/features/player/domain/manual_queue_order_test.dart#L7-L26).

**Cost:** the original order has to be stored and kept in sync. **Benefit:** songs added by hand still play in the order they were added.

### Export playlists with their audio

M3U files only store paths, so they break when files move. The `.amplaylist` format is a ZIP file with a manifest, the audio and optional covers. [The import](https://github.com/nicorioso/AstraMusic/blob/c0c9bb08282b3c0a3777534a9fdd50bda33ece1a/lib/features/playlists/application/smart_package_service.dart#L110-L243) is validated and rolled back if anything fails; [a test](https://github.com/nicorioso/AstraMusic/blob/c0c9bb08282b3c0a3777534a9fdd50bda33ece1a/test/features/playlists/smart_package_service_test.dart#L172-L199) checks that an incomplete package does not create the playlist.

**Cost:** much larger files. **Benefit:** the playlist works on another device without the original files.

### Load the library in windows

The main list observes 100 songs at a time and asks for more near the end, so opening the library does not load the whole catalog. [This provider](https://github.com/nicorioso/AstraMusic/blob/c0c9bb08282b3c0a3777534a9fdd50bda33ece1a/lib/features/library/presentation/library_providers.dart#L98-L126) controls it.

## Known limits

- Synchronization processes songs in batches, but keeps the scanned paths in memory until it finishes, and that list grows with the library.
- The playback history keeps the last 10,000 starts and discards older ones.
- The play counter records starts, not minutes listened.

## Result

- Version 1.3.0 is published for Android and Linux x86-64. The Windows release is on hold.
- The repository includes automated tests for [database migrations](https://github.com/nicorioso/AstraMusic/blob/c0c9bb08282b3c0a3777534a9fdd50bda33ece1a/test/core/db/app_database_migration_test.dart), queue rules, library sync and interface flows.
- The code is open source under the MIT license, with its architecture documented.
