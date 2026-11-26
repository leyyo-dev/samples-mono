// The A21 variant: the shop with live news over WebSocket (`/ws` on the same port). A client must
// authenticate within 1 s through the `auth` message, or it is closed with 1008.
import './index.ts';
import './token-security.ts';
import './a21/news.controller.ts';
import './a21/news.gateway.ts';
import './a21/ws-setup.service.ts';
import { lifecycle } from '@leyyo/core';

await lifecycle.start();
