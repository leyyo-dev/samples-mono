import { Controller, Get, Module } from '@nestjs/common';
import { AppModule } from '../app.module.ts';

/** How long the slow report takes. */
const SLOW_MS = 2_000;

/** A report that takes two seconds: the request in flight of A28. */
@Controller('slow')
class SlowController {
  /** Answers after two seconds. */
  @Get()
  async report(): Promise<string> {
    await new Promise((resolve) => setTimeout(resolve, SLOW_MS));
    return 'done';
  }
}

/** The shop with the slow report. */
@Module({ imports: [AppModule], controllers: [SlowController] })
export class SlowModule {}
