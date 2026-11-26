// The A28 variant: the shop with a slow report (2 s), stopped with SIGTERM while it runs. Nothing
// is added for the shutdown: Leyyo's lifecycle takes the signal and drains on its own.
import './index.ts';
import './a28/slow.controller.ts';
import { lifecycle } from '@leyyo/core';

await lifecycle.start();
