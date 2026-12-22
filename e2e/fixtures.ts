import { test as base, expect } from "@playwright/test";
import type { BrioGame } from "@brio-js/core";
import type { BrioXR } from "../src/index";

declare global {
    interface Window {
        /** Game instance exposed by the pages (`window.brioGame = game`). */
        brioGame?: BrioGame;
        /** The XR controller of the page. */
        brioXR?: BrioXR;
        /** Number of `update()` calls of the test page's game. */
        brioUpdates?: () => number;
        /**
         * Returns `value`, or throws naming `what` when it is `null` or `undefined`. Installed in every page by the
         * `test` fixture: page functions run in the browser and cannot import the test helpers.
         */
        __must: <T>(value: T | null | undefined, what: string) => T;
        /** `window.brioGame`, or throws when the page has not exposed a game. */
        __game: () => BrioGame;
    }
}

/** Init script of every page: the `__must` and `__game` helpers of page functions. */
function installPageHelpers(): void {
    window.__must = (value, what) => {
        if (value === null || value === undefined) throw new Error(`e2e: ${what} is missing`);
        return value;
    };
    window.__game = () => window.__must(window.brioGame, "window.brioGame");
}

/**
 * `test` with a fixture that fails the test on any uncaught page error or `console.error` message.
 */
export const test = base.extend<{ pageErrors: string[] }>({
    pageErrors: [
        async ({ page }, use) => {
            await page.addInitScript(installPageHelpers);
            const errors: string[] = [];
            page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
            page.on("console", (message) => {
                if (message.type() === "error") errors.push(`console.error: ${message.text()}`);
            });
            await use(errors);
            expect(errors, "uncaught page errors or console.error messages").toEqual([]);
        },
        { auto: true },
    ],
});

export { expect };
