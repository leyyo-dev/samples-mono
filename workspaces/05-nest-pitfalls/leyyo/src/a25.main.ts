// The A25 variant: the shop with a job every two seconds. Every replica runs this entry; the
// scheduler's store on PostgreSQL (`SQL_POSTGRES_*`) lets one replica claim each tick.
import './index.ts';
import './a25/tick.scheduler.ts';
import { lifecycle } from '@leyyo/core';
import { CronerProvider } from '@leyyo/scheduler-croner';
import { sqlSchedulerStore } from '@leyyo/scheduler-sql';
import { SQL_POSTGRES_CONFIG, SqlPostgres } from '@leyyo/sql-postgres';

SqlPostgres.create().configure(SQL_POSTGRES_CONFIG).attach();
CronerProvider.create()
  .scheduler({ store: sqlSchedulerStore('main', { shouldCreateTables: true }) })
  .attach();

await lifecycle.start();
