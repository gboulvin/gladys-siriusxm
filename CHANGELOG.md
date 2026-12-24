# Changelog

All notable changes to this integration are documented in this file. The format
follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project
uses [semantic versioning](https://semver.org/).

Describe each change under `## [Unreleased]` as you make it. The Release
workflow moves that section under the version it ships, and the section becomes
the notes of the version's GitHub Release.

## [Unreleased]

## [1.1.1] - 2026-12-24

### Security

- Runtime dependency `ws` updated to 8.23.4 (GHSA-37g9-w4hg-h9qr: memory exhaustion through unbounded automatic pong replies).

## [1.1.0] - 2026-12-08

### Added

- First version of the SiriusXM integration, created from the Gladys JavaScript template.
- A SiriusXM device (music category) exposing the playback state, title and artist of a configured channel, polled from the SiriusXM cloud.
- Scene trigger `track_changed`, scene action `refresh_now_playing` and dashboard widget `now_playing`.
- English, French, German and Spanish manifest texts and documentation, and a cover image.

### Removed

- The template's demo devices (weather station, plug, light, switch, camera, motion sensor), their actions, scene entries and widget.

[Unreleased]: https://github.com/gboulvin/gladys-siriusxm/compare/v1.1.1...HEAD
[1.1.1]: https://github.com/gboulvin/gladys-siriusxm/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/gboulvin/gladys-siriusxm/releases/tag/v1.1.0
