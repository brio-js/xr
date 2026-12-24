<p align="center">
    <a href="https://github.com/brio-js/xr"><img src="https://raw.githubusercontent.com/brio-js/.github/main/brand/covers/xr.jpg" alt="Step inside your game. The two eyes of a headset looking at a low-poly island rendered by BrioJS." width="100%"></a>
</p>

<h1 align="center">@brio-js/xr</h1>

<p align="center">
    <strong>Virtual reality for BrioJS games through WebXR.</strong>
</p>

<p align="center">
    <a href="https://www.npmjs.com/package/@brio-js/xr"><img src="https://img.shields.io/npm/v/@brio-js/xr/next?label=npm&labelColor=241c15&color=b8436b" alt="npm version"></a>
    <a href="https://github.com/brio-js/xr/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/brio-js/xr/ci.yml?branch=main&label=CI&labelColor=241c15" alt="CI"></a>
    <a href="#status"><img src="https://img.shields.io/badge/status-beta-b8436b?labelColor=241c15" alt="Status: beta"></a>
    <a href="https://github.com/brio-js/xr/blob/main/LICENSE.txt"><img src="https://img.shields.io/badge/license-MIT-b8436b?labelColor=241c15" alt="License: MIT"></a>
</p>

<p align="center">
    <a href="#quick-start"><strong>Quick start</strong></a> ·
    <a href="#api-at-a-glance"><strong>API at a glance</strong></a> ·
    <a href="./examples/3d-vr-gallery"><strong>Example</strong></a> ·
    <a href="https://playground.briojs.gregorium.com/xr-check/"><strong>Headset check</strong></a> ·
    <a href="./CHANGELOG.md"><strong>Changelog</strong></a>
</p>

---

Put a headset on and walk into the scene you already have: `@brio-js/xr` renders it once per eye, hands the game loop to
the headset and brings the game back to the page with its state intact. It is a separate package from `@brio-js/core`, with zero runtime
dependencies and its own versions; each release names the core versions it works with.

## Status

**Beta** (`0.1.0-beta.x`, npm dist-tag `next`). It runs on a Meta Quest 3S and is tested against an emulated
WebXR runtime, but the frame budget measurements of the XR study ([`XR_STUDY_PLAN.md`](https://github.com/brio-js/core/blob/main/docs/plans/XR_STUDY_PLAN.md), phase 2) and the
controller and hand input are not done yet, so the API may still change between betas.

## Quick start

```sh
npm install @brio-js/core@^0.4.0 @brio-js/xr@next
```

```ts
import { BrioGame, BrioCamera3D } from "@brio-js/core";
import { BrioXR } from "@brio-js/xr";

const game = new BrioGame({ dimension: "3d", renderBackend: "webgl2" });
const camera = new BrioCamera3D("cam", { position: { x: 0, y: 1.6, z: 2 }, target: { x: 0, y: 1.6, z: 0 } });
// ... preload, load and update as usual

const xr = new BrioXR(game, camera);
if (await xr.isSupported()) {
    button.onclick = () => xr.enterVR(); // must run inside a user gesture
}
xr.onSessionEnd(() => console.log("back on the page"));
```

## API at a glance

- `enterVR()` starts an `immersive-vr` session, renders `camera` once per eye into the headset and hands the game loop
  to the session. `exit()` ends it; the game goes back to the page with its state intact.
- `origin` (`position`, `yaw`) is where the player stands in the world: move it for locomotion and snap turns. When a
  session starts it is placed at the camera, facing the camera target.
- `worldScale` (option) sets how many world units one real meter covers.
- `head` is the head pose in world space, updated before every game step.
- `referenceSpaces` (option, default `["local-floor", "local"]`) lists the tracking spaces to try, in order.
- Needs the `"webgl2"` backend. 2D layers and `ui` layers stay on the page.

Not covered yet: controllers and hands (read `xr.session.inputSources` meanwhile), layers other than the base layer,
mixed reality. See
[`examples/3d-vr-gallery`](https://github.com/brio-js/xr/tree/main/examples/3d-vr-gallery) for a scene with thumbstick locomotion.

## Compatibility

| `@brio-js/xr` | `@brio-js/core` |
| ------------- | --------------- |
| 0.1.x         | 0.4.x           |

`BRIO_XR_VERSION` and `BRIO_XR_CORE_RANGE` hold the same information at run time. `enterVR()` checks that the
installed core has the hooks the package drives and fails with one message that names both packages when it does not.

## Development

```sh
npm install
npm run check      # type check, unit tests, build
npm run test:e2e   # the package in Chromium with an emulated WebXR runtime (npx playwright install chromium first)
```

Set `BRIO_E2E_CHROMIUM` to the path of an installed Chromium to run the browser tests without downloading one.

WebXR needs a secure context. To try a local build on a Quest, run `npm run serve`, connect the headset over USB, run
`adb reverse tcp:8080 tcp:8080` and open `http://localhost:8080/examples/3d-vr-gallery/` in the headset browser.
Desktop Chromium's `chrome://inspect` shows the headset's tabs and console. <https://playground.briojs.gregorium.com/xr-check/>
reports the headset's WebXR capabilities and frame times without a local server.

The peer range on `@brio-js/core` covers one minor version, so each core minor version needs a release of this package:
raise `peerDependencies`, `BRIO_XR_CORE_RANGE` and the development dependency together. The CI of
[`brio-js/core`](https://github.com/brio-js/core) runs these checks against every engine change.

## Releasing

Merging `develop` into `main` releases the version in `package.json`; merging into `develop` publishes a `next`
prerelease. The steps are in [`brio-js/.github`](https://github.com/brio-js/.github#releasing-a-package).
`BRIO_XR_VERSION` in `src/version.ts` changes with the version, which a test checks.

## The BrioJS family

| Repository | What it is |
| --- | --- |
| [![core](https://img.shields.io/badge/core-f19a32?style=flat-square)](https://github.com/brio-js/core) | The engine: 2D, 3D, ECS, WebGL2, audio, input and save states |
| [![xr](https://img.shields.io/badge/xr-b8436b?style=flat-square)](https://github.com/brio-js/xr) | **Virtual reality through WebXR** (you are here) |
| [![mcp](https://img.shields.io/badge/mcp-2f5c40?style=flat-square)](https://github.com/brio-js/mcp) | The Model Context Protocol server, which connects AI agents to a game |
| [![playground](https://img.shields.io/badge/playground-2c7a7b?style=flat-square)](https://github.com/brio-js/playground) | The IDE in the browser, the player and the demo games |
| [![website](https://img.shields.io/badge/website-dc5a2a?style=flat-square)](https://github.com/brio-js/website) | The landing page |
| [![benchmark](https://img.shields.io/badge/benchmark-7a4fa3?style=flat-square)](https://github.com/brio-js/benchmark) | Brio Bench: real game scenes, measured on your GPU |
| [![.github](https://img.shields.io/badge/.github-7c6b5a?style=flat-square)](https://github.com/brio-js/.github) | Shared workflows, templates and brand |

## License

[MIT](./LICENSE.txt)
