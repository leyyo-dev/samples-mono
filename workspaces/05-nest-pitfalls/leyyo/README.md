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
░██ ░███████ ░██    ░██░██    ░██ ░███████
░██░██    ░██░██    ░██░██    ░██░██    ░██
░██░█████████░██    ░██░██    ░██░██    ░██
░██░██       ░██   ░███░██   ░███░██    ░██
░██ ░███████  ░█████░██ ░█████░██ ░███████
                    ░██       ░██
              ░███████  ░███████
```
<!-- banner:end -->
<!-- prettier-ignore-end -->

🟩 leyyo
🟩 samples
🟩 velo

🟦 typescript

🟥 x-bare-app
🟥 x-mr-child

# @leyyo/samples-nest-pitfalls-leyyo

The Leyyo half of the NestJS pitfalls sample: the routes of Velo's web shop on Leyyo, with the
`node:http` server and a store in memory, no containers. Its FQNs start with `velo.shop.`.

```sh
npm run build
npm start          # http://127.0.0.1:7261; PRJ_PORT and PRJ_HOST change it
node dist/a1.main.js   # the A1 variant: the start fails with leyyo.core.di.no-provider
node dist/a15.main.js  # A15: staff pages behind a bearer token, two global audit interceptors
node dist/a21.main.js  # A21: live news over WebSocket at /ws, `auth` message within 1 s
node dist/a22.main.js  # A22–A24: events on Kafka (BROKER_KAFKA_BROKERS, SAMPLE_TOPIC_DOMAIN)
node dist/a25.main.js  # A25: a job every 2 s, its claims on PostgreSQL (SQL_POSTGRES_*, SAMPLE_RUN)
node dist/a26.main.js  # A26: local events, one listener always fails
node dist/a28.main.js  # A28: a 2 s report at /slow, for SIGTERM while it runs
```

The tokens of A15 and A21 are `customer-token` and `staff-token` (`src/token-security.ts`).

The pitfalls, the routes and the scenario suite that runs this application next to the NestJS one
are in the README of the sample, one folder up. Everything of Velo is made up; see
[Velo is made up](https://github.com/leyyo-dev/test-mono/blob/main/docs/velo.md).
