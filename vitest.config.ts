import { defineLeyyoConfig } from './vitest.shared.ts';

// Every sample at once; each sample also has its own config for its own `npm test`. A sample
// whose test files share a build names its setup here too.
export default defineLeyyoConfig({
  include: ['workspaces/*/test/**/*.test.ts'],
  coverage: ['workspaces/*/src/**/*.ts'],
  globalSetup: ['workspaces/05-nest-pitfalls/test/build.setup.ts'],
});
