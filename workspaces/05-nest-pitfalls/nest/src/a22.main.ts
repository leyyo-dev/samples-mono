// The A22–A24 variant: a hybrid application, the HTTP shop plus a Kafka microservice
// (`connectMicroservice`) for its events, as the documentation sets it up; no
// `inheritAppConfig`, which the hybrid chapter mentions as an option.
import { Transport, type MicroserviceOptions } from '@nestjs/microservices';
import { EventsModule, KAFKA_BROKERS } from './a22/events.controller.ts';
import { bootstrap } from './bootstrap.ts';

await bootstrap(EventsModule, async (app) => {
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.KAFKA,
    options: {
      client: { clientId: 'shop', brokers: KAFKA_BROKERS },
      consumer: { groupId: 'samples-nest-pitfalls-nest' },
      subscribe: { fromBeginning: true },
    },
  });
  await app.startAllMicroservices();
});
