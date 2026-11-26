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
```
<!-- banner:end -->
<!-- prettier-ignore-end -->

🟩 leyyo
🟩 samples
🟩 velo
🟩 nestjs
🟩 comparison

🟦 typescript

🟥 x-bare-app
🟥 x-mr-child

# @leyyo/samples-nest-pitfalls

NestJS pitfalls, side by side. The routes of Velo's web shop run twice, on NestJS and on Leyyo,
and one scenario suite sends every request to both applications and asserts what each answers.
A claim about NestJS is therefore a test that runs NestJS, not a sentence.

- `nest/`: NestJS 12 on Express, with class-validator and class-transformer in the documented
  default setup: one global `ValidationPipe({ whitelist: true, transform: true })` and
  `enableShutdownHooks()`; built with `tsc`, the default compiler of `nest build`. A variant adds
  only the packages its documentation adds for the feature: `@nestjs/websockets` with
  `@nestjs/platform-ws`, `@nestjs/microservices` with `kafkajs`, `@nestjs/schedule`,
  `@nestjs/cqrs`.
- `leyyo/`: the same routes on Leyyo with the `node:http` server and memory stores. Its FQNs
  start with `velo.shop.`. A variant adds the Leyyo package of its feature.
- `test/`: the scenario suite. `build.setup.ts` builds both applications once; every test file
  starts each application (or a variant of it, `dist/{entry}.js`) from its build in a process of
  its own (as `npm start` does) on a free port, and sends the same requests to both:
  `pitfalls.test.ts` (round 1), `websocket.test.ts`, `kafka.test.ts`, `cron.test.ts`,
  `shutdown.test.ts`, `interceptors.test.ts` and `events.test.ts` (round 2).

NestJS is used as it is normally used, neither crippled nor tuned: design is compared to design,
bugs to bugs. Where NestJS does not show a reported pitfall on its current major, the test records
what it really does. The same goes for Leyyo: an open defect (C1) is asserted as it is today.

The data is Velo's: the bikes are models of the Velo dictionary (`@leyyo/test-velo`), the customers
its people. Everything of Velo is made up; see
[Velo is made up](https://github.com/leyyo-dev/test-mono/blob/main/docs/velo.md).

## Run it

From the root of samples-mono, once:

```sh
npm install
```

The scenario suite (it builds both applications first):

```sh
cd workspaces/05-nest-pitfalls
npm test
```

The Kafka and cron scenarios need the containers `my-kafka-test` and `my-postgres` of the Docker
catalog (`~/projects/manage/docker/README.md`) and their keys; without the keys they are skipped.
Both applications read the same keys:

```sh
export BROKER_KAFKA_BROKERS=localhost:9095
export SQL_POSTGRES_HOST=127.0.0.1 SQL_POSTGRES_PORT=5432 SQL_POSTGRES_DATABASE=leyyo_test
export SQL_POSTGRES_USER=yelmer SQL_POSTGRES_PASSWORD='Fener77!!'
npm test
```

Each Kafka run makes topics of its own (`shop-leyyo-{run}.*`, `shop-nest-{run}.*`) and deletes
them at the end; each cron run writes rows of its own into `samples_cron_ticks` and deletes them.

One application on its own, then try it with `curl`:

```sh
npm run build -w @leyyo/samples-nest-pitfalls-leyyo
npm run start -w @leyyo/samples-nest-pitfalls-leyyo   # http://127.0.0.1:7261 (PRJ_PORT)

npm run build -w @leyyo/samples-nest-pitfalls-nest
npm run start -w @leyyo/samples-nest-pitfalls-nest    # http://127.0.0.1:7262 (PORT)

curl 'http://127.0.0.1:7261/bikes?inStock=false'
curl 'http://127.0.0.1:7262/bikes?inStock=false'
```

The `@leyyo` packages come from the Leyyo registry (Verdaccio, `http://localhost:4873`, through
`@leyyo:registry` in the user's `.npmrc`) until they are published to npm.

## The routes

