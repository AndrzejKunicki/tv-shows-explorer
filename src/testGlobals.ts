import * as testingLibrary from '@testing-library/react';

/*
 * Testing Library for every client test without an import, like the Vitest API (`globals: true`).
 * Vitest loads this file before each test file (`setupFiles` in vite.config.ts); the types below exist only
 * in tsconfig.test.json, so outside tests these names are an error (tsc and lint).
 */

type TestingScreen = typeof testingLibrary.screen;

declare global {
  const act: typeof testingLibrary.act;
  const fireEvent: typeof testingLibrary.fireEvent;
  const render: typeof testingLibrary.render;
  const renderHook: typeof testingLibrary.renderHook;
  const waitFor: typeof testingLibrary.waitFor;
  const within: typeof testingLibrary.within;

  // `screen` already exists in the browser (window.screen), so in tests the DOM type gets the queries of
  // Testing Library added instead of a second declaration; the value below replaces window.screen in tests
  interface Screen extends TestingScreen {}
}

const globals = {
  act: testingLibrary.act,
  fireEvent: testingLibrary.fireEvent,
  render: testingLibrary.render,
  renderHook: testingLibrary.renderHook,
  waitFor: testingLibrary.waitFor,
  within: testingLibrary.within,
  screen: testingLibrary.screen,
};

for (const [name, value] of Object.entries(globals)) {
  Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
}
