// The A21 variant: the shop with live news over WebSocket (`/ws` on the same port), on the `ws`
// adapter of `@nestjs/platform-ws`.
import { WsAdapter } from '@nestjs/platform-ws';
import { NewsModule } from './a21/news.module.ts';
import { bootstrap } from './bootstrap.ts';

await bootstrap(NewsModule, (app) => {
  app.useWebSocketAdapter(new WsAdapter(app));
});