| Route                       | What it does                                                   |
| --------------------------- | -------------------------------------------------------------- |
| `GET /bikes`                | the bikes, filtered by `?inStock=` and `?isElectric=`          |
| `GET /bikes/:id`            | one bike; declared before `/bikes/featured` on purpose         |
| `GET /bikes/featured`       | the bike of the week                                           |
| `POST /orders`              | an order with `lines[]` of `{ bikeId, quantity }`              |
| `GET /customers/:id`        | a customer; the handler returns the stored record              |
| `PATCH /customers/:id`      | changes the nickname, an optional field                        |
| `POST /customers`           | a sign-up; the handler spreads the body over its defaults      |
| `POST /reviews`             | a review; the handler assigns the body over `isVerified:false` |
| `GET /branches/:id`         | a branch whose bikes point back to it                          |
| `GET /branches/:id/raw`     | the same branch with no answer type on Leyyo                   |
| start of `a1*.main` entries | a controller that asks for a mailer it cannot get              |
| `GET /staff/orders`         | A15: behind a bearer token (`customer-token`, `staff-token`)   |
| `GET /staff/reports`        | A15: for the staff only; 403 for a customer                    |
| `GET /audit`                | A15: what the global audit interceptors saw                    |
| `/ws`, `POST /news`         | A21: live news over WebSocket, and its broadcast               |
| `POST /events/orders`       | A23: publishes a placed order on Kafka                         |
| `GET /events/seen`          | A22–A24: what the event handlers saw                           |
| `POST /repairs`             | A26: books a repair; an in-process event with two handlers     |
| `GET /repairs/board`        | A26: what the handler that does not fail wrote                 |
| `GET /slow`                 | A28: answers after two seconds                                 |
| the job of `a25.main`       | A25: every 2 s, a row into `samples_cron_ticks`                |

## Pitfalls

| Pitfall                                                                                | NestJS answers                                                                                                                                               | Leyyo answers                                                                                                                                                                               | Test        |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------- |
| A6 `lines[]` without `@ValidateNested` / `@Type`, a quantity of `"many"`               | 201, the order is placed with `quantity: "many"` and `totalCents: null`                                                                                      | 422 at `$.lines[0].quantity`                                                                                                                                                                | samples-t2  |
| A7 `?inStock=false` with `@Type(() => Boolean)`                                        | 200, the bikes **in** stock (`Boolean('false')` is true)                                                                                                     | 200, the bikes out of stock                                                                                                                                                                 | samples-t3  |
| A7 `?isElectric=false` without a conversion                                            | 400 `isElectric must be a boolean value`                                                                                                                     | 200, the bikes that are not electric                                                                                                                                                        | samples-t4  |
| A8 `{ "nickname": null }` to `nickname?: string`                                       | 200, `nickname` stored as `null`                                                                                                                             | 200, null is no value of `string \| undefined`; the nickname stays                                                                                                                          | samples-t5  |
| A9 a sign-up with `isAdmin: true`                                                      | 201, `isAdmin` dropped (whitelist)                                                                                                                           | 201, `isAdmin` dropped (strip, the default)                                                                                                                                                 | samples-t6  |
| A9 a review with `isVerified: true`                                                    | 201, dropped silently; refusing needs `forbidNonWhitelisted` on the pipe                                                                                     | 422 at `$.isVerified`, `unknown field`, with `@Dto({ extra: 'reject' })` on the DTO                                                                                                         | samples-t7  |
| A14 `GET /bikes/featured` after `GET /bikes/:id`                                       | 404 `Bike featured not found`                                                                                                                                | 200, the bike of the week                                                                                                                                                                   | samples-t9  |
| A10 a customer record with `passwordHash` returned from the handler                    | 200 with `passwordHash`                                                                                                                                      | 200 without it: `@Output(CustomerDto)` is a whitelist                                                                                                                                       | samples-t10 |
| A11 a branch whose bikes point back to it                                              | 500; log: `TypeError: Converting circular structure to JSON`                                                                                                 | 200 through `@Output(BranchDto)`, the back reference is not declared                                                                                                                        | samples-t11 |
| A11 the same cycle with no answer type (`@Output('unknown')` on Leyyo)                 | 500, as above                                                                                                                                                | 500; log: `leyyo.core.handler.circular-output` at `BranchesController.raw`, with a fix                                                                                                      | samples-t12 |
| A1 a mailer asked for by an interface, or by a class imported with `import type`       | the start fails: `can't resolve dependencies ... (?)`, the argument at index [0] (`Function` for the type-only import)                                       | `@Inject` takes a value, so neither compiles; a key nobody provides fails the start: `No provider for Token(velo.shop.Mailer), required by the @Inject accessor ReceiptsController._mailer` | samples-t13 |
| C1 a body of `[]`, `null` or `"x"` to an all-optional DTO                              | 400 (class-validator: object expected; the JSON parser refuses `null` and strings)                                                                           | 200, read as `{}`: an open defect, todo server-366; the test flips when it is fixed                                                                                                         | samples-t8  |
| A21 a WebSocket client without a token, `@UseGuards` on the gateway / `isAuthRequired` | stays connected and receives the broadcast; its guarded message is answered `Internal server error` (an `HttpException` on WebSocket)                        | receives nothing, closed with 1008 `authentication timeout` after 1 s                                                                                                                       | samples-t14 |
| A22 a Kafka event with `quantity: "many"`, hybrid app without `inheritAppConfig`       | the handler gets it unchecked: the global `ValidationPipe` is not applied                                                                                    | `@Input` refuses it: to the dead letters with `dlq-attempts: 1`, `leyyo.core.ValidationError`, never retried                                                                                | samples-t15 |
| A23 a `Correlation-Id` on the request that publishes                                   | the message carries no headers; the consumer's log line has no id                                                                                            | the consumer runs in the call: `asl.correlationId` and its log line carry the id                                                                                                            | samples-t16 |
| A24 a handler that always fails, a good message behind it on the partition             | kafkajs retries it 6 times in the consumer, then the consumer crashes (`KafkaJSNumberOfRetriesExceeded`); the good message is never handled; no dead letters | 4 tries (1 s, 2 s, 4 s), then `.dlq` with `dlq-attempts: 4`; the good message is handled                                                                                                    | samples-t17 |
| A25 a job every 2 s on two replicas, rows into one PostgreSQL table                    | every replica runs every tick: 2 rows per tick                                                                                                               | one replica claims each tick in the scheduler's SQL store: 1 row per tick                                                                                                                   | samples-t18 |
| A28 SIGTERM while a 2 s request runs, a keep-alive client                              | with `enableShutdownHooks()`: the request completes, new connections are refused, the process ends by the signal after Node's 5 s keep-alive timeout         | the request completes, new connections are refused; then the open connection holds the drain for its 10 s and the drain hook fails: exit 1 (a defect)                                       | samples-t19 |
| A15 a 401 from the token guard and a 403 from the staff guard, a global interceptor    | the interceptor sees neither; guards run before interceptors                                                                                                 | the default interceptor (`wraps: 'handler'`) sees neither; one with `wraps: 'call'` sees both                                                                                               | samples-t20 |
| A26 one of two in-process event handlers throws                                        | `@nestjs/cqrs` logs it (`has thrown an unhandled exception`); the process stays up, the other handler runs                                                   | `@leyyo/app-events` logs it (`a local event listener failed`); the process stays up, the other listener runs                                                                                | samples-t21 |

