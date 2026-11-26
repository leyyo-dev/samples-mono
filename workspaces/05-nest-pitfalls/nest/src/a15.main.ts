// The A15 variant: the shop with staff pages behind a bearer token, and a global audit
// interceptor (`APP_INTERCEPTOR`).
import { StaffModule } from './a15/staff.module.ts';
import { bootstrap } from './bootstrap.ts';

await bootstrap(StaffModule);
