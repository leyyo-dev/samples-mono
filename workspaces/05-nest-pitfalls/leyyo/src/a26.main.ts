// The A26 variant: the shop's workshop tells its listeners of a booked repair through a local
// event (`@leyyo/app-events`); one listener always fails.
import './index.ts';
import './a26/repair-handlers.ts';
import './a26/repairs.controller.ts';
import { lifecycle } from '@leyyo/core';

await lifecycle.start();
