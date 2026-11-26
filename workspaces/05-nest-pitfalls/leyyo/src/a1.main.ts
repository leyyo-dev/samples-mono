// The A1 variant of the application: a controller asks for a mailer nobody provides. The start
// fails and names the key and the accessor (`leyyo.core.di.no-provider`).
import './index.ts';
import './a1/receipts.controller.ts';
import { lifecycle } from '@leyyo/core';

await lifecycle.start();
