// The entry point: `npm start` (`node dist/main.js`).
import './index.ts';
import { lifecycle } from '@leyyo/core';

await lifecycle.start();
