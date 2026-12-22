# @brio-js/xr

Immersive virtual reality for BrioJS games through WebXR. A separate package from `@brio-js/core`, with zero runtime
dependencies and its own versions; each release names the core versions it works with.

Status: **beta** (`0.1.0-beta.x`, npm dist-tag `next`). It runs on a Meta Quest 3S and is tested against an emulated
WebXR runtime, but the frame budget measurements of the XR study ([`XR_STUDY_PLAN.md`](https://github.com/brio-js/brio-js/blob/main/docs/plans/XR_STUDY_PLAN.md), phase 2) and the
controller and hand input are not done yet, so the API may still change between betas.

The first version is not on npm yet. Once it is:

```sh
npm install @brio-js/core@^0.4.0 @brio-js/xr@next
```

| `@brio-js/xr` | `@brio-js/core` |
| ------------- | --------------- |
| 0.1.x         | 0.4.x           |

`BRIO_XR_VERSION` and `BRIO_XR_CORE_RANGE` hold the same information at run time. `enterVR()` checks that the
installed core has the hooks the package drives and fails with one message that names both packages when it does not.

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

- `enterVR()` starts an `immersive-vr` session, renders `camera` once per eye into the headset and hands the game loop
  to the session. `exit()` ends it; the game goes back to the page with its state intact.
- `origin` (`position`, `yaw`) is where the player stands in the world: move it for locomotion and snap turns. When a
  session starts it is placed at the camera, facing the camera target.
- `worldScale` (option) sets how many world units one real meter covers.
- `head` is the head pose in world space, updated before every game step.
- `referenceSpaces` (option, default `["local-floor", "local"]`) lists the tracking spaces to try, in order.
- Needs the `"webgl2"` backend. 2D layers and `ui` layers stay on the page.

Not covered yet: controllers and hands (read `xr.session.inputSources` meanwhile), layers other than the base layer,
mixed reality. See `examples/3d-vr-gallery` for a scene with thumbstick locomotion.

Changes are listed in [`CHANGELOG.md`](./CHANGELOG.md).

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
[`brio-js/brio-js`](https://github.com/brio-js/brio-js) runs these checks against every engine change.

## Releasing

Merging `develop` into `main` releases the version in `package.json`; merging into `develop` publishes a `next`
prerelease. The steps are in [`brio-js/.github`](https://github.com/brio-js/.github#releasing-a-package).
`BRIO_XR_VERSION` in `src/version.ts` changes with the version, which a test checks.

The package is `"private": true` until a maintainer publishes `0.1.0-beta.0` by hand: npm can only trust the release
workflow of a package that exists.

## License

[MIT](./LICENSE.txt)
