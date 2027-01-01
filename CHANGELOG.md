# Changelog of @brio-js/xr

All notable changes to `@brio-js/xr` are documented here. The package has its own versions, independent of
`@brio-js/core`; each release names the core versions it works with (`peerDependencies`). The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).
While the major version is `0`, minor releases may include breaking changes.

## [Unreleased]

## [0.1.0-beta.8] - 2027-01-01

### Changed

- Works with `@brio-js/core` 0.11 as well as 0.4 to 0.10.

## [0.1.0-beta.7] - 2027-01-01

### Changed

- Works with `@brio-js/core` 0.10 as well as 0.4 to 0.9. Headset views ignore the camera effects of 0.10.

## [0.1.0-beta.6] - 2026-12-31

### Changed

- Works with `@brio-js/core` 0.9 as well as 0.4 to 0.8.

## [0.1.0-beta.5] - 2026-12-31

### Changed

- Works with `@brio-js/core` 0.8 as well as 0.4 to 0.7.

## [0.1.0-beta.4] - 2026-12-31

### Changed

- Works with `@brio-js/core` 0.7 as well as 0.4 to 0.6.

## [0.1.0-beta.3] - 2026-12-31

### Changed

- Works with `@brio-js/core` 0.6 as well as 0.4 and 0.5.

## [0.1.0-beta.2] - 2026-12-31

### Changed

- Works with `@brio-js/core` 0.5 as well as 0.4. From 0.5 on, `renderBackend: "auto"` may pick WebGPU, which has no
  WebXR support here: create the game with `renderBackend: "webgl2"`, as the examples do.

## [0.1.0-beta.1] - 2026-12-28

No change in the API or in the behavior: the code is that of 0.1.0-beta.0.

### Changed

- New README, with a cover, a quick start and the BrioJS family of repositories, and a shorter package description.
- The links to the engine point to its new repository, `brio-js/core`.

## [0.1.0-beta.0] - 2026-12-24

First release, as a beta: tested with a fake session and an emulated WebXR runtime, and run on a Meta Quest 3S
(Quest Browser 158), but the budget measurements of the XR study (phase 2) and the controller and hand input are not
done yet. Needs `@brio-js/core` 0.4.

### Added

- `BrioXR`: `enterVR()` starts an `immersive-vr` WebXR session from a user gesture, renders a `BrioCamera3D` once
  per eye straight into the headset's layer and hands the game loop to the session; `exit()`, or the end of the
  session from the browser, returns the game to the page with its state intact.
- `origin` (`position`, `yaw`) places the player in the world for locomotion and snap turns, `worldScale` sets how
  many world units one real meter covers, and `head` is the head pose in world space, updated before every game step.
- `referenceSpaces` (default `local-floor`, then `local`), `framebufferScaleFactor` and `optionalFeatures` options;
  `isSupported()`, `isPresenting`, `session`, `referenceSpace`, `onSessionStart()` and `onSessionEnd()`.
- `BRIO_XR_VERSION` and `BRIO_XR_CORE_RANGE`. `enterVR()` checks that the installed `@brio-js/core` has the hooks this
  package drives and fails with one message that names both packages when it does not.
- Structural WebXR types (`XRSessionLike`, `XRSystemLike`, ...), so the package compiles without `@types/webxr` and
  runs against emulators through the `system` and `layer` options.

[Unreleased]: https://github.com/brio-js/xr/compare/v0.1.0-beta.8...develop
[0.1.0-beta.8]: https://github.com/brio-js/xr/compare/v0.1.0-beta.7...v0.1.0-beta.8
[0.1.0-beta.7]: https://github.com/brio-js/xr/compare/v0.1.0-beta.6...v0.1.0-beta.7
[0.1.0-beta.6]: https://github.com/brio-js/xr/compare/v0.1.0-beta.5...v0.1.0-beta.6
[0.1.0-beta.5]: https://github.com/brio-js/xr/compare/v0.1.0-beta.4...v0.1.0-beta.5
[0.1.0-beta.4]: https://github.com/brio-js/xr/compare/v0.1.0-beta.3...v0.1.0-beta.4
[0.1.0-beta.3]: https://github.com/brio-js/xr/compare/v0.1.0-beta.2...v0.1.0-beta.3
[0.1.0-beta.2]: https://github.com/brio-js/xr/compare/v0.1.0-beta.1...v0.1.0-beta.2
[0.1.0-beta.1]: https://github.com/brio-js/xr/compare/v0.1.0-beta.0...v0.1.0-beta.1
[0.1.0-beta.0]: https://github.com/brio-js/xr/releases/tag/v0.1.0-beta.0
