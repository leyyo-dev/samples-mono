// The A25 variant: the shop with a job every two seconds (`@nestjs/schedule`). Every replica runs
// this entry.
import { StockCountModule } from './a25/stock-count.service.ts';
import { bootstrap } from './bootstrap.ts';

await bootstrap(StockCountModule);
