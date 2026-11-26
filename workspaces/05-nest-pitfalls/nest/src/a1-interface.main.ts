// The A1 variant: a controller asks for its mailer by an interface.
import { InterfaceReceiptsModule } from './a1/interface.module.ts';
import { bootstrap } from './bootstrap.ts';

await bootstrap(InterfaceReceiptsModule);
