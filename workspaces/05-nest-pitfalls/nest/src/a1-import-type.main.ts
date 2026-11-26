// The A1 variant: a controller asks for its mailer by a class imported with `import type`.
import { TypeOnlyReceiptsModule } from './a1/import-type.module.ts';
import { bootstrap } from './bootstrap.ts';

await bootstrap(TypeOnlyReceiptsModule);
