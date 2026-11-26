// The entry point: `npm start` (`node dist/main.js`).
import { AppModule } from './app.module.ts';
import { bootstrap } from './bootstrap.ts';

await bootstrap(AppModule);
