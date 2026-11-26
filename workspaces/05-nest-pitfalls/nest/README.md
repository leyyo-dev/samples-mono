<!-- prettier-ignore-start -->
<!-- banner:start -->
```text
                                             ░██
                                             ░██
 ░███████  ░██████  ░█████████████ ░████████ ░██ ░███████  ░███████
░██             ░██ ░██   ░██   ░██░██    ░██░██░██    ░██░██
 ░███████  ░███████ ░██   ░██   ░██░██    ░██░██░█████████ ░███████
       ░██░██   ░██ ░██   ░██   ░██░███   ░██░██░██              ░██
 ░███████  ░█████░██░██   ░██   ░██░██░█████ ░██ ░███████  ░███████
                                   ░██
                                   ░██

                                ░██
                                ░██
░████████  ░███████  ░███████░████████
░██    ░██░██    ░██░██         ░██
░██    ░██░█████████ ░███████   ░██
░██    ░██░██              ░██  ░██
░██    ░██ ░███████  ░███████    ░████

          ░██   ░██       ░████         ░██░██
                ░██      ░██            ░██░██
░████████ ░██░████████░████████░██████  ░██░██ ░███████
░██    ░██░██   ░██      ░██        ░██ ░██░██░██
░██    ░██░██   ░██      ░██   ░███████ ░██░██ ░███████
░███   ░██░██   ░██      ░██  ░██   ░██ ░██░██       ░██
░██░█████ ░██    ░████   ░██   ░█████░██░██░██ ░███████
░██
░██

                                ░██
                                ░██
░████████  ░███████  ░███████░████████
░██    ░██░██    ░██░██         ░██
░██    ░██░█████████ ░███████   ░██
░██    ░██░██              ░██  ░██
░██    ░██ ░███████  ░███████    ░████
```
<!-- banner:end -->
<!-- prettier-ignore-end -->

🟩 leyyo
🟩 samples
🟩 velo
🟩 nestjs

🟦 typescript

🟥 x-nest-app
🟥 x-mr-child

# @leyyo/samples-nest-pitfalls-nest

The NestJS half of the NestJS pitfalls sample: the routes of Velo's web shop on NestJS 12 and
Express, with class-validator and class-transformer in the documented default setup, one global
`ValidationPipe({ whitelist: true, transform: true })` and `enableShutdownHooks()`; the later
variants add only what the documentation adds for their feature. It is built with `tsc`,
the default compiler of `nest build`, on the legacy decorators and their type metadata that
`nest new` turns on.

```sh
npm run build
npm start                         # http://127.0.0.1:7262; PORT changes it
node dist/a1-interface.main.js    # A1: a mailer asked for by an interface
node dist/a1-import-type.main.js  # A1: a mailer's class imported with `import type`
node dist/a15.main.js             # A15: staff pages behind TokenGuard, a global interceptor
node dist/a21.main.js             # A21: live news over WebSocket at /ws (@nestjs/platform-ws)
node dist/a22.main.js             # A22–A24: a hybrid app with a Kafka microservice
node dist/a25.main.js             # A25: a job every 2 s (@nestjs/schedule) writing to PostgreSQL
node dist/a26.main.js             # A26: @nestjs/cqrs events, one handler always fails
node dist/a28.main.js             # A28: a 2 s report at /slow, for SIGTERM while it runs
```

Every entry starts through `src/bootstrap.ts`: the global `ValidationPipe`,
`enableShutdownHooks()`, and what the documentation adds for the feature (the `ws` adapter, the
Kafka microservice). The Kafka entry reads the brokers from `BROKER_KAFKA_BROKERS`, the cron entry
PostgreSQL from `SQL_POSTGRES_*`, the same keys as the Leyyo half; its topics must exist, since
the cluster of the Docker catalog creates none on its own (the scenario suite creates them).

The pitfalls, the routes and the scenario suite that runs this application next to the Leyyo one
are in the README of the sample, one folder up. Everything of Velo is made up; see
[Velo is made up](https://github.com/leyyo-dev/test-mono/blob/main/docs/velo.md).
