import { defineLeyyoConfig } from './vitest.shared.ts';

// Every sample at once; each sample also has its own config for its own `npm test`. A sample
// whose test files share a build names its setup in `globalSetup` here too. Until the first
// sample exists the run finds no test file, which is no failure.
export default defineLeyyoConfig({
  include: ['workspaces/*/test/**/*.test.ts'],
  coverage: ['workspaces/*/src/**/*.ts'],
  passWithNoTests: true,
});
