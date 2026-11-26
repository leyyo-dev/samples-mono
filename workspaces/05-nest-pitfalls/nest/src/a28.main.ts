// The A28 variant: the shop with a slow report (2 s), stopped with SIGTERM while it runs; the
// bootstrap turns on `enableShutdownHooks()`, as the documentation says.
import { SlowModule } from './a28/slow.controller.ts';
import { bootstrap } from './bootstrap.ts';

await bootstrap(SlowModule);