Where NestJS did not show the reported pitfall:

- A7: the default setup does not turn `"false"` into `true`; it refuses it (400). The flip happens
  with the usual fix, `@Type(() => Boolean)` on the field (samples-t3), and with
  `enableImplicitConversion`, which the default setup leaves out.
- A9: `whitelist: true` drops unknown fields as Leyyo's strip mode does; the difference is only
  that Leyyo can refuse them per DTO.
- A1: NestJS 12 fails the start too, as Leyyo does; its message names the index of the argument,
  not the dependency, and its hint about `import type` shows on the interface case, not on the
  type-only import.
- A11 with no answer type: both answer 500; the difference is the log.
- A21: the guards of a gateway do run for its messages; they do not run for the connection, so
  the claim holds for what a gateway sends (broadcasts), not for what it answers.
- A24: Nest does not lose the message; it retries it inside the consumer, which then crashes, and
  the partition stays stuck behind it. A dead-letter topic is the application's own work.
- A28: with `enableShutdownHooks()`, as the documentation says, Nest drains well: the running
  request completes and new connections are refused. Without it the claim holds; this sample does
  not test that, since the documentation says to turn it on.
- A26 does not hold on `@nestjs/cqrs` 12: a handler that throws is caught and logged, and the
  other handlers run.
- A15 holds, and Leyyo's default interceptor behaves as Nest's; the difference is that Leyyo has
  `wraps: 'call'` for an interceptor that must see the guards' errors.

Defects of Leyyo the sample records as they are, so their tests flip when they are fixed: C1
(todo server-366) and the A28 drain with a kept-alive connection.

The next round of this sample (A27 GraphQL: N+1 and guards per field) is listed in
`docs/samples.md` of samples-mono.
