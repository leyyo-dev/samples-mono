// The A26 variant: the shop's workshop publishes a booked repair on the event bus of
// `@nestjs/cqrs`; one of its two handlers always fails.
import { RepairsModule } from './a26/repairs.controller.ts';
import { bootstrap } from './bootstrap.ts';

await bootstrap(RepairsModule);
