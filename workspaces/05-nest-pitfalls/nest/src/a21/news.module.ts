import { Module } from '@nestjs/common';
import { AppModule } from '../app.module.ts';
import { NewsController } from './news.controller.ts';
import { NewsGateway } from './news.gateway.ts';

/** The shop with live news over WebSocket. */
@Module({ imports: [AppModule], controllers: [NewsController], providers: [NewsGateway] })
export class NewsModule {}
