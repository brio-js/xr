# Identity

## 1. Purpose

`@brio-js/xr` runs BrioJS games in immersive virtual reality through WebXR. It is a runtime package: it ships in game
bundles, so it has zero runtime dependencies and reaches the engine only through the public API of `@brio-js/core`.

## 2. Project Type

Library: an npm package (ES modules with TypeScript declarations) with `@brio-js/core` as its peer dependency.

## 3. Audience and Maintainers

- **Users**: developers of BrioJS games for headsets.
- **Maintainers**: Gustavo L. Gregorio (`glgreg`) and Lucas Bigliardi Vicente.
- **Review**: pull requests into `develop` and `main` on `github.com/brio-js/xr`, gated by CI.

## 4. Lifecycle Stage

Active development. Split from `brio-js/brio-js` on 2026-12-22 with its history (ADR 0009 there).
