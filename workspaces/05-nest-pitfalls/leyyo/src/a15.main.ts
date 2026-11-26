// The A15 variant: the shop with staff pages behind a bearer token, and two global audit
// interceptors, one around the handler (the default) and one around the whole call.
import './index.ts';
import './token-security.ts';
import './a15/staff.controller.ts';
import { lifecycle, pipeline } from '@leyyo/core';
import { callAudit, handlerAudit } from './a15/audit.ts';

pipeline.use(handlerAudit).use(callAudit);

await lifecycle.start();
