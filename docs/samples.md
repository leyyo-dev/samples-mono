# Samples

The list of the samples Leyyo needs: runnable example projects that show every feature, preset,
provider and command, for the docs, the tutorials and the getting-started guide. Every entry has
the status `todo` until its sample code exists (leyyo rule `prd.7`: a new feature adds its entry
here in the same change, and its story to its repository's `docs/use-cases.md`).

Made on 2026-11-17 from the `docs/use-cases.md` of every repository and the tests that exercise
each feature.

## How to read it

- **Tiers** go from the first service to a platform of several services. A reader goes down the
  tiers; each sample uses only what the tiers above it showed, plus its own topic.
- **A sample** is one runnable project (`samples-mono/workspaces/<tier>-<name>`), with its own
  README that links to the use cases it shows. It runs on memory drivers first, then, when it shows
  a real server, on the containers of the leyyo catalog (`ly-<name>`, `test-containers/README.md` of
  leyyo/docker-compose).
- **The comparison samples** (tier 05) live in leyyo/nest-vs-leyyo-mono, a repository of their
  own: one topic per folder, its NestJS and Leyyo applications in workspaces of their own (each
  framework builds with its own decorators) and a third workspace with the scenarios that send the
  same requests to both.
- **An entry** is one feature the sample must show:
  - **Feature:** the heading of its use case;
  - **Repo:** the repository whose `docs/use-cases.md` holds it;
  - **Tests:** where the code to borrow from is, under `<repo>/workspaces/`;
  - **Needs:** `none` (memory drivers or in process), a container, or `account` (a cloud account);
  - **Status:** `todo` until the sample shows it, then `done`.
- A feature that is only planned in its repository is marked `(planned)`; its sample comes after
  the feature.

## The running example: a bicycle shop

Every sample tells a part of one story: **Velo**, a bicycle shop chain with branches, a web shop,
a workshop for repairs and a fleet of rental e-bikes, buying from a parts supplier. Its FQNs start
with `velo.` and then the service, like Leyyo's own `leyyo.` (`velo.catalog.Bike`,
`velo.orders.OutOfStockError`); no reverse domain, so no real domain is named. Each sample's
**Scenario** says which part it shows; where a feature does not fit the shop, the scenario takes a
neighbour (the rental fleet, the workshop, the supplier). The tiers grow the shop: one service at
00.1, the whole chain at 90.1. A new sample gets its scenario in the same story.

Its data comes from `@leyyo/test-velo` (leyyo/test-mono): the cities, people, brands, models,
suppliers, branches and logos, and seeded factories over them. Everything of Velo is made up; see
[Velo is made up](https://github.com/leyyo-dev/test-mono/blob/main/docs/velo.md).

## Tiers and samples

| Tier         | Sample                    | Shows                                                                        |
| ------------ | ------------------------- | ---------------------------------------------------------------------------- |
| 00-start     | 00.1 first-service        | `npm create leyyo`, one route, a DTO, an error, a test                       |
| 05-compare   | 05.1 nest-pitfalls        | moved to leyyo/nest-vs-leyyo-mono: NestJS and Leyyo, topic by topic          |
| 10-core      | 10.1 decorators           | the registry, decorator rules, parametric bases, FQNs, stereotypes           |
|              | 10.2 types-and-dtos       | type expressions, generics, enums, interfaces as DTOs, rules on types        |
|              | 10.3 rules-and-pipes      | validators, pipes, asserts, zod, formats                                     |
|              | 10.4 errors               | error classes, developer errors, error texts                                 |
|              | 10.5 di-and-lifecycle     | DI, call scope, overrides, lifecycle, units, tasks                           |
|              | 10.6 config               | config sections, secrets, presets, settings, live changes                    |
|              | 10.7 context-and-language | the call context, the caller's language, texts, the text client              |
|              | 10.8 logs                 | masking, levels, writers, ECS                                                |
|              | 10.9 utilities            | util-mono, text-mono                                                         |
|              | 10.10 templates           | template-mono                                                                |
| 20-http      | 20.1 server-providers     | one app on every provider, functions, static files, pages                    |
|              | 20.2 contract-and-remote  | `@HttpApi`, `@Remote`, errors revived, versions, lists                       |
|              | 20.3 http-client          | the client over six libraries, limits, retries, tokens                       |
|              | 20.4 streams-and-uploads  | NDJSON, SSE, uploads, downloads, redirects                                   |
|              | 20.5 api-docs             | OpenAPI, AsyncAPI, viewers                                                   |
|              | 20.6 bulk                 | `POST /bulk`                                                                 |
| 30-realtime  | 30.1 websocket-chat       | ws and Socket.IO, auth, rooms across pods                                    |
|              | 30.2 grpc-service         | proto-first and code-first, gRPC-Web, streams                                |
|              | 30.3 graphql-api          | resolvers, batch fields, limits, subscriptions, scalars, federation          |
| 40-messaging | 40.1 broker-events        | brokers, retries, DLQ, broadcast groups                                      |
|              | 40.2 job-queue            | queues, pg-boss features, tenants                                            |
|              | 40.3 pubsub-signals       | pub/sub on Redis, NATS, PostgreSQL                                           |
|              | 40.4 mqtt-devices         | MQTT, the broker in process, devices                                         |
|              | 40.5 cqrs-commands        | commands over a queue or HTTP                                                |
|              | 40.6 scheduler            | jobs across pods, remote control                                             |
|              | 40.7 saga                 | a process over several services with compensations                           |
|              | 40.8 state-machine        | the states of a document and the moves between them                          |
|              | 40.9 flow-engine          | connectors the application attaches, flows of nodes and ports                |
| 50-data      | 50.1 sql                  | the SQL drivers, knex, Kysely                                                |
|              | 50.2 orm-adapters         | Prisma, TypeORM, Mongoose, MikroORM, Drizzle, Sequelize                      |
|              | 50.3 newsql               | CockroachDB, YugabyteDB, TiDB, Spanner                                       |
|              | 50.4 document-stores      | Couchbase, MongoDB, Firestore, DynamoDB, Cosmos DB                           |
|              | 50.5 entity-catalog       | the entity layer                                                             |
|              | 50.6 cache                | cache, cache-aside                                                           |
|              | 50.7 bucket-files         | object storage                                                               |
|              | 50.8 search               | search engines                                                               |
|              | 50.9 vectors-and-llm      | vector stores, LLMs, RAG                                                     |
|              | 50.10 analytics           | columnar and time series                                                     |
|              | 50.11 graph               | graph databases                                                              |
|              | 50.12 wide-column         | wide-column databases                                                        |
|              | 50.13 legacy-integration  | SFTP, SSH, FTP, LDAP, SOAP, IMAP                                             |
|              | 50.14 email               | e-mail providers                                                             |
|              | 50.15 sms                 | SMS providers                                                                |
|              | 50.16 payment             | payment providers                                                            |
| 60-security  | 60.1 authentication       | schemes, JWT, API keys, Basic                                                |
|              | 60.2 authorization        | permissions, policies, record and field access                               |
|              | 60.3 caller               | IP, geo, app version, origin, cookies, sessions, CSRF, limits                |
|              | 60.4 data-protection      | protectors by purpose, a key ring that rotates, encrypted cookies and fields |
| 70-ops       | 70.1 kubernetes-ready     | infra routes, drain, readiness, metrics, traces                              |
|              | 70.2 hub-and-hooks        | the hook server, hub areas, remote control                                   |
| 80-tooling   | 80.1 cli-tour             | the commands of `leyyo`                                                      |
|              | 80.2 codegen              | `generate`, `fill`, `gen`, codemods                                          |
|              | 80.3 cluster-release      | clusters of repositories, versions, publish                                  |
| 90-showcase  | 90.1 commerce-platform    | several services: catalog, orders, search, reports, events, hub              |

## 00-start

### 00.1 first-service

**Scenario.** The bike shop's first service lists its bicycles: `GET /bikes` and `POST /bikes`. A bike has a model, a frame size and a price; the answer never shows the purchase price. A bike that does not exist answers `RecordNotFoundError`, and a test calls the route without starting a server. The product text helper runs on the memory LLM model in the tests.

| Feature                                                       | Repo   | Tests                                                              | Needs | Status |
| ------------------------------------------------------------- | ------ | ------------------------------------------------------------------ | ----- | ------ |
| `leyyo new` and `npm create leyyo`                            | cli    | base/new.test cli-t231–t236; create-leyyo cli-t268                 | none  | todo   |
| `leyyo add` and `leyyo start`                                 | cli    | base/start-add.test cli-t237–t243                                  | none  | todo   |
| An application template for `leyyo new` (planned)             | cli    | –                                                                  | none  | todo   |
| Output is a whitelist                                         | common | core/handler.test common-t632–t633; core/dto.test common-t462–t465 | none  | todo   |
| Errors as classes with params, causes and a public face       | common | core/errors.test common-t525–t564                                  | none  | todo   |
| A test application from the test's own values                 | test   | base/test-kit.test test-t87–t94, test-t97–t99                      | none  | todo   |
| A handler called through the whole pipeline, without a server | test   | base/test-kit.test test-t87–t94                                    | none  | todo   |
| Errors asserted by their class                                | test   | base/test-kit.test test-t95–t96                                    | none  | todo   |
| Tests that answer requests without a network                  | server | base/http.test server-t163–t166                                    | none  | todo   |
| Tests without the network (HTTP client)                       | http   | base/memory.test http-t166–t167                                    | none  | todo   |
| A memory model and a shared suite (LLM)                       | llm    | base/memory.test llm-t93–t97                                       | none  | todo   |

## 05-compare

The comparison with NestJS moved to its own repository, leyyo/nest-vs-leyyo-mono
([leyyo-dev/nest-vs-leyyo-mono](https://github.com/leyyo-dev/nest-vs-leyyo-mono)), on 2026-11-26:
one workspace per topic, each with a NestJS and a Leyyo application of Velo's web shop and the
scenarios that send both the same requests. NestJS runs as its documentation sets it up, neither
crippled nor tuned. Its README has the full table of what each framework answers; the tests keep
their ids (`samples-t1` to `samples-t21`), new ones take `nvl-t` ids.

### 05.1 nest-pitfalls

| Feature                                                                           | Repo      | Topic of nest-vs-leyyo-mono             | Needs    | Status |
| --------------------------------------------------------------------------------- | --------- | --------------------------------------- | -------- | ------ |
| A6 nested DTO arrays checked without `@ValidateNested` (samples-t2)               | common    | `workspaces/validation`                 | none     | done   |
| A7 `?inStock=false` read as false (samples-t3, samples-t4)                        | common    | `workspaces/validation`                 | none     | done   |
| A8 `T \| undefined` and `T \| null` apart (samples-t5)                            | common    | `workspaces/validation`                 | none     | done   |
| A9 unknown fields stripped, or rejected per DTO (samples-t6, samples-t7)          | common    | `workspaces/validation`                 | none     | done   |
| C1 a body that is no object: one 422 at `$` (samples-t8)                          | server    | `workspaces/validation`                 | none     | done   |
| A10 the answer is a whitelist (samples-t10)                                       | common    | `workspaces/output-routes`              | none     | done   |
| A11 circular answers cut by `@Output` or named (samples-t11, samples-t12)         | common    | `workspaces/output-routes`              | none     | done   |
| A14 a fixed segment wins over `/:id` in any order (samples-t9)                    | server    | `workspaces/output-routes`              | none     | done   |
| A1 a dependency nobody provides fails the start by its name (samples-t13)         | common    | `workspaces/di`                         | none     | done   |
| A21 WebSocket authentication on connect (samples-t14)                             | websocket | `workspaces/websocket`                  | none     | done   |
| A22 broker messages checked by their DTO (samples-t15)                            | broker    | `workspaces/messaging`                  | kafka    | done   |
| A23 the call context in consumers (samples-t16)                                   | broker    | `workspaces/messaging`                  | kafka    | done   |
| A24 retries and dead letters without hand-written code (samples-t17)              | broker    | `workspaces/messaging`                  | kafka    | done   |
| A25 a cron job runs once across replicas (samples-t18)                            | scheduler | `workspaces/cron`                       | postgres | done   |
| A28 shutdown drains running requests (samples-t19; records a drain defect)        | app       | `workspaces/shutdown`                   | none     | done   |
| A15 an interceptor around the whole call sees the guards' errors (samples-t20)    | common    | `workspaces/interceptor`                | none     | done   |
| A26 an in-process event handler that throws (samples-t21)                         | app       | `workspaces/cqrs`                       | none     | done   |
| A27 GraphQL: batched fields against N+1, guards per field, expected errors logged | graphql   | `workspaces/graphql` (nvl-t1 to nvl-t5) | none     | done   |

## 10-core

### 10.1 decorators

**Scenario.** The catalog names its classes by FQN (`velo.catalog.Bike`, `velo.catalog.Wheelset`). One parametric base, `CatalogController(Bike)`, gives bikes, helmets and accessories the same routes. A route decorator put on a field by mistake stops the start with a guiding error.

| Feature                                                   | Repo   | Tests                                                                   | Needs | Status |
| --------------------------------------------------------- | ------ | ----------------------------------------------------------------------- | ----- | ------ |
| Standard decorators, no `reflect-metadata`                | common | core/registry.test common-t955–t964                                     | none  | todo   |
| Decorators that check where they are put                  | common | core/registry.test common-t967–t969; core/setup.test common-t1017–t1020 | none  | todo   |
| Parametric base classes and decorator presets             | common | core/rule.test common-t997–t1004                                        | none  | todo   |
| Names and roles every tool can read: FQNs and stereotypes | common | core/stereotype.test common-t1023–t1043                                 | none  | todo   |
| One copy of each package per process                      | common | core/package-guard.test common-t876–t881                                | none  | todo   |

### 10.2 types-and-dtos

**Scenario.** A bike is one of three: a road bike (gears), a mountain bike (suspension travel) or an e-bike (battery in Wh), picked by its `kind`. The frame size is a literal (`xs` to `xl`), the wheel size a format with limits, a rental's return time a format of primitive `date` and a branch's ledger number a `bigint` sent as text, and an order answers `Page<OrderLineDto>`. The order request is a plain TypeScript interface. A stock update with unknown fields or 10,000 lines is refused before the handler runs.

| Feature                                                            | Repo   | Tests                                                                | Needs | Status |
| ------------------------------------------------------------------ | ------ | -------------------------------------------------------------------- | ----- | ------ |
| Formats instead of the built-ins `text` and `integer`              | common | core/format.test common-t613–t619                                    | none  | todo   |
| A format says what its values are: the primitive and the wire form | common | core/format.test common-t620–t624; http client.test http-t82         | none  | todo   |
| Type expressions checked at every level                            | common | core/types.test common-t1091–t1109                                   | none  | todo   |
| Enums and literals known by name                                   | common | core/types.test common-t1110–t1114                                   | none  | todo   |
| Interfaces and type aliases as DTOs                                | common | core/infer.test common-t756–t759, common-t772–t773, common-t778–t780 | none  | todo   |
| Unions picked by a field or a key                                  | common | core/variants.test common-t1130–t1147                                | none  | todo   |
| Rules written on the type: format types and tags                   | common | core/infer.test common-t737–t746                                     | none  | todo   |
| Rules written as TypeScript types                                  | rule   | types/types.test rule-t129–t139                                      | none  | todo   |
| Input that cannot hurt the service: unknown fields and size limits | common | core/infer.test common-t763–t771; core/types.test common-t1123–t1124 | none  | todo   |
| One rule pipeline for input, output and logs                       | common | core/pipeline.test common-t889–t899                                  | none  | todo   |
| Checks compiled into one function (planned)                        | common | –                                                                    | none  | todo   |

### 10.3 rules-and-pipes

**Scenario.** The checkout's rules: the frame number is trimmed and upper-cased by a pipe, then checked by its pattern. The delivery date is at least tomorrow, and a basket holds at most 20 lines with no SKU twice. Either a pickup branch or a delivery address is given (a rule on the whole object). The largest discount is read from config, and the supplier's zod schema is reused as it is.

| Feature                                                      | Repo   | Tests                                                                  | Needs | Status |
| ------------------------------------------------------------ | ------ | ---------------------------------------------------------------------- | ----- | ------ |
| One rule that checks, documents and gives samples            | rule   | validator/validator.test rule-t177–t182, rule-t184–t185                | none  | todo   |
| Pipes that run at a fixed stage and never change their input | rule   | pipe/pipe.test rule-t97–t99, rule-t115–t119                            | none  | todo   |
| Rules on the items, keys and values of a collection          | rule   | validator/validator.test rule-t158–t162; pipe/pipe.test rule-t107–t111 | none  | todo   |
| Rules on the whole object                                    | rule   | validator/validator.test rule-t197–t198                                | none  | todo   |
| Dates relative to now and by their parts                     | rule   | validator/validator.test rule-t163–t166                                | none  | todo   |
| Wrong options fail where the rule is used                    | rule   | validator/validator.test rule-t173–t176; base/rule.test rule-t57–t59   | none  | todo   |
| Violations that are errors with a name, never with the value | rule   | zod/zod.test rule-t201; validator/validator.test rule-t183             | none  | todo   |
| zod as one copy, with Leyyo's errors                         | rule   | zod/zod.test rule-t200–t206                                            | none  | todo   |
| Chained asserts in code, with the DTO pipeline               | rule   | assert/assert.test rule-t38–t55                                        | none  | todo   |
| Format values made in code                                   | rule   | validator/validator.test rule-t191–t196; format/format.test rule-t96   | none  | todo   |
| Rule options read from config                                | common | core/pipeline.test common-t910–t914                                    | none  | todo   |
| New format types and country packages (planned)              | rule   | –                                                                      | none  | todo   |
| Any Standard Schema library as a rule (planned)              | rule   | –                                                                      | none  | todo   |

### 10.4 errors

**Scenario.** Selling the last bike twice is an `OutOfStockError({ sku, branch })` (409), and an expired reservation a `ReservationExpiredError`. The reseller marketplace asks for RFC 9457 bodies. A developer who forgot `leyyo extract` for the `Bike` record finds the problem in `.TODO.md`, and a deliberate exception is silenced with `@Suppress` and its reason.

| Feature                                            | Repo   | Tests                                                                                                     | Needs | Status |
| -------------------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------- | ----- | ------ |
| Developer errors that guide                        | common | core/developer-guide.test common-t388–t392                                                                | none  | todo   |
| Problems only a developer can fix, in `.TODO.md`   | common | core/developer-todos.test common-t393–t396                                                                | none  | todo   |
| Developer warnings that can be silenced on purpose | common | core/developer-warning.test common-t397–t416; core/infer.test common-t779; core/override.test common-t874 | none  | todo   |
| One error body, filters, and RFC 9457 when asked   | server | base/error-filters.test server-t135–t145                                                                  | none  | todo   |
| Deciding what an error becomes                     | util   | enveloper/enveloper.test util-t101–t110                                                                   | none  | todo   |

### 10.5 di-and-lifecycle

**Scenario.** `OrderService` gets `StockService` and `PriceService` without tokens, and the call scope holds one customer's basket. The shop replaces the library's `PriceService` with its own Turkish VAT rules. `@Retryable` and `@Transactional` wrap the checkout. A deploy waits for running checkouts (draining), and a nightly stock recount runs as a task with the application's config.

| Feature                                                    | Repo   | Tests                                                         | Needs | Status |
| ---------------------------------------------------------- | ------ | ------------------------------------------------------------- | ----- | ------ |
| Dependency injection without string tokens or `forwardRef` | common | core/di.test common-t417–t437                                 | none  | todo   |
| A call scope that does not spread                          | common | core/call-scope.test common-t278–t290                         | none  | todo   |
| Replacing or copying a library class                       | common | core/override.test common-t870–t875; core/di.test common-t450 | none  | todo   |
| A lifecycle with draining, ordered hooks and time limits   | common | core/lifecycle.test common-t807–t824                          | none  | todo   |
| Lazy units found by name                                   | common | core/catalog.test common-t294–t304                            | none  | todo   |
| One middleware model on every transport                    | common | core/handler.test common-t634, common-t639                    | none  | todo   |
| Time limits on every call                                  | common | core/handler.test common-t637–t638                            | none  | todo   |
| Tasks that run with the application's config               | common | core/tasks.test common-t1044–t1049                            | none  | todo   |
| Wrapping any method of a service in order                  | common | core/method-interceptor.test common-t863–t865                 | none  | todo   |
| Connections by DI token (planned)                          | mqtt   | –                                                             | none  | todo   |

### 10.6 config

**Scenario.** Branch opening hours and the VAT rate are typed config sections, and the payment provider's key is a secret. A company preset fixes the currency (`TRY`) for every service. The summer sale percentage is a setting changed while the service runs, and rolled back when the new value is wrong.

| Feature                                                       | Repo   | Tests                                                                      | Needs | Status |
| ------------------------------------------------------------- | ------ | -------------------------------------------------------------------------- | ----- | ------ |
| Company-wide config values in code: `config.preset`           | common | core/config.test common-t361                                               | none  | todo   |
| Config sections as typed classes                              | common | core/config.test common-t340–t349; core/config-paths.test common-t323–t327 | none  | todo   |
| Secrets in config                                             | common | core/settings-secret.test common-t1007                                     | none  | todo   |
| Driver config: aliases, fallbacks and sections read on demand | common | core/config-alias.test common-t305–t322                                    | none  | todo   |
| Settings next to config, and listeners of changes             | common | core/settings.test common-t1008–t1016                                      | none  | todo   |
| Config changes while running, with rollback                   | app    | config/config-changes.test app-t51–t63                                     | none  | todo   |

### 10.7 context-and-language

**Scenario.** Customers write in Turkish, English and German; product names, errors and enum values answer in the caller's language on every transport. The texts start in the service's files, later come from the text server and change after a deploy. The rental site is a variation with its own wording, and its locale falls back to the shop's.

| Feature                                                       | Repo   | Tests                                                       | Needs | Status |
| ------------------------------------------------------------- | ------ | ----------------------------------------------------------- | ----- | ------ |
| A context in every call, with typed fields                    | common | core/asl.test common-t233–t239, common-t250–t253            | none  | todo   |
| The call's language on every transport, for errors and values | common | core/language.test common-t795–t800                         | none  | todo   |
| The caller's language for the whole call                      | caller | language/language.test caller-t148–t158                     | none  | todo   |
| Texts in layers, from files to a text server                  | common | i18n/texts.test common-t1181–t1187, common-t1191            | none  | todo   |
| Texts that change after a deploy: the text client             | i18n   | client/client.test i18n-t58–t64                             | none  | todo   |
| Two source modes: `server` and `app`                          | i18n   | client/client.test i18n-t65                                 | none  | todo   |
| Server texts in the error texts and `i18n.find`               | i18n   | client/client.test i18n-t67–t68                             | none  | todo   |
| Variations of the application                                 | i18n   | client/client.test i18n-t61; webhook/webhook.test i18n-t123 | none  | todo   |
| Languages: editable, publishable, default, aliases            | i18n   | client/client.test i18n-t66; base/model.test i18n-t38–t43   | none  | todo   |
| Locales: BCP 47, custom `-x-` locales and the fallback chain  | i18n   | locale/locales.test i18n-t83–t95                            | none  | todo   |
| Plural texts (planned)                                        | i18n   | –                                                           | none  | todo   |

### 10.8 logs

**Scenario.** Order logs keep the customer's name, phone and address masked, also in errors and nested objects. During a payment incident the checkout logger goes to `debug` on every pod without a restart, and stack traces stay short enough to read.

| Feature                                        | Repo   | Tests                                  | Needs | Status |
| ---------------------------------------------- | ------ | -------------------------------------- | ----- | ------ |
| Logs that mask personal data everywhere        | common | core/log.test common-t837, common-t840 | none  | todo   |
| Levels per logger name, changed while running  | log    | levels/levels.test log-t20–t26         | none  | todo   |
| Shorter stacks in log lines                    | log    | stack/stack.test log-t43–t46           | none  | todo   |
| Writers that neither crash nor fill the memory | log    | stdout/stdout.test log-t49–t62         | none  | todo   |
| pino's speed without pino's logger             | log    | pino/pino.test log-t29–t40             | none  | todo   |

### 10.9 utilities

**Scenario.** Order numbers are masked, so a competitor cannot count the shop's sales. Product slugs read right in Turkish (`karbon-yol-bisikleti`). Delivery dates stay in UTC whatever the pod's time zone, and calls to the supplier's stock API retry with jitter behind a circuit breaker.

| Feature                                                                          | Repo | Tests                                                              | Needs | Status |
| -------------------------------------------------------------------------------- | ---- | ------------------------------------------------------------------ | ----- | ------ |
| Masked ids: sequence numbers that cannot be counted                              | util | cloak/cloak.test util-t37–t39, util-t44–t46                        | none  | todo   |
| One retry for the whole platform                                                 | util | retry/retry.test util-t141–t168                                    | none  | todo   |
| Retries and circuit breakers on service methods: `@Retryable`, `@CircuitBreaker` | util | retry/retry.test util-t169–t170; circuit/circuit.test util-t27–t31 | none  | todo   |
| Dates in UTC, whatever the process's time zone                                   | util | date/date.test util-t83–t84, util-t92                              | none  | todo   |
| Utility types for the backend and the front end                                  | util | types/types.test util-t171–t180                                    | none  | todo   |
| Items compared by their key                                                      | util | collection/collection.test util-t56–t61, util-t69–t72              | none  | todo   |
| Slugs that read right in Turkish and with currency signs                         | text | slug/slug.test text-t24–t29, text-t32–t34                          | none  | todo   |
| Text cases as one type with names and aliases                                    | text | case/case.test text-t6–t10, text-t19–t21                           | none  | todo   |
| Libraries wrapped once, never installed by the application                       | text | case/case.test text-t18; slug/slug.test text-t35                   | none  | todo   |

### 10.10 templates

**Scenario.** The order confirmation and the workshop's repair receipt are templates in the customer's language. Their data is the order DTO, checked when the code compiles. A template cannot run code or loop without end, and the shop's name, address and logo reach every template.

| Feature                                            | Repo     | Tests                                                                      | Needs | Status |
| -------------------------------------------------- | -------- | -------------------------------------------------------------------------- | ----- | ------ |
| Templates that speak the caller's language         | template | mustache/mustache.test template-t49–t50                                    | none  | todo   |
| Template data checked when the code compiles       | template | base/template.test template-t29                                            | none  | todo   |
| Templates that cannot run code or grow without end | template | mustache/mustache.test template-t57, template-t60–t61                      | none  | todo   |
| The application's own values in every template     | template | base/template.test template-t27–t28; sources/sources.test template-t65–t68 | none  | todo   |
| More engines (planned)                             | template | –                                                                          | none  | todo   |

## 20-http

### 20.1 server-providers

**Scenario.** The web shop's API runs on Fastify, and the same application runs as a Lambda function for a campaign page. The product photos are static files, also on the function. A missing bike shows the shop's own error page by its name. `GET /categories/all` lists every category while `GET /categories/:category` shows one, whichever file was loaded first, and a route someone forgot to secure is named at startup and stays closed in production.

| Feature                                                             | Repo   | Tests                                                                                              | Needs                  | Status |
| ------------------------------------------------------------------- | ------ | -------------------------------------------------------------------------------------------------- | ---------------------- | ------ |
| The same application on Express, Fastify, `node:http` and functions | server | express, fastify, aws suites server-t84–t124                                                       | none                   | todo   |
| A server without a framework: `@leyyo/server-node`                  | server | node/node.test server-t84–t124                                                                     | none                   | todo   |
| Lambda, Azure Functions and Cloud Run functions without an adapter  | server | aws, azure, gcp handler.test server-t74–t77; base/node-runtime.test server-t247–t249               | none (deploy: account) | todo   |
| Paths that cannot slip past a gateway rule                          | server | base/http.test server-t185–t191, server-t224–t225                                                  | none                   | todo   |
| Static files served by Leyyo, on functions too                      | server | base/http.test server-t215–t219                                                                    | none                   | todo   |
| Pages from templates, with error pages by name                      | server | render/render.test server-t273–t286                                                                | none                   | todo   |
| Routes matched by specificity on every provider                     | server | node, express, fastify, aws, azure, gcp suites server-t83; base/route-checks.test server-t255–t258 | none                   | todo   |
| Route checks at startup                                             | server | base/route-checks.test server-t259–t262; base/http.test server-t156                                | none                   | todo   |
| Route style warnings and legacy APIs (planned)                      | server | –                                                                                                  | none                   | todo   |
| More providers (planned)                                            | server | –                                                                                                  | none                   | todo   |
| Every platform by its name: the platform catalog (planned)          | server | –                                                                                                  | none                   | todo   |
| A fetch provider under the function platforms (planned)             | server | –                                                                                                  | none                   | todo   |

### 20.2 contract-and-remote

**Scenario.** The `orders` service calls `catalog` through its contract, `@Remote(CatalogApi)`; `catalog` is written down once as `velo.catalog.CatalogService` (`@RemoteService`: its address, token, time limit and circuit), which the remote and a plain client of the same service share. An `OutOfStockError` thrown in `catalog` comes back in `orders` as its class. The bike list pages and filters by brand, size and price, and version 2 of the API adds `weightKg` in the media type.

| Feature                                                      | Repo   | Tests                                                                   | Needs | Status |
| ------------------------------------------------------------ | ------ | ----------------------------------------------------------------------- | ----- | ------ |
| One HTTP contract for the server and the client              | common | http/contract.test common-t1148–t1153                                   | none  | todo   |
| One input DTO with a source per field                        | common | http/contract.test common-t1154–t1155, common-t1159–t1160               | none  | todo   |
| Lists with paging and filters by contract                    | common | http/list-filter.test common-t1172–t1174                                | none  | todo   |
| API versions in the media type                               | common | http/contract.test common-t1163–t1168                                   | none  | todo   |
| Generic DTOs from input to OpenAPI                           | common | core/dto.test common-t472–t476; doc base/doc.test doc-t46               | none  | todo   |
| Errors revived across services by class                      | common | core/error-def.test common-t498–t504, common-t520–t524                  | none  | todo   |
| Errors from another service come back as their classes       | http   | suite http-t52–t58; base/client.test http-t111                          | none  | todo   |
| Calling a service through its contract: `@Remote`            | http   | base/remote.test http-t169–t182, http-t193–t194                         | none  | todo   |
| Each called service defined once: `@RemoteService`           | http   | base/remote.test http-t195–t199; util remote/remote.test util-t134–t136 | none  | todo   |
| Event streams that reconnect, typed                          | http   | base/remote.test http-t183–t192                                         | none  | todo   |
| The HTTP contract tested from both ends, in memory           | test   | base/integration.test test-t81–t82                                      | none  | todo   |
| Precognition: validate without running the handler (planned) | rule   | –                                                                       | none  | todo   |

### 20.3 http-client

**Scenario.** The shop calls the supplier's stock API and the cargo company's tracking API. Each call has its time limit, retries only safe methods, and carries the call's correlation id. When the cargo API is down, its circuit opens and the order page stops waiting for it.

| Feature                                          | Repo | Tests                                                              | Needs | Status |
| ------------------------------------------------ | ---- | ------------------------------------------------------------------ | ----- | ------ |
| One HTTP client over six libraries               | http | axios, fetch suites http-t40–t42; base/clients.test http-t117–t119 | none  | todo   |
| The same time and size limits with every library | http | suite http-t59–t63; base/client.test http-t102–t110                | none  | todo   |
| The call's context on every outgoing request     | http | base/client.test http-t83–t85, http-t87                            | none  | todo   |
| Retries that are safe by default                 | http | base/client.test http-t93–t101                                     | none  | todo   |
| A circuit breaker on a client or a `@Remote`     | http | base/client.test http-t101                                         | none  | todo   |
| Request hooks as middleware (planned)            | http | –                                                                  | none  | todo   |

### 20.4 streams-and-uploads

**Scenario.** The accountant exports every order of the year as NDJSON, and a customer follows a repair's status over server-sent events. Product photos upload within size limits, checked before and after their bytes; the workshop's repair videos upload in chunks from a tablet and resume after a cut; a bike's cover photo goes to Velo's own file service through its file hook, and the bike claims it when it is saved; invoices download as PDFs, and the redirect after payment never leads to another host.

| Feature                                                       | Repo   | Tests                                                                                                                             | Needs                  | Status |
| ------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------- | ---------------------- | ------ |
| Streams with back pressure: NDJSON and server-sent events     | server | suite server-t92, server-t94; base/http.test server-t205–t207                                                                     | none                   | todo   |
| Bodies and uploads within limits, refused cleanly             | server | base/http.test server-t154, server-t220–t223                                                                                      | none                   | todo   |
| Timeouts against slow clients, and a shutdown that drains     | server | suite server-t118; base/http.test server-t232–t235                                                                                | none                   | todo   |
| Redirects that never lead away, and downloads                 | server | base/http.test server-t194–t196, server-t211–t214                                                                                 | none                   | todo   |
| An abort signal when the client goes away (planned)           | server | suite server-t95 (part)                                                                                                           | none                   | todo   |
| Large uploads that survive a cut                              | file   | chunked/memory.test file-t4–t19; chunked/tus-client.test file-t20–t21; chunked-sql/sql-store.test file-t31–t33                    | none (postgres, minio) | todo   |
| One upload rule, checked before and after the bytes           | file   | upload/rules.test bucket-t231–t251; probe/file-prober.test                                                                        | none                   | todo   |
| A file a record keeps, in a file service of the company's own | file   | base/hook.test file-t56–t61; chunked/hook.test file-t62–t64; entity-mono base/files.test entity-t624–t627, suite entity-t621–t623 | none                   | todo   |
| A download that resumes, caches and never lies about its type | file   | download/download.test file-t79–t86; download/byte-ranges.test file-t87–t88; base/file-names.test file-t76–t78                    | none                   | todo   |
| Several files as one zip, streamed                            | file   | download/download.test file-t84; download/zip-writer.test file-t89–t90                                                            | none                   | todo   |
| Export the orders to CSV or Excel without a buffer            | file   | download/export.test file-t93–t94; download/csv-format.test file-t91; xlsx/xlsx.test file-t95–t96                                 | none                   | todo   |
| Uploads straight to the bucket                                | file   | direct/direct.test file-t98–t101, file-t103; direct/minio.test file-t102                                                          | none (minio)           | todo   |

### 20.5 api-docs

**Scenario.** A reseller marketplace builds its integration from the catalog's OpenAPI and the AsyncAPI of `orders.order-placed`. The error answers come from `@Throws`, the samples pass the rules, and the customer's phone number is marked as personal data in the schema.

| Feature                                         | Repo | Tests                                                       | Needs | Status |
| ----------------------------------------------- | ---- | ----------------------------------------------------------- | ----- | ------ |
| The document from what the server already runs  | doc  | openapi/openapi.test doc-t82–t95; base/doc.test doc-t43–t57 | none  | todo   |
| Error answers from `@Throws`                    | doc  | openapi/openapi.test doc-t86                                | none  | todo   |
| Separate schemas for the request and the answer | doc  | openapi/openapi.test doc-t89                                | none  | todo   |
| Samples that are stable and pass the rules      | doc  | base/doc.test doc-t70–t75                                   | none  | todo   |
| API versions in the media type (document)       | doc  | openapi/openapi.test doc-t92                                | none  | todo   |
| Event streams in the document                   | doc  | openapi/openapi.test doc-t88                                | none  | todo   |
| AsyncAPI from the senders and readers           | doc  | asyncapi/asyncapi.test doc-t27–t35                          | none  | todo   |
| Served only where it is safe                    | doc  | openapi/openapi.test doc-t99                                | none  | todo   |
| Viewers from the package, with no inline script | doc  | swagger-ui doc-t104–t108; asyncapi-ui doc-t23–t25           | none  | todo   |
| Personal data and secrets marked in the schema  | doc  | base/doc.test doc-t44, doc-t75                              | none  | todo   |

### 20.6 bulk

**Scenario.** The mobile app loads its home screen in one call: featured bikes, the basket and the nearest branch's opening hours, through `POST /bulk` and the real routes.

| Feature                               | Repo | Tests                      | Needs | Status |
| ------------------------------------- | ---- | -------------------------- | ----- | ------ |
| Bulk requests through the real routes | app  | bulk/bulk.test app-t37–t43 | none  | todo   |
| `Content-Language` on every transport | i18n | http/package.test i18n-t81 | none  | todo   |

## 30-realtime

### 30.1 websocket-chat

**Scenario.** A customer chats with the mechanic about a repair. Each repair ticket is a room that works across pods. The connection closes when the customer's token expires, and a client sending too many messages is limited.

| Feature                                              | Repo      | Tests                                                            | Needs   | Status |
| ---------------------------------------------------- | --------- | ---------------------------------------------------------------- | ------- | ------ |
| WebSocket on the HTTP port, on every server provider | websocket | ws/ws-lib.test websocket-t32–t46; base/ws.test websocket-t64–t67 | none    | todo   |
| The same handlers on ws and on Socket.IO             | websocket | socketio/socket-io.test websocket-t32–t46                        | none    | todo   |
| Messages through the same pipeline as HTTP           | websocket | ws/ws-lib.test websocket-t34–t35                                 | none    | todo   |
| Authentication after the upgrade, never in the URL   | websocket | ws/auth.test websocket-t47–t49                                   | none    | todo   |
| Connections that close when the token expires        | websocket | ws/auth.test websocket-t50                                       | none    | todo   |
| Rooms and broadcasts across pods                     | websocket | pubsub/relay.test websocket-t78–t81                              | redis   | todo   |
| A relay that browsers can trust                      | websocket | pubsub/relay.test websocket-t82, websocket-t84–t86               | redis   | todo   |
| Limits a slow or noisy client cannot break           | websocket | ws/security.test websocket-t93–t99, websocket-t101               | none    | todo   |
| Contexts per connection and per message              | websocket | ws/ws-lib.test websocket-t36; base/relay.test websocket-t60      | none    | todo   |
| Shutdown that drains sockets                         | websocket | base/ws.test websocket-t70–t74                                   | none    | todo   |
| WebSocket APIs of API Gateway (planned)              | websocket | –                                                                | account | todo   |
| Socket.IO long polling (planned)                     | websocket | –                                                                | none    | todo   |
| A message contract shared with front ends (planned)  | websocket | –                                                                | none    | todo   |

### 30.2 grpc-service

**Scenario.** The warehouse serves stock over gRPC to the branches' point-of-sale terminals, with a stream of stock changes and deadlines that reach the calls below. The branch's tablet app reads the same service over gRPC-Web.

| Feature                                                              | Repo | Tests                                                                     | Needs | Status |
| -------------------------------------------------------------------- | ---- | ------------------------------------------------------------------------- | ----- | ------ |
| gRPC handlers on the same model as HTTP                              | grpc | connect/connect.test grpc-t37, grpc-t40                                   | none  | todo   |
| Two gRPC libraries behind one API, tested against each other         | grpc | connect/connect-server.test grpc-t37–t60; grpcjs grpc-t37–t60             | none  | todo   |
| Code first: the `.proto` written from DTOs                           | grpc | connect/contract.test grpc-t88–t90                                        | none  | todo   |
| gRPC from code or from a `.proto` (generate)                         | cli  | base/generate.test cli-t188–t190                                          | none  | todo   |
| Requests checked against protovalidate rules                         | grpc | connect/validation.test grpc-t117                                         | none  | todo   |
| Errors as `google.rpc.Status`, revived by class on the client        | grpc | base/status.test grpc-t77–t80                                             | none  | todo   |
| Deadlines and cancels that reach the calls below                     | grpc | base/client.test grpc-t68; grpcjs grpc-t118                               | none  | todo   |
| Streams in the call's context, with back pressure                    | grpc | connect/each.test grpc-t98                                                | none  | todo   |
| Correlation and context fields across services, untrusted by default | grpc | grpcjs/grpc-js.test grpc-t125                                             | none  | todo   |
| gRPC-Web for browsers on the HTTP port                               | grpc | web/grpc-web.test grpc-t128–t136                                          | none  | todo   |
| Health and reflection, built in                                      | grpc | connect/reflection.test grpc-t111–t112; connect/infra.test grpc-t105–t109 | none  | todo   |
| A pool of typed clients, also by contract                            | grpc | connect/bound.test grpc-t82–t85                                           | none  | todo   |

### 30.3 graphql-api

**Scenario.** The web shop's front end asks in one GraphQL query for bikes with their sizes in stock and their reviews; the reviews load through batch fields. A subscription tells the customer when a sold-out bike is back in stock. A rental e-bike's battery level is an `Int`, its odometer a `Float`, the branch ledger a `Long` and the staff address an `Email` scalar. The catalog, the rental fleet and the people service join one federated graph as subgraphs; the fleet prices a catalog bike by its weight, and both the catalog (`brandLookup`) and the fleet (`rentalBike.brand`) answer a brand's lookup. The parts supplier's old Apollo subgraph moves over from its SDL (`leyyo g graphql --from`), its schema kept as it was.

| Feature                                                                       | Repo    | Tests                                                                                                                                  | Needs                                                   | Status |
| ----------------------------------------------------------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- | ------ |
| Resolvers on the same DTOs, rules and middleware as REST                      | graphql | base/graphql-engine.test graphql-t32; base/resolver.test graphql-t93–t98                                                               | none                                                    | todo   |
| Schema names that never fail the build, generics included                     | graphql | base/schema-builder.test graphql-t116–t118                                                                                             | none                                                    | todo   |
| The rules of a field written in the schema                                    | graphql | base/schema-builder.test graphql-t121–t122                                                                                             | none                                                    | todo   |
| Batch fields instead of DataLoader                                            | graphql | base/graphql-engine.test graphql-t44, graphql-t47                                                                                      | none                                                    | todo   |
| Hidden fields answer `null`                                                   | graphql | base/graphql-engine.test graphql-t75–t78                                                                                               | none                                                    | todo   |
| Middleware once per operation, `@Public` only when everything is public       | graphql | base/graphql-engine.test graphql-t36–t38                                                                                               | none                                                    | todo   |
| Limits on depth, fields, tokens and introspection                             | graphql | base/graphql-engine.test graphql-t49–t56                                                                                               | none                                                    | todo   |
| Errors by class, partial results and texts in the caller's language           | graphql | http/graphql-http.test graphql-t175–t180                                                                                               | none                                                    | todo   |
| Kebab-case values as GraphQL enums                                            | graphql | base/graphql-enum.test graphql-t80–t92                                                                                                 | none                                                    | todo   |
| GraphQL over HTTP on any server provider                                      | graphql | http/graphql-http.test graphql-t156–t163, graphql-t173–t174                                                                            | none                                                    | todo   |
| `@defer` and `@stream`                                                        | graphql | http/graphql-http.test graphql-t171; ws/graphql-ws.test graphql-t185                                                                   | none                                                    | todo   |
| Subscriptions on the HTTP port, with credentials and limits                   | graphql | ws/graphql-ws.test graphql-t181–t184, graphql-t186–t192, graphql-t197–t198                                                             | none                                                    | todo   |
| The SDL as a file (`leyyo-build schema`)                                      | graphql | cli build/schema.test cli-t263                                                                                                         | none                                                    | todo   |
| Scalars from formats: `Int` only where it fits                                | graphql | base/schema-builder.test graphql-t126–t131; base/graphql-engine.test graphql-t79                                                       | none                                                    | todo   |
| A subgraph of Apollo Federation 2                                             | graphql | federation/federation.test graphql-t148–t154; federation-compose/compose.test graphql-t142–t143                                        | none (composition in process; a router to show it live) | todo   |
| A shared shape as a GraphQL interface                                         | graphql | base/schema-builder.test graphql-t132–t134                                                                                             | none                                                    | todo   |
| Value types shared by subgraphs: lookups and paging `@shareable` on their own | graphql | base/schema-builder.test graphql-t135–t136; federation/federation.test graphql-t155; federation-compose/compose.test graphql-t144–t147 | none (composition in process)                           | todo   |
| A GraphQL schema kept as it is: `leyyo g graphql --from`                      | cli     | base/generate.test cli-t193; graphql base/schema-builder.test graphql-t125, graphql-t137–t140                                          | none                                                    | todo   |
| An Angular GraphQL client with the enum translation (planned)                 | graphql | –                                                                                                                                      | none                                                    | todo   |

## 40-messaging

### 40.1 broker-events

**Scenario.** An `orders.order-placed` event reaches stock, invoicing and the email service. A failed invoice is tried again, then goes to the dead letter topic. A price change goes to a broadcast group, so every pod clears its price cache.

| Feature                                              | Repo   | Tests                                                                  | Needs           | Status |
| ---------------------------------------------------- | ------ | ---------------------------------------------------------------------- | --------------- | ------ |
| One API over six brokers                             | broker | base/memory.test broker-t81–t83; kafka, rabbitmq suites broker-t81–t83 | kafka, rabbitmq | todo   |
| The same retries and dead letters on every broker    | broker | base/retry.test broker-t180–t182; base/replay.test broker-t175–t179    | kafka           | todo   |
| Handler timeout, abort signal and grace              | broker | base/consumers.test broker-t99, broker-t105–t108                       | none            | todo   |
| Correlation, data version and baggage in headers     | broker | base/events.test broker-t127–t129                                      | none            | todo   |
| Broadcast groups, one per pod                        | broker | suite broker-t82, broker-t88                                           | kafka           | todo   |
| Listeners and producers through the handler pipeline | broker | base/events.test broker-t115–t126                                      | none            | todo   |
| Optional brokers                                     | broker | base/health.test broker-t130–t131                                      | none            | todo   |
| Stop running handlers on shutdown (planned)          | broker | –                                                                      | none            | todo   |
| Live changes over a broker or webhooks (texts)       | i18n   | broker/broker.test i18n-t52–t56; webhook/webhook.test i18n-t123–t124   | none            | todo   |
| CloudEvents from event triggers (planned)            | server | –                                                                      | account         | todo   |

### 40.2 job-queue

**Scenario.** Jobs send order confirmations, build invoice PDFs and resize product photos. Every franchise branch is a tenant, so one busy branch never takes all the workers.

| Feature                                               | Repo  | Tests                                            | Needs           | Status |
| ----------------------------------------------------- | ----- | ------------------------------------------------ | --------------- | ------ |
| Job queues on PostgreSQL, Redis or SQS behind one API | queue | pgboss, bullmq, aws suites queue-t45–t47         | postgres, redis | todo   |
| BullMQ's features on pg-boss too                      | queue | pgboss/pgboss.test queue-t54–t64                 | postgres        | todo   |
| Concurrency per tenant on pg-boss                     | queue | pgboss/pgboss.test queue-t57                     | postgres        | todo   |
| Capability flags instead of silent no-ops             | queue | base/queue.test queue-t111                       | none            | todo   |
| Job timeout, abort signal and grace                   | queue | base/queue.test queue-t116–t124, queue-t127      | none            | todo   |
| Correlation and data version on every job             | queue | base/queue.test queue-t112–t115, queue-t125–t126 | none            | todo   |
| Workers and dispatchers through the handler pipeline  | queue | base/decorators.test queue-t69–t75               | none            | todo   |
| Optional queue connections                            | queue | base/health.test queue-t76–t77                   | none            | todo   |
| Stop running jobs on shutdown (planned)               | queue | –                                                | none            | todo   |

### 40.3 pubsub-signals

**Scenario.** When a price changes, every pod clears its local price cache at once. The small branch setup runs it on PostgreSQL, without Redis.

| Feature                                                  | Repo   | Tests                                                                   | Needs    | Status |
| -------------------------------------------------------- | ------ | ----------------------------------------------------------------------- | -------- | ------ |
| Signals every pod must see, on Redis, NATS or PostgreSQL | pubsub | redis, nats, postgres suites pubsub-t20–t23                             | redis    | todo   |
| Pub/sub on PostgreSQL, for services without Redis        | pubsub | postgres/postgres.test pubsub-t20–t31, pubsub-t110–t111                 | postgres | todo   |
| Sharing the connection of the cache or the database      | pubsub | redis/setup.test pubsub-t127–t130; postgres/setup.test pubsub-t116–t118 | redis    | todo   |
| Correlation id, data version and baggage in headers      | pubsub | base/base.test pubsub-t38–t40, pubsub-t49–t50                           | none     | todo   |
| A time limit for every handler, with an abort signal     | pubsub | base/base.test pubsub-t46–t48                                           | none     | todo   |
| Bounded memory: pending messages and channel markers     | pubsub | base/base.test pubsub-t42–t44, pubsub-t51–t52                           | none     | todo   |
| Every call has a ceiling                                 | pubsub | base/health.test pubsub-t66–t72                                         | none     | todo   |
| Optional connections                                     | pubsub | base/health.test pubsub-t63                                             | none     | todo   |
| A memory pub/sub and the shared suite for tests          | pubsub | base/memory.test pubsub-t20–t31; base/contract.test test-t12–t41        | none     | todo   |

### 40.4 mqtt-devices

**Scenario.** The rental e-bikes report their battery level and position over MQTT, and the docking stations lock and unlock them. Messages from bikes are never trusted, and a bike that was offline gets its commands when it comes back.

| Feature                                                   | Repo | Tests                                                        | Needs   | Status |
| --------------------------------------------------------- | ---- | ------------------------------------------------------------ | ------- | ------ |
| Acknowledged once the handler ran                         | mqtt | js/setup.test mqtt-t155; js/server.test mqtt-t56–t64         | none    | todo   |
| Persistent sessions survive a deploy                      | mqtt | base/session.test mqtt-t137–t141                             | none    | todo   |
| A broker inside the process                               | mqtt | aedes/aedes.test mqtt-t28–t35; base/broker.test mqtt-t71–t75 | none    | todo   |
| AWS IoT Core with X.509, SigV4 and custom authorizers     | mqtt | aws/setup.test mqtt-t38–t54; aws/server.test mqtt-t36–t37    | account | todo   |
| Messages from devices are not trusted                     | mqtt | base/mqtt.test mqtt-t114–t117, mqtt-t122                     | none    | todo   |
| Topic templates for publishers                            | mqtt | base/topic.test mqtt-t147; base/decorators.test mqtt-t84–t88 | none    | todo   |
| Correlation id and data version as MQTT 5 user properties | mqtt | base/mqtt.test mqtt-t112–t113                                | none    | todo   |
| A time limit for every handler, and a bounded backlog     | mqtt | base/mqtt.test mqtt-t120–t121, mqtt-t124–t125                | none    | todo   |
| Optional connections                                      | mqtt | base/health.test mqtt-t89                                    | none    | todo   |
| Connection hooks, a memory server and the shared suite    | mqtt | base/hook.test mqtt-t99–t101; base/memory.test mqtt-t56–t68  | none    | todo   |
| Broker over WebSocket (planned)                           | mqtt | –                                                            | none    | todo   |
| Broker clustering on Redis (planned)                      | mqtt | –                                                            | redis   | todo   |

### 40.5 cqrs-commands

**Scenario.** Reserving a bike (`ReserveBike`) and cancelling a reservation are commands through a queue; `GetBikeAvailability` is a query over HTTP. A command without a handler stops the start.

| Feature                                                                      | Repo | Tests                                 | Needs    | Status |
| ---------------------------------------------------------------------------- | ---- | ------------------------------------- | -------- | ------ |
| Every command is validated, logged, counted, traced and run in a transaction | cqrs | base/cqrs.test cqrs-t13–t16, cqrs-t25 | none     | todo   |
| Missing handlers fail the start, not the first call                          | cqrs | base/cqrs.test cqrs-t19–t24           | none     | todo   |
| One call wherever the handler is: routes to transports                       | cqrs | base/routing.test cqrs-t28–t33        | none     | todo   |
| Commands through a job queue, with a check of who sent them                  | cqrs | queue/queue.test cqrs-t48–t54         | postgres | todo   |
| Commands and queries over HTTP, never open                                   | cqrs | http/http.test cqrs-t34–t44           | none     | todo   |
| The data version of a queued command reaches the handler                     | cqrs | queue/queue.test cqrs-t53             | none     | todo   |
| No failed jobs while the service starts or stops                             | cqrs | queue/lifecycle.test cqrs-t46         | postgres | todo   |
| Waiting for a queued command's result (planned)                              | cqrs | –                                     | postgres | todo   |

### 40.6 scheduler

**Scenario.** Every night one pod syncs stock with the supplier, every morning customers get reminders of their service appointments, and every month the rental invoices are made. Staff run a job by hand with a payload, or pause it during the inventory count.

| Feature                                                    | Repo      | Tests                                                                         | Needs    | Status |
| ---------------------------------------------------------- | --------- | ----------------------------------------------------------------------------- | -------- | ------ |
| One run per scheduled time across pods                     | scheduler | base/scheduler.test scheduler-t114–t115; sql/sql-store.test                   | postgres | todo   |
| A job that must not overlap, across pods                   | scheduler | base/scheduler.test scheduler-t116                                            | postgres | todo   |
| History, progress and errors of each run                   | scheduler | base/scheduler.test scheduler-t103, scheduler-t108–t110                       | none     | todo   |
| Taking over a dead pod's run and resuming where it stopped | scheduler | base/scheduler.test scheduler-t128–t131                                       | postgres | todo   |
| A time missed while no pod ran                             | scheduler | base/scheduler.test scheduler-t132–t135                                       | postgres | todo   |
| Timeout, cancel, manual runs with a payload, dry runs      | scheduler | base/scheduler.test scheduler-t111–t113; base/commands.test scheduler-t65–t66 | none     | todo   |
| Pausing, switching off and stopping jobs from outside      | scheduler | base/commands.test scheduler-t61–t64, scheduler-t67–t69                       | none     | todo   |
| Remote control over HTTP, never open, with a live feed     | scheduler | http/http-plug.test scheduler-t170–t189                                       | none     | todo   |
| Testing a job without waiting for its time                 | scheduler | base/scheduler.test scheduler-t135                                            | none     | todo   |

### 40.7 saga

**Scenario.** A customer buys a bike: the branch reserves it, the card is charged, the cargo is booked. When the cargo company refuses, the payment is refunded and the bike goes back on the shelf.

| Feature                                                       | Repo | Tests                                                         | Needs       | Status |
| ------------------------------------------------------------- | ---- | ------------------------------------------------------------- | ----------- | ------ |
| Placing an order over stock, payment and shipping: a saga     | flow | saga/saga.test saga-t14–t30                                   | none        | todo   |
| Waiting for a bank transfer, with deadlines: saga waits       | flow | saga/saga.test saga-t38–t43                                   | none        | todo   |
| A person handles a failed saga run; saga metrics              | flow | saga/saga.test saga-t45–t47                                   | none        | todo   |
| A payment through a queue, its result in the saga: awaitReply | flow | saga/saga.test saga-t49–t51, t53–t54; saga-temporal flow-t193 | none        | todo   |
| A saga that waits for days, on Temporal                       | flow | saga-temporal/temporal.test flow-t174–t177, t186–t192         | ly-temporal | todo   |

### 40.8 state-machine

**Scenario.** The rental fleet's e-bikes are available, reserved, rented, in repair or retired. A bike is rented only with enough charge, a repair charges it, a reservation lapses after two hours, and the shop's machine extends the fleet's with a for-sale state.

| Feature                                                                             | Repo | Tests                                   | Needs | Status |
| ----------------------------------------------------------------------------------- | ---- | --------------------------------------- | ----- | ------ |
| The states of a rental bike: guards, actions, hooks                                 | flow | fsm/state-machine.test flow-t3–t10      | none  | todo   |
| Extending a machine with states and moves                                           | flow | fsm/state-machine.test flow-t11–t12     | none  | todo   |
| A machine kept as JSON and made again                                               | flow | fsm/state-machine.test flow-t13–t15     | none  | todo   |
| Moves by their names: events                                                        | flow | fsm/state-machine.test flow-t46–t50     | none  | todo   |
| A reservation that lapses: timeouts                                                 | flow | fsm/state-machine.test flow-t52–t57     | none  | todo   |
| The state field of an entity: moves saved with the record, timeouts as delayed jobs | flow | entity/entity-machine.test flow-t60–t65 | none  | todo   |

### 40.9 flow-engine

**Scenario.** The web shop confirms an order with a flow: an email to the customer through a connector the shop attaches, a bounced email leading to an SMS. The palette of the shop's editor lists the connectors with their forms and ports.

| Feature                                                                           | Repo | Tests                                                                              | Needs | Status |
| --------------------------------------------------------------------------------- | ---- | ---------------------------------------------------------------------------------- | ----- | ------ |
| Connectors the application attaches: schemas from DTOs, ports with kinds, secrets | flow | engine/flow-connectors.test flow-t70–t77                                           | none  | todo   |
| One shape for every editor: the flow types                                        | flow | types/types.test flow-t68                                                          | none  | todo   |
| Running a flow of nodes and ports: references, error edges, a step limit          | flow | engine/flow-engine.test flow-t83–t90                                               | none  | todo   |
| Branches and joins: If, Switch, Merge with node ports                             | flow | engine/logic-nodes.test flow-t91–t97, t184                                         | none  | todo   |
| Waiting for a bank transfer: Wait, Delay, signals, recovery, retries              | flow | engine/waits.test flow-t99–t104, t183                                              | none  | todo   |
| Loops and joins: Foreach, While, Merge any that stops late branches               | flow | engine/loops.test flow-t106–t108                                                   | none  | todo   |
| Flow runs on entities, waits as delayed jobs, one recovery host                   | flow | entity/entity-flow-store.test flow-t115–t117; base/base.test flow-t110–t113        | none  | todo   |
| Flow runs on every pod: a queue of runs and drive(runId)                          | flow | engine/queue.test flow-t121–t123                                                   | none  | todo   |
| Timeouts of isolated records: a job in the record's own isolation                 | flow | entity/isolated-machine.test flow-t205                                             | none  | todo   |
| A flow for every order: triggers and JSON Schemas checked with Ajv                | flow | engine/triggers.test flow-t126–t128                                                | none  | todo   |
| Made ids for nodes and edges, steps counted by port kind                          | flow | engine/metrics-ids.test flow-t130–t131                                             | none  | todo   |
| Drafts, published and archived versions of a flow                                 | flow | entity/flow-blueprints.test flow-t133–t136                                         | none  | todo   |
| One payment flow that every flow calls: FlowCall, depth, cycles, cancel           | flow | engine/calls.test flow-t140–t146                                                   | none  | todo   |
| An expense claim a manager approves: human tasks and the inbox                    | flow | engine/tasks.test flow-t148–t153, t182; entity/entity-task-store.test flow-t155    | none  | todo   |
| A claim nobody answers: reminders, snooze, escalations                            | flow | engine/tasks.test flow-t200–t202, t204                                             | none  | todo   |
| Deadlines in working hours, and who did what: calendar and task log               | flow | engine/tasks.test flow-t212–t213                                                   | none  | todo   |
| Flows that move between environments: export, preflight, import                   | flow | engine/calls.test flow-t206–t208; entity/flow-blueprints.test flow-t210–t211, t215 | none  | todo   |
| Trying a flow before it is published: samples, scenarios, a trace                 | flow | engine/simulate.test flow-t156–t160, t185                                          | none  | todo   |
| Every failure tried in CI: scenarios, callees, kept samples                       | flow | engine/simulate.test flow-t196–t197; entity/flow-blueprints.test flow-t198         | none  | todo   |
| Prices from tables: lookups and decision tables                                   | flow | engine/tables.test flow-t162–t164                                                  | none  | todo   |
| Rates that finance changes: named tables on entities                              | flow | entity/entity-table-store.test flow-t194                                           | none  | todo   |
| Totals without code: JSONata expressions                                          | flow | expression/expression.test flow-t166–t168, t181                                    | none  | todo   |
| A partner's code, isolated: the Code node in QuickJS                              | flow | code/code.test flow-t170–t172, t180                                                | none  | todo   |

## 50-data

### 50.1 sql

**Scenario.** Orders, customers and stock live in PostgreSQL. The checkout writes the order and lowers the stock in one transaction (`@Transactional`). A migration adds the frame number column, and a seed loads the demo catalog of 50 bikes.

| Feature                                                           | Repo    | Tests                                                                              | Needs                                | Status |
| ----------------------------------------------------------------- | ------- | ---------------------------------------------------------------------------------- | ------------------------------------ | ------ |
| One error class set for five databases                            | sql     | postgres, mysql sql-t239–t245; suite sql-t28–t31                                   | none (sqlite)                        | todo   |
| Named connections with one setup for every database               | sql     | base/database.test sql-t42–t59                                                     | none (sqlite)                        | todo   |
| Statements in the database's own dialect, the client for the rest | sql     | base/database.test sql-t53–t58, sql-t68–t74                                        | postgres                             | todo   |
| Timeouts that stop waiting forever, and stop the server too       | sql     | postgres sql-t251–t252, sql-t256; mysql sql-t205–t213                              | postgres                             | todo   |
| knex and Kysely on the same connection                            | sql     | knex/knex.test sql-t107–t115, sql-t125–t126; kysely sql-t134–t137                  | none (sqlite)                        | todo   |
| Transactions on service methods: `@Transactional`                 | sql     | sqlite/sqlite.test sql-t265, sql-t275–t276                                         | none (sqlite)                        | todo   |
| Migrations and seeds: `@leyyo/sql-migrate`                        | sql     | migrate/migrate.test sql-t153–t165; migrate/postgres.test sql-t166                 | none (sqlite); postgres for the lock | todo   |
| One migration engine for every data source: `@leyyo/migrate`      | migrate | base/migrate.test migrate-t6–t15; document migrate/migrate.test document-t171–t174 | none (memory stores)                 | todo   |
| A shared suite every driver passes                                | sql     | sqlite/sqlite.test sql-t25–t38                                                     | none                                 | todo   |
| Health, metrics and lifecycle hooks of every connection           | sql     | base/health.test sql-t83–t88; base/metrics.test sql-t101–t102                      | none                                 | todo   |

### 50.2 orm-adapters

**Scenario.** A shop whose catalog already runs on Prisma moves to Leyyo without rewriting it. The same `@Field` class drives the TypeORM and Mongoose schemas, and both share the Leyyo driver's pool.

| Feature                                             | Repo | Tests                                                                         | Needs         | Status |
| --------------------------------------------------- | ---- | ----------------------------------------------------------------------------- | ------------- | ------ |
| Keep your ORM when you move to Leyyo                | orm  | prisma/prisma.test orm-t125–t130; base/pool.test orm-t43–t52                  | none (sqlite) | todo   |
| One `@Field` class drives the schemas of five ORMs  | orm  | typeorm orm-t176–t178; mongoose orm-t97–t100; drizzle/tables.test orm-t78–t79 | none (sqlite) | todo   |
| One connection pool shared with the Leyyo driver    | orm  | prisma orm-t132; mikroorm orm-t93                                             | postgres      | todo   |
| ORM errors as Leyyo error classes                   | orm  | base/errors.test orm-t16–t19                                                  | none (sqlite) | todo   |
| Health, optional connections and metrics            | orm  | base/pool.test orm-t50; base/metrics.test orm-t34–t36                         | none          | todo   |
| MikroORM on SQL Server metrics and Oracle (planned) | orm  | –                                                                             | mssql         | todo   |

### 50.3 newsql

**Scenario.** The chain opens shops in three countries and moves its orders to CockroachDB. During a flash sale, two customers take the last bike at the same moment; the conflict asks for a retry, and the paid one is never taken twice. The ledger's tables ship as migrations with those of PostgreSQL (`leyyo migrate sql --cockroachdb ledger`).

| Feature                                                               | Repo   | Tests                                                              | Needs            | Status |
| --------------------------------------------------------------------- | ------ | ------------------------------------------------------------------ | ---------------- | ------ |
| A distributed SQL database is just another SQL connection             | newsql | cockroachdb newsql-t25–t26, newsql-t29–t30; spanner newsql-t39–t40 | cockroachdb      | todo   |
| Conflicts that ask for a retry, and outcomes that must not be retried | newsql | cockroachdb newsql-t31; yugabytedb newsql-t99                      | cockroachdb      | todo   |
| A busy cluster is not a down cluster                                  | newsql | base/errors.test newsql-t15–t17; tidb newsql-t77–t78               | cockroachdb      | todo   |
| Timeouts that stop the work on the server, schema changes included    | newsql | cockroachdb newsql-t34–t35; spanner newsql-t49                     | cockroachdb      | todo   |
| Migrations of a distributed SQL database, one pod at a time           | newsql | cockroachdb newsql-t37; spanner newsql-t70                         | cockroachdb      | todo   |
| Spanner's other dialect and features (planned)                        | newsql | –                                                                  | spanner-emulator | todo   |

### 50.4 document-stores

**Scenario.** Product content (descriptions and specs that differ per model) lives in MongoDB or Couchbase, and the customers' reviews in Firestore. A search pattern a user types is checked before the store sees it. The indexes of the product content come with the code, as migrations of the store (`leyyo migrate document --mongodb`).

| Feature                                                             | Repo     | Tests                                                                            | Needs                   | Status |
| ------------------------------------------------------------------- | -------- | -------------------------------------------------------------------------------- | ----------------------- | ------ |
| Five document stores behind one API                                 | document | base/memory.test document-t21–t60; couchbase, mongodb document-t127              | none (couchbase, mongo) | todo   |
| One query AST, run natively, the rest over a bounded scan           | document | base/narrow.test document-t75–t78                                                | none                    | todo   |
| Transactions on stores without interactive transactions             | document | base/buffered.test document-t64–t69                                              | none                    | todo   |
| Cosmos DB: one container, transactions inside a partition           | document | cosmos/cosmos.test document-t100–t102; cosmos/sql.test document-t117–t122        | cosmos-emulator         | todo   |
| Busy is not down: one set of error classes                          | document | base/errors.test document-t70–t72                                                | none                    | todo   |
| Timeouts that stop the server side too                              | document | mongodb/limits.test document-t180–t183; dynamodb/timeout.test document-t155–t157 | mongo                   | todo   |
| Regular expressions from users, checked                             | document | base/pattern.test document-t79–t87                                               | none                    | todo   |
| Migrations and seeds of a document store: `@leyyo/document-migrate` | document | migrate/migrate.test document-t171–t174                                          | none (memory)           | todo   |
| Unique and list indexes where the store has them                    | document | couchbase document-t127; mongodb/setup.test document-t192–t198                   | mongo                   | todo   |
| A memory store and a shared suite for every driver                  | document | base/memory.test document-t21–t63                                                | none                    | todo   |
| Health, metrics and optional stores                                 | document | base/metrics.test document-t74; base/hooks.test document-t73                     | none                    | todo   |
| DynamoDB queries through indexes (planned)                          | document | –                                                                                | dynamodb-local          | todo   |

### 50.5 entity-catalog

**Scenario.** Bike, Brand, Branch, Customer and Order are entities. An order embeds the bike and the branch as refs, so a report needs no join, and the select boxes of the admin read lookups; the web shop's GraphQL bike list shows each bike's brand and model as lookups, rendered by one component for any lookup. A removed product goes to the trash and comes back, every franchise is an isolation, product names are translated, and every write leaves its event in the outbox: a history service hears who moved a repair ticket of the workshop to "in progress" and when, the customer's e-mail protected. The operations team of the rental fleet reads the rentals of several branches at once through `across`, with its permission and a log line per read.

| Feature                                                                                                                                                                                                                                                                    | Repo    | Tests                                                                         | Needs           | Status |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ----------------------------------------------------------------------------- | --------------- | ------ |
| One definition drives every shape: view, lookup, ref                                                                                                                                                                                                                       | entity  | base/meta.test entity-t191–t194; base/repo.test entity-t305                   | none            | todo   |
| A lookup looks the same for every entity                                                                                                                                                                                                                                   | entity  | base/lookup.test entity-t232–t235                                             | none            | todo   |
| Relations embedded as refs: reads without joins                                                                                                                                                                                                                            | entity  | base/example.test entity-t154–t156                                            | none            | todo   |
| Historical or current, per edge, kept up to date by resumable jobs                                                                                                                                                                                                         | entity  | base/worker.test entity-t411; base/feeds.test entity-t159–t163                | none            | todo   |
| What a deleted source does: keep, mark, cascade                                                                                                                                                                                                                            | entity  | base/worker.test entity-t412–t413                                             | none            | todo   |
| Related values going in and out; a gone record looks like one that never existed                                                                                                                                                                                           | entity  | base/relations.test entity-t263–t269                                          | none            | todo   |
| One read per target entity: batches, request memo, lookup caches                                                                                                                                                                                                           | entity  | base/relations.test entity-t270–t274, entity-t277–t286                        | none            | todo   |
| Polymorphic relations                                                                                                                                                                                                                                                      | entity  | base/relations.test entity-t260–t262                                          | none            | todo   |
| Multi-tenancy that fails closed                                                                                                                                                                                                                                            | entity  | base/repo.test entity-t295–t296; base/isolation-keys.test entity-t184–t186    | none            | todo   |
| Keys that start with the isolation, for Cosmos DB partitions                                                                                                                                                                                                               | entity  | base/isolation-keys.test entity-t179–t183                                     | cosmos-emulator | todo   |
| Soft delete: the mark, no read finds the record, the purge minutes later                                                                                                                                                                                                   | entity  | base/repo.test entity-t306; base/refs.test entity-t245–t246                   | none            | todo   |
| Unique fields on every store                                                                                                                                                                                                                                               | entity  | base/repo.test entity-t297–t299; base/unique.test                             | none            | todo   |
| System fields, optimistic lock and fields a write may not change                                                                                                                                                                                                           | entity  | base/repo.test entity-t315–t318, entity-t323                                  | none            | todo   |
| Validation inside the repository                                                                                                                                                                                                                                           | entity  | base/repo.test entity-t327–t328                                               | none            | todo   |
| Derived fields, date parts and exchange amounts                                                                                                                                                                                                                            | entity  | base/refs.test entity-t236–t244                                               | none            | todo   |
| Translated record fields and texts by FQN                                                                                                                                                                                                                                  | entity  | base/labels.test entity-t190; base/lookup.test entity-t234–t235               | none            | todo   |
| Lazy schema upgrades, then in the background                                                                                                                                                                                                                               | entity  | base/upgrade.test entity-t406–t407                                            | none            | todo   |
| An index plan from the entity                                                                                                                                                                                                                                              | entity  | base/entity-schema.test entity-t140–t153                                      | postgres        | todo   |
| A transactional outbox                                                                                                                                                                                                                                                     | entity  | base/outbox.test entity-t209–t225                                             | none            | todo   |
| Workers that are safe to run twice                                                                                                                                                                                                                                         | entity  | base/worker.test entity-t418–t421                                             | none            | todo   |
| Cache-aside with negative cache, single flight and a revision guard                                                                                                                                                                                                        | entity  | base/repo.test entity-t319–t322, entity-t341–t345, entity-t350–t353           | redis           | todo   |
| Filters from callers, checked; reports in YAML                                                                                                                                                                                                                             | entity  | base/repo.test entity-t336–t340; base/report.test entity-t354–t357            | none            | todo   |
| Standard HTTP routes and GraphQL fields from the entity                                                                                                                                                                                                                    | entity  | http/api.test entity-t455–t456; graphql/entity-resolver.test entity-t439–t440 | none            | todo   |
| Lookups in GraphQL: one `Lookup` interface, a lookup type per entity and per enum list                                                                                                                                                                                     | entity  | graphql/lookups.test entity-t444–t454                                         | none            | todo   |
| Entity resolvers in one line                                                                                                                                                                                                                                               | graphql | entity graphql/entity-resolver.test entity-t439–t440                          | none            | todo   |
| Loops in the application lifecycle                                                                                                                                                                                                                                         | entity  | base/outbox.test entity-t226–t227                                             | none            | todo   |
| Lifecycle hooks, observers and notifications (planned)                                                                                                                                                                                                                     | entity  | base/repo.test entity-t312 (part)                                             | none            | todo   |
| Lifecycle events for a history service: `{entity}.record-created`, `.record-updated` (changed fields, the values before and after but those of `@IgnoreHistory`, `@Pii` / `@Encrypted` ones protected), `.record-trashed`, `.record-removed`, who, when and system changes | entity  | base/history.test entity-t170–t176; base/outbox.test entity-t209–t212         | none            | todo   |
| Explicit reads across isolations: `repo.across()`, permission `<entity FQN>:across`, logged                                                                                                                                                                                | entity  | base/across.test entity-t122–t126                                             | none            | todo   |
| A trash component (planned)                                                                                                                                                                                                                                                | entity  | –                                                                             | none            | todo   |
| The history of every record: who changed what, when (a history consumer of the lifecycle events; no leyyo service)                                                                                                                                                         | history | service/app.test history-t8–t13                                               | none            | todo   |

### 50.6 cache

**Scenario.** Product pages and prices are cached with cache-aside; an unknown SKU is cached as "not found". `@Cacheable` keeps `priceOf(sku)` and `@CacheEvict` clears it on a price change. A cache that is down only makes pages slower, never wrong.

| Feature                                                      | Repo   | Tests                                                                      | Needs | Status |
| ------------------------------------------------------------ | ------ | -------------------------------------------------------------------------- | ----- | ------ |
| Every write has a TTL, every key the service's prefix        | cache  | base/pool.test cache-t72–t75                                               | none  | todo   |
| Writes guarded by a revision                                 | cache  | suite cache-t51–t55; aside/cache-aside.test cache-t27–t29                  | redis | todo   |
| Secondary keys that never lead to the wrong value            | cache  | suite cache-t56–t61; aside/cache-aside.test cache-t30–t33                  | redis | todo   |
| Cache-aside for any value, done once                         | cache  | aside/cache-aside.test cache-t20–t37                                       | none  | todo   |
| Caching a service method: `@Cacheable`                       | cache  | aside/cacheable.test cache-t38–t45                                         | none  | todo   |
| A cache failure is a miss, and busy is not down              | cache  | base/errors.test cache-t65–t68; redis/timeout.test cache-t135–t141         | redis | todo   |
| One server, a Cluster or a proxy, said where it is set up    | cache  | redis/cluster.test cache-t46–t64; redis/single-server.test cache-t128–t130 | redis | todo   |
| A memory cache and a shared suite                            | cache  | base/memory.test cache-t46–t64                                             | none  | todo   |
| Health, metrics and hooks of every connection                | cache  | base/health.test cache-t69; base/metrics.test cache-t71                    | none  | todo   |
| Cache-aside with a negative cache and a shared cache (texts) | i18n   | cache/cache.test i18n-t57; client/client.test i18n-t71–t74                 | redis | todo   |
| Sessions behind a cache (planned)                            | caller | –                                                                          | redis | todo   |

### 50.7 bucket-files

**Scenario.** Product photos, invoices and warranty documents are in object storage. An invoice link is signed and expires, and the branches share one bucket, each under its own prefix.

| Feature                                                  | Repo   | Tests                                                                          | Needs        | Status |
| -------------------------------------------------------- | ------ | ------------------------------------------------------------------------------ | ------------ | ------ |
| Fifteen storages behind one API                          | bucket | base/memory.test bucket-t45–t65; s3/s3.test bucket-t184–t187, bucket-t198–t199 | none (minio) | todo   |
| Signed links that cannot carry stored XSS                | bucket | s3/s3.test bucket-t198–t199; suite bucket-t62–t63                              | minio        | todo   |
| Signed links on a plain folder                           | bucket | fs/fs.test bucket-t118–t122                                                    | none         | todo   |
| Create-only writes                                       | bucket | s3/s3.test bucket-t198–t199; gcs/gcs.test bucket-t45–t65                       | minio        | todo   |
| One key rule, and tenants sharing a bucket with a prefix | bucket | base/base.test bucket-t67–t69, bucket-t73–t84                                  | none         | todo   |
| A folder that behaves like object storage                | bucket | fs/fs.test bucket-t105–t112, bucket-t128–t133                                  | none         | todo   |
| GridFS for installations that already run MongoDB        | bucket | gridfs/gridfs.test bucket-t161–t164, bucket-t183                               | mongo        | todo   |
| One error class set, throttling as 429                   | bucket | s3/s3.test bucket-t188; azure/azure.test bucket-t36                            | none         | todo   |
| Downloads that cannot hold a connection forever          | bucket | s3/s3.test bucket-t193–t196; gridfs/gridfs.test bucket-t182                    | minio        | todo   |
| A memory bucket, a shared suite, health and metrics      | bucket | base/memory.test bucket-t45–t65; base/health.test bucket-t92–t94               | none         | todo   |
| Signed CDN links (planned)                               | bucket | –                                                                              | account      | todo   |

### 50.8 search

**Scenario.** A customer searches "red carbon road bike 54" with filters for size, price and brand; the search index is fed from the outbox, so a new bike is found as soon as it is saved. A new facet ships as a migration: a new index, the products copied over, the alias switched, once per deploy.

| Feature                                                                   | Repo   | Tests                                                                      | Needs        | Status |
| ------------------------------------------------------------------------- | ------ | -------------------------------------------------------------------------- | ------------ | ------ |
| Sixteen search engines, one API                                           | search | base/base.test search-t117–t144; meili/meili.test search-t230–t233         | none (meili) | todo   |
| Searches in the shape of the list filters                                 | search | suite search-t72–t85, search-t95                                           | none         | todo   |
| Declared indexes: the user's request is checked before the engine sees it | search | base/base.test search-t145–t152                                            | none         | todo   |
| The same matching on every engine                                         | search | suite search-t101–t104                                                     | none         | todo   |
| Writes that searches see                                                  | search | suite search-t93–t94                                                       | none         | todo   |
| Timeouts that stop the work                                               | search | elastic/elastic.test search-t195–t196; meili/meili.test search-t238–t239   | opensearch   | todo   |
| One set of errors for every engine                                        | search | base/base.test search-t126–t137                                            | none         | todo   |
| One connection for the database and its search                            | search | postgres/postgres.test search-t291–t300; mongo/mongo.test search-t255–t262 | postgres     | todo   |
| A shared suite every driver passes, and a memory engine for tests         | search | base/memory-suite.test search-t169–t173                                    | none         | todo   |
| Health checks, metrics and hooks per engine                               | search | base/health.test search-t156–t158; base/metrics.test search-t168           | none         | todo   |
| Locks across processes beside the indexes: `setRecordIf`                  | search | base/memory-suite.test search-t112–t116; elastic search-t112–t116          | none         | todo   |
| Migrations of a search engine, one pod at a time or one job               | search | migrate/migrate.test search-t240–t243                                      | none         | todo   |

### 50.9 vectors-and-llm

**Scenario.** A customer asks: "Which bike for a 1.70 m commuter with hills?" The assistant answers from the product specs and the workshop manual (vectors and RAG), and checks the stock through a tool whose arguments are validated. A new embedding model ships as a migration: a new collection, the texts embedded again, once per deploy.

| Feature                                                             | Repo   | Tests                                                                | Needs             | Status |
| ------------------------------------------------------------------- | ------ | -------------------------------------------------------------------- | ----------------- | ------ |
| Fourteen vector stores, one API                                     | vector | base/memory.test vector-t60–t61; qdrant/qdrant.test vector-t170–t171 | none (qdrant)     | todo   |
| One form of distance                                                | vector | base/store.test vector-t82, vector-t85                               | none              | todo   |
| Filters in the shape of the list filters                            | vector | base/memory.test vector-t60–t61; postgres vector-t164–t168           | none              | todo   |
| One set of errors for every vector library                          | vector | base/store.test vector-t72–t79                                       | none              | todo   |
| One connection for the SQL, document or cache layer and the vectors | vector | postgres/postgres.test vector-t160                                   | postgres          | todo   |
| LangChain retrievers on any store                                   | vector | langchain/langchain.test vector-t130–t132                            | none              | todo   |
| A shared suite every driver passes, and a memory store for tests    | vector | base/memory.test vector-t60–t61; sqlite vector-t32–t55               | none              | todo   |
| Locks across processes beside the collections: `setMarkerIf`        | vector | base/memory.test vector-t51–t55; sqlite vector-t51–t55               | none              | todo   |
| Migrations of a vector store, one pod at a time or one job          | vector | migrate/migrate.test vector-t133–t136                                | none              | todo   |
| One API over nine providers                                         | llm    | base/model.test llm-t111–t116; openai/openai.test llm-t247–t257      | ollama or account | todo   |
| Named connections with DI, lifecycle and config                     | llm    | base/model.test llm-t101–t103, llm-t127                              | none              | todo   |
| One set of errors and timeouts that always end                      | llm    | base/model.test llm-t105–t110, llm-t146–t150                         | none              | todo   |
| A tool loop with checked arguments                                  | llm    | base/model.test llm-t117–t120, llm-t134                              | none              | todo   |
| Refused, never dropped                                              | llm    | base/model.test llm-t128, llm-t137                                   | none              | todo   |
| Bridges to LangChain and the Vercel AI SDK                          | llm    | langchain llm-t194–t209; ai-sdk llm-t29–t50                          | none              | todo   |
| Computer use of OpenAI                                              | llm    | openai/openai.test llm-t256–t257                                     | account           | todo   |
| Driving the computer: `@leyyo/llm-computer` (planned)               | llm    | –                                                                    | account           | todo   |

### 50.10 analytics

**Scenario.** Sales per branch and month are reported from ClickHouse; the warehouse's tables and views ship as migrations (`leyyo migrate columnar --clickhouse`), run by one pod under a record lease. The rental e-bikes' battery readings go to a time series database and are read in hourly buckets. Their retention and downsampling rules ship as migrations, once per deploy.

| Feature                                                    | Repo       | Tests                                                                | Needs         | Status |
| ---------------------------------------------------------- | ---------- | -------------------------------------------------------------------- | ------------- | ------ |
| Eight analytical databases behind one thin layer           | columnar   | base/base.test columnar-t46–t54; duckdb/duckdb.test columnar-t25–t39 | none          | todo   |
| A base of its own, not the SQL base                        | columnar   | base/base.test columnar-t40–t45                                      | none          | todo   |
| Bulk insert as a first-class call                          | columnar   | base/base.test columnar-t55–t59                                      | none          | todo   |
| No integer loses a digit                                   | columnar   | duckdb columnar-t136–t147; bigquery columnar-t78–t84                 | none          | todo   |
| Timeouts that also stop the work on the server             | columnar   | clickhouse/clickhouse.test columnar-t102–t106                        | clickhouse    | todo   |
| Lost sessions come back on their own                       | columnar   | base/base.test columnar-t61–t65                                      | account       | todo   |
| One set of errors, throttling a 429                        | columnar   | base/base.test columnar-t46–t54                                      | none          | todo   |
| DuckDB in memory as the test database                      | columnar   | duckdb/duckdb.test columnar-t25–t39                                  | none          | todo   |
| Redshift over the protocol or the Data API, in one package | columnar   | redshift/redshift.test columnar-t25–t39                              | account       | todo   |
| Named connections in the lifecycle (columnar)              | columnar   | base/base.test columnar-t69–t70; base/hook.test columnar-t74–t75     | none          | todo   |
| Locks across processes in the warehouse: `setRecordIf`     | columnar   | duckdb/duckdb.test columnar-t34–t39; clickhouse columnar-t34–t39     | none (duckdb) | todo   |
| Migrations and seeds of an analytical database             | columnar   | migrate/migrate.test columnar-t152–t156                              | none (duckdb) | todo   |
| One point for six time series databases                    | timeseries | base/database.test timeseries-t45–t49; influx timeseries-t79–t85     | none (influx) | todo   |
| One read, raw or in buckets, on every driver               | timeseries | base/database.test timeseries-t55–t58                                | none          | todo   |
| Built on the other Leyyo connections                       | timeseries | postgres timeseries-t105–t110; redis timeseries-t125–t133            | postgres      | todo   |
| Never a silent cut                                         | timeseries | base/database.test timeseries-t59–t69                                | none          | todo   |
| One set of errors (time series)                            | timeseries | base/database.test timeseries-t50–t53                                | none          | todo   |
| A memory database and a shared suite (time series)         | timeseries | base/memory.test timeseries-t18–t37                                  | none          | todo   |
| Named connections in the lifecycle (time series)           | timeseries | base/database.test timeseries-t38–t44                                | none          | todo   |
| Range options: fill, several fields, limit (planned)       | timeseries | –                                                                    | none          | todo   |
| Locks and histories beside the series: `setRecordIf`       | timeseries | base/memory.test timeseries-t31–t37; redis timeseries-t31–t37        | none          | todo   |
| Migrations of a time series database, a pod or a job       | timeseries | migrate/migrate.test timeseries-t91–t95                              | none          | todo   |
| Retention and downsampling rules in the setup (planned)    | timeseries | –                                                                    | redis         | todo   |

### 50.11 graph

**Scenario.** A graph says which parts fit which bikes: cassettes, chains and brakes by groupset and frame. It also answers "customers who bought this helmet also bought". Its constraints and indexes ship as migrations (`leyyo migrate graphdb --neo4j`), and the nightly recomputation runs in one pod under a record lock.

| Feature                                                          | Repo    | Tests                                                         | Needs                | Status |
| ---------------------------------------------------------------- | ------- | ------------------------------------------------------------- | -------------------- | ------ |
| Seven graph databases, one setup and one lifecycle               | graphdb | base/database.test graphdb-t57–t72; neo4j graphdb-t127–t129   | neo4j                | todo   |
| One set of errors for every graph library                        | graphdb | base/database.test graphdb-t63–t71; neo4j graphdb-t130–t132   | neo4j                | todo   |
| Transactions in one shape                                        | graphdb | suite graphdb-t47–t49; gremlin graphdb-t105–t106              | arango               | todo   |
| A shared suite every driver passes, and a memory graph for tests | graphdb | base/memory.test graphdb-t78–t86                              | none                 | todo   |
| AWS Neptune with IAM                                             | graphdb | neptune/neptune.test graphdb-t140–t156                        | account              | todo   |
| Neo4j integers read whole                                        | graphdb | neo4j/neo4j.test graphdb-t134, graphdb-t137–t139              | neo4j                | todo   |
| Health checks, metrics and hooks per connection                  | graphdb | base/health.test graphdb-t73–t75; base/hooks.test graphdb-t76 | none                 | todo   |
| Locks across processes in the graph: `setRecordIf`               | graphdb | base/memory.test graphdb-t52–t56; neo4j graphdb-t52–t56       | none (memory); neo4j | todo   |
| Migrations and seeds of a graph database                         | graphdb | migrate/migrate.test graphdb-t122–t125                        | none (memory); neo4j | todo   |
| Dgraph writes in `execute` (planned)                             | graphdb | –                                                             | dgraph               | todo   |
| Large answers as streams (planned)                               | graphdb | –                                                             | neo4j                | todo   |

### 50.12 wide-column

**Scenario.** Every rental bike writes its ride log, one row per bike per day, to Cassandra or Bigtable. Reads go by key range and never scan without an end. The ride log's tables and indexes ship as migrations, and the nightly battery report runs in one pod under a `putIf` lock.

| Feature                                                       | Repo       | Tests                                                             | Needs                    | Status |
| ------------------------------------------------------------- | ---------- | ----------------------------------------------------------------- | ------------------------ | ------ |
| One row model for Cassandra, Bigtable, HBase and Azure Tables | widecolumn | base/base.test widecolumn-t65–t66; cassandra widecolumn-t103–t104 | none (cassandra)         | todo   |
| HBase without a Node.js client                                | widecolumn | hbase/hbase.test widecolumn-t119–t125                             | hbase                    | todo   |
| A scan that is refused where the keys have no order           | widecolumn | base/base.test widecolumn-t73–t76                                 | cassandra                | todo   |
| One set of errors for every wide-column database              | widecolumn | base/base.test widecolumn-t77–t80                                 | none                     | todo   |
| A memory database and a suite every driver passes             | widecolumn | base/memory.test widecolumn-t92–t94                               | none                     | todo   |
| Reads that never run without an end                           | widecolumn | base/base.test widecolumn-t84–t85, widecolumn-t87                 | none                     | todo   |
| Locks across processes: `putIf` and `deleteIf`                | widecolumn | base/memory.test widecolumn-t56–t60; cassandra widecolumn-t56–t60 | none (memory); cassandra | todo   |
| Migrations and seeds of a wide column database                | widecolumn | migrate/migrate.test widecolumn-t127–t130, widecolumn-t132        | none (memory); cassandra | todo   |
| Named connections in the lifecycle                            | widecolumn | base/base.test widecolumn-t61–t64                                 | none                     | todo   |
| Versions, TTL and conditional writes (planned)                | widecolumn | –                                                                 | cassandra                | todo   |
| Many rows at once (planned)                                   | widecolumn | –                                                                 | cassandra                | todo   |

### 50.13 legacy-integration

**Scenario.** The supplier drops its price list on SFTP every night, the accountant's invoice system speaks SOAP, staff sign in through the company's LDAP, and the supplier's order confirmations arrive by email (IMAP).

| Feature                                                     | Repo   | Tests                                                                        | Needs   | Status |
| ----------------------------------------------------------- | ------ | ---------------------------------------------------------------------------- | ------- | ------ |
| Legacy systems as first-class connections                   | legacy | base/base.test legacy-t15–t25                                                | none    | todo   |
| One file interface for SFTP and FTP                         | legacy | base/files-memory.test legacy-t30–t33; sftp legacy-t120–t141                 | openssh | todo   |
| SSH with a pinned host key                                  | legacy | ssh/ssh.test legacy-t181–t194                                                | openssh | todo   |
| LDAP: a service bind and user checks that do not disturb it | legacy | ldap/ldap.test legacy-t99–t109, legacy-t116                                  | lldap   | todo   |
| SOAP calls by operation name                                | legacy | soap/soap.test legacy-t147–t166                                              | none    | todo   |
| A test double for every driver                              | legacy | ssh/ssh-memory.test legacy-t172–t173; soap/soap-memory.test legacy-t145–t146 | none    | todo   |
| Waits that never last forever                               | legacy | ssh/ssh.test legacy-t195–t198; base/download-guard.test legacy-t26–t29       | none    | todo   |
| Systems not yet tried on real servers (planned)             | legacy | ldap legacy-t99–t109, imap legacy-t76–t86, ftp legacy-t116                   | account | todo   |

### 50.14 email

**Scenario.** An order confirmation goes out through the shop's own SMTP relay in development and through Postmark in production, with the receipt as an attachment and the branch as reply-to; the marketing team's newsletter goes through Resend under another name. A test of the checkout reads what the memory connection kept instead of sending mail.

| Feature                                                      | Repo  | Tests                                              | Needs | Status |
| ------------------------------------------------------------ | ----- | -------------------------------------------------- | ----- | ------ |
| E-mail providers as named connections                        | email | base/contract.test, smtp/smtp.test                 | none  | todo   |
| Messages checked before they leave                           | email | base/wire.test email-t95–t103                      | none  | todo   |
| Testing code that sends mail                                 | email | base/memory.test email-t66–t70                     | none  | todo   |
| Switching the e-mail provider without touching the callers   | email | resend, sendgrid, postmark tests email-t166–t170   | none  | todo   |
| Cloud APIs that sign every request, without the vendor's SDK | email | tencent, acs, alibaba tests email-t211, email-t220 | none  | todo   |

### 50.15 sms

**Scenario.** A rental reminder and the one-time code of a sign-in go to Turkish numbers through Netgsm under the shop's approved header, and to numbers abroad through Twilio under another name. One reminder reaches two of three customers: the third number is refused and marked unreachable, the other two are sent. A test of the sign-in reads the code the memory connection kept instead of sending an SMS.

| Feature                                            | Repo | Tests                                                  | Needs   | Status |
| -------------------------------------------------- | ---- | ------------------------------------------------------ | ------- | ------ |
| SMS providers as named connections                 | sms  | base/contract.test; twilio/twilio.test sms-t231–t234   | none    | todo   |
| Numbers and texts checked before they cost money   | sms  | base/wire.test sms-t110–t116                           | none    | todo   |
| Some recipients refused, the rest sent             | sms  | base/base.test sms-t95; base/memory.test sms-t100–t103 | none    | todo   |
| Testing code that sends SMS                        | sms  | base/memory.test sms-t79–t81                           | none    | todo   |
| Providers not yet tried on real accounts (planned) | sms  | every driver's live.test                               | account | todo   |

### 50.16 payment

**Scenario.** A rental is paid on the provider's hosted page: Turkish cards through Craftgate, cards abroad through Stripe under another name, so no card number ever reaches the rental's servers. The deposit is held at pick-up and captured in part at return; a damaged helmet is refunded later, and a refund that timed out is repeated with the same idempotency key. The webhook that says "paid" is verified before the rental is marked paid. A test of the return reads what the memory connection kept instead of charging a card.

| Feature                                               | Repo    | Tests                                                                                                                      | Needs   | Status |
| ----------------------------------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------- | ------- | ------ |
| Payment providers as named connections                | payment | base/contract.test; stripe/stripe.test payment-t244–t249                                                                   | none    | todo   |
| Requests and amounts checked before they cost money   | payment | base/base.test payment-t84–t86; base/tools.test payment-t107–t108                                                          | none    | todo   |
| A hosted checkout instead of a card form              | payment | stripe/stripe.test payment-t245, every driver's suite.test                                                                 | none    | todo   |
| Hold, capture in part, refund in parts                | payment | base/memory.test payment-t96–t97; stripe/stripe.test payment-t247                                                          | none    | todo   |
| Safe to repeat: idempotency keys                      | payment | base/memory.test payment-t98; base/base.test payment-t89                                                                   | none    | todo   |
| Verified webhooks                                     | payment | stripe/stripe.test payment-t250–t251; base/tools.test payment-t109–t110                                                    | none    | todo   |
| Providers that sign every request                     | payment | iyzico/iyzico.test payment-t156–t158; amazonpay/amazonpay.test payment-t68–t70; wechatpay/wechatpay.test payment-t269–t271 | none    | todo   |
| Testing code that takes payments                      | payment | base/memory.test payment-t72–t78                                                                                           | none    | todo   |
| Providers not yet tried on sandbox accounts (planned) | payment | every driver's live.test                                                                                                   | account | todo   |

## 60-security

### 60.1 authentication

**Scenario.** Customers sign in with tokens of the identity provider, the branches' point-of-sale terminals use API keys, the accountant's tool uses Basic, and the services call each other with client-credential tokens. The newsletter's unsubscribe link and the e-mail verification link need no sign-in: they are signed, and the verification link expires after a day.

| Feature                                                               | Repo     | Tests                                                                              | Needs    | Status |
| --------------------------------------------------------------------- | -------- | ---------------------------------------------------------------------------------- | -------- | ------ |
| Several schemes, exactly one credential                               | security | base/schemes.test security-t100–t103                                               | none     | todo   |
| JWT verification that survives an identity provider outage            | security | jwt/auth.test security-t158–t162                                                   | none     | todo   |
| JWT defaults that cannot be weakened                                  | security | jwt/auth.test security-t155–t157, security-t163–t165                               | none     | todo   |
| Token checks of modern OAuth                                          | security | base/token.test security-t118–t132                                                 | none     | todo   |
| Basic and API keys for tools and partners                             | security | basic/auth.test security-t133–t135; api-key/auth.test security-t29–t32             | none     | todo   |
| Service-to-service tokens: `oidcClientCredentials`                    | http     | base/hooks.test http-t146–t158                                                     | keycloak | todo   |
| Calls on behalf of the user: `oidcTokenExchange`                      | http     | base/hooks.test http-t161–t165                                                     | keycloak | todo   |
| No redirects, no credentials in the address, no token to another host | http     | base/client.test http-t75, http-t88–t92                                            | none     | todo   |
| Signed requests and raw answers (planned)                             | http     | –                                                                                  | none     | todo   |
| A `security` provider area (planned)                                  | security | –                                                                                  | none     | todo   |
| Passport strategies and claims mappers (planned)                      | security | –                                                                                  | none     | todo   |
| `@ApiKey` per route (planned)                                         | security | –                                                                                  | none     | todo   |
| Basic only over TLS (planned)                                         | security | –                                                                                  | none     | todo   |
| Signed URLs                                                           | server   | base/signed-url.test server-t263–t270; protect: base/protect.test server-t169–t171 | none     | todo   |

### 60.2 authorization

**Scenario.** A branch manager sees only the orders of their branch (record rules as query filters). A mechanic may change a repair ticket but never a price (field rules). A discount above 20% needs a manager (a policy).

| Feature                                                    | Repo     | Tests                                                                   | Needs    | Status |
| ---------------------------------------------------------- | -------- | ----------------------------------------------------------------------- | -------- | ------ |
| Rules on any claim                                         | security | base/claims.test security-t33–t37                                       | none     | todo   |
| Permissions that read the same in every service of a group | security | base/permission.test security-t64–t71; base/facet.test security-t38–t40 | none     | todo   |
| Named gates                                                | security | base/gates.test security-t53–t57                                        | none     | todo   |
| Policies on the records a handler returns                  | security | base/policy.test security-t72–t83                                       | none     | todo   |
| Record rules as query filters                              | security | base/record-access.test security-t89–t96                                | postgres | todo   |
| Field access in both directions                            | security | base/field-access.test security-t41–t52                                 | none     | todo   |
| Field rules inside nested DTOs, lists and records          | security | base/field-access.test security-t50–t52                                 | none     | todo   |
| Conflicting decorators fail at start                       | security | base/stereotypes.test security-t114–t115                                | none     | todo   |
| HTML cleaning and operator injection                       | rule     | sanitize/sanitize.test rule-t120–t123                                   | none     | todo   |
| Templates that cannot run code (security view)             | template | mustache/mustache.test template-t60–t62                                 | none     | todo   |

### 60.3 caller

**Scenario.** Mobile apps older than version 3.2 are refused, and the checkout is rate-limited per customer. The web shop uses signed cookies, sessions and CSRF tokens. The payment provider's webhook fails closed, and the country of the address picks the shipping options.

| Feature                                                      | Repo   | Tests                                                         | Needs | Status |
| ------------------------------------------------------------ | ------ | ------------------------------------------------------------- | ----- | ------ |
| A gateway that sends the caller under another header         | common | caller gateway/gateway.test caller-t99–t104, caller-t112–t115 | none  | todo   |
| Who is calling, read once, available everywhere              | caller | base/caller.test caller-t57–t64                               | none  | todo   |
| The real client address behind proxies                       | caller | ip/ip.test caller-t129–t132, caller-t140–t147                 | none  | todo   |
| Country, time zone and VPN flag of the address               | caller | ip/ip.test caller-t133–t134; geo/geo.test caller-t116–t117    | none  | todo   |
| Refusing outdated mobile apps                                | caller | app/app.test caller-t43–t46                                   | none  | todo   |
| Where a call comes from, and refusing forbidden hosts        | caller | origin/origin.test caller-t173–t183                           | none  | todo   |
| Headers in the query, but never the dangerous ones           | caller | language/language.test caller-t153; ip/ip.test caller-t136    | none  | todo   |
| The caller fields from the gateway in one header             | caller | gateway/gateway.test caller-t93–t115                          | none  | todo   |
| Signed cookies with secure defaults                          | caller | cookie/cookie.test caller-t69–t76                             | none  | todo   |
| Sessions kept in the database, safely                        | caller | session/session.test caller-t185–t199                         | mongo | todo   |
| CSRF tokens bound to the session                             | caller | csrf/csrf.test caller-t82–t89                                 | none  | todo   |
| Rate limits on every transport                               | caller | limit/limit.test caller-t159–t170                             | redis | todo   |
| Baggage only from trusted callers                            | server | base/http.test server-t182–t184                               | none  | todo   |
| A webhook that fails closed                                  | i18n   | webhook/webhook.test i18n-t125–t129                           | none  | todo   |
| Renewing the CSRF token after a sign-in on its own (planned) | caller | csrf/csrf.test caller-t86 (explicit call)                     | none  | todo   |
| Time limits on session and limit stores (planned)            | caller | –                                                             | redis | todo   |

### 60.4 data-protection

**Scenario.** The IBANs kept for refunds and the customers' phone numbers are encrypted at rest; the session cookie is protected too. The keys rotate every month, and old values stay readable.

| Feature                                                                          | Repo    | Tests                                                                           | Needs | Status |
| -------------------------------------------------------------------------------- | ------- | ------------------------------------------------------------------------------- | ----- | ------ |
| Keeping a session cookie and a customer's IBAN unreadable, with keys that rotate | protect | base/protect.test protect-t12–t35; entity/entity-key-store.test protect-t41–t44 | none  | todo   |
| Cookies and CSRF tokens on a key ring that rotates                               | caller  | cookie/cookie.test caller-t77–t80; csrf/csrf.test caller-t90–t91                | none  | todo   |
| Encrypted fields with keys that rotate                                           | entity  | base/encrypted.test entity-t134–t139                                            | none  | todo   |

## 70-ops

### 70.1 kubernetes-ready

**Scenario.** The shop's services run on Kubernetes. A deploy during a sale fails readiness first and drains the running checkouts. Readiness reports the payment connection, and one order is traced across catalog, orders and payment.

| Feature                                                                     | Repo      | Tests                                                                 | Needs         | Status |
| --------------------------------------------------------------------------- | --------- | --------------------------------------------------------------------- | ------------- | ------ |
| A drain that fails readiness first                                          | app       | infra/shutdown.test app-t128–t130                                     | none          | todo   |
| Packages tell how long their drain takes: `shutdown.need`                   | app       | infra/shutdown.test app-t131                                          | none          | todo   |
| A readiness report per connection: `required`, `usedBy`, `DEGRADED`         | app       | infra/health.test app-t104–t114                                       | none          | todo   |
| Optional connections and health without a hard dependency                   | common    | core/connections.test common-t365–t375                                | redis         | todo   |
| Metrics behind a token, and who the pod is: `/infra/metrics`, `/infra/info` | app       | infra/metrics.test app-t121–t126                                      | none          | todo   |
| One span per call, with the same names in logs and traces                   | app       | otel/otel.test app-t136–t144                                          | jaeger        | todo   |
| Context across services: correlation, baggage and traces                    | common    | core/propagation.test common-t919–t925                                | none          | todo   |
| Every route measured and reported, without code                             | server    | base/observability.test server-t250–t251                              | none          | todo   |
| Slow calls marked and measured                                              | http      | base/metrics.test http-t168                                           | none          | todo   |
| Elastic Common Schema with its index template                               | log       | ecs/ecs.test log-t7–t15                                               | elasticsearch | todo   |
| Endpoints and metrics without extra code (WebSocket)                        | websocket | base/metrics.test websocket-t51                                       | none          | todo   |
| Draining calls and measuring them (gRPC)                                    | grpc      | connect/infra.test grpc-t105–t109; connect/duration.test grpc-t95–t96 | none          | todo   |
| Kubernetes times the jobs: the one job mode                                 | scheduler | k8s/k8s-cron-job.test scheduler-t193–t200                             | none          | todo   |
| The CronJob yaml from the code (planned)                                    | scheduler | k8s/k8s-cron-job.test scheduler-t191–t192 (part)                      | none          | todo   |
| Serving `/infra` on a port of its own (planned)                             | app       | –                                                                     | none          | todo   |
| The gRPC port in Kubernetes and the gateway (planned)                       | grpc      | –                                                                     | none          | todo   |
| Cost, metrics and health per connection (LLM)                               | llm       | base/metrics.test llm-t98–t99                                         | none          | todo   |

### 70.2 hub-and-hooks

**Scenario.** The operations team sees every service, pod and connection in one place. During the mail provider's outage they pause the email workers, they close the checkout routes for maintenance, and they raise the payment service's log level, all signed and audited.

| Feature                                                           | Repo      | Tests                                                                                  | Needs    | Status |
| ----------------------------------------------------------------- | --------- | -------------------------------------------------------------------------------------- | -------- | ------ |
| Hooks to a central application, never in the way                  | common    | core/hook.test common-t675–t688; core/hub.test common-t710                             | none     | todo   |
| A central server that sees every service, pod and connection      | playbook  | hook/sources.test playbook-t106–t108; hook/app.test playbook-t23–t24                   | none     | todo   |
| Only the server may write commands; services may only report      | playbook  | hook/http-transport.test playbook-t71–t72, playbook-t75–t76                            | none     | todo   |
| Signed commands and signed reports                                | playbook  | hook/hook-signing.test playbook-t58–t60                                                | none     | todo   |
| One contract over HTTP polls or a broker                          | playbook  | hook/http-transport.test playbook-t61–t70; hook/broker-transport.test playbook-t25–t29 | none     | todo   |
| Areas plug in as modules on a plumbing that knows none            | playbook  | hook/broker-transport.test playbook-t25                                                | none     | todo   |
| Bounded memory, with every drop counted                           | playbook  | hook/registry-bounds.test playbook-t86–t94                                             | none     | todo   |
| Hooks over HTTP: `httpHookTransport`                              | http      | base/hooks.test http-t127–t145                                                         | none     | todo   |
| The hook transport over a broker                                  | broker    | base/hooks.test broker-t145–t160                                                       | kafka    | todo   |
| Client call endpoints reported to the hub                         | http      | base/endpoints.test http-t123–t126                                                     | none     | todo   |
| Endpoint reports and topic policies (broker)                      | broker    | base/hooks.test broker-t163–t164                                                       | none     | todo   |
| Queue policies and endpoint reports                               | queue     | base/hooks.test queue-t89–t90                                                          | none     | todo   |
| Channel policies and endpoint reports                             | pubsub    | base/hooks.test pubsub-t75–t76                                                         | none     | todo   |
| Topic policies and endpoint reports (MQTT)                        | mqtt      | base/hook.test mqtt-t102–t103                                                          | none     | todo   |
| Connection hooks (pub/sub)                                        | pubsub    | base/hooks.test pubsub-t73–t74                                                         | none     | todo   |
| Pausing readers on every pod from the hub                         | app       | hub/messaging-area.test app-t99                                                        | none     | todo   |
| Pausing readers from the hub on every pod (broker)                | broker    | base/hooks.test broker-t165                                                            | none     | todo   |
| Pausing workers from the hub on every pod                         | queue     | base/hooks.test queue-t91–t94                                                          | none     | todo   |
| Pausing subscribers from the hub, on every pod (pub/sub)          | pubsub    | base/hooks.test pubsub-t77–t80                                                         | none     | todo   |
| Pausing subscribers from the hub, on every pod (MQTT)             | mqtt      | base/hook.test mqtt-t104                                                               | none     | todo   |
| Log levels from the center, audited before applied                | app       | hub/logger-area.test app-t94–t98                                                       | none     | todo   |
| Watched errors, folded                                            | app       | hub/error-hub.test app-t83–t93                                                         | none     | todo   |
| Hub areas: opt-in, signed, audited                                | app       | hub/config-area.test app-t81–t82                                                       | none     | todo   |
| A config server client that starts without its server             | app       | config-client/config-server.test app-t47–t49                                           | none     | todo   |
| Routes turned off for maintenance from the hub                    | server    | base/maintenance.test server-t241–t246                                                 | none     | todo   |
| Every service's documents in one place                            | doc       | base/doc.test doc-t61–t62                                                              | none     | todo   |
| Commands over a broker or a hook, aimed at one service and signed | scheduler | broker/broker-plug.test scheduler-t155–t162                                            | none     | todo   |
| Hooks and metrics for every run                                   | scheduler | base/hook.test scheduler-t72–t78; base/metrics.test scheduler-t94                      | none     | todo   |
| The config server itself (planned)                                | app       | –                                                                                      | none     | todo   |
| Modules for entity search documents and i18n texts (planned)      | playbook  | –                                                                                      | none     | todo   |
| Persistence and replicas (planned)                                | playbook  | –                                                                                      | postgres | todo   |
| Kafka as the hook broker (planned)                                | playbook  | –                                                                                      | kafka    | todo   |
| Tracing the playbook services (planned)                           | playbook  | –                                                                                      | jaeger   | todo   |

## 80-tooling

### 80.1 cli-tour

**Scenario.** A new developer joins the bike shop's team. `leyyo dev` starts PostgreSQL, Redis and the trace dashboard, `leyyo doctor` points out what is wrong, and `leyyo migrate` and `leyyo seed` load the demo catalog. `leyyo editor` gives the editor the tasks of the release commands and the schemas of the texts and `velo.orders.StockSettings`, and ESLint marks a topic `Orders.OrderPlaced` while it is typed, offering `orders.order-placed`. In the editor, `@leyyo/cli-ts` completes `FQN.of('OutOfStockError')` in the new error class of the orders service and warns that `velo.orders.OrderDto` is defined twice; `@leyyo/server` warns that `OrdersController` does not serve `OrdersApi.cancel` yet, and its quick fix adds the method. `@leyyo/core` completes `velo.orders.OrderChannel` in the shop's context fields and warns that `ORDERS_DB_PASSWORD` is in no env file, offering to add it to `.env.example`; `@leyyo/common-i18n` warns that `OutOfStockError` has no English text yet, and its quick fix writes "Bike {{bikeId}} is out of stock" into `en.json`. `@leyyo/entity` completes `model` in a filter of the bikes' repository and offers `model` for a typed `modle`; `@leyyo/grpc` warns that the rental fleet's `RentalDto` lacks `bikeId` of its `.proto`, and its quick fix adds the field.

| Feature                                                                                                                                                                                                                                                                                                                                                                                                         | Repo     | Tests                                                                                                                                                                    | Needs                             | Status |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------- | ------ |
| `leyyo doctor`                                                                                                                                                                                                                                                                                                                                                                                                  | cli      | base/doctor.test cli-t140–t150                                                                                                                                           | none                              | todo   |
| The static manifest and `leyyo list`                                                                                                                                                                                                                                                                                                                                                                            | cli      | manifest/manifest.test cli-t338–t343; base/list.test cli-t196–t202                                                                                                       | none                              | todo   |
| `leyyo info` and `leyyo update`                                                                                                                                                                                                                                                                                                                                                                                 | cli      | base/deps.test cli-t122–t126                                                                                                                                             | none                              | todo   |
| Starting a service with its database, cache and a trace dashboard in one command (`leyyo dev`)                                                                                                                                                                                                                                                                                                                  | cli      | base/dev.test cli-t127–t139                                                                                                                                              | postgres, redis, aspire-dashboard | todo   |
| `leyyo run`: tasks of an application                                                                                                                                                                                                                                                                                                                                                                            | cli      | base/start-add.test cli-t244–t249, cli-t240 (`migrate`, `seed`, `start --migrate`); runner/runner.test cli-t357–t358                                                     | none                              | todo   |
| Commands the packages bring: `openapi`, `asyncapi`, `template`                                                                                                                                                                                                                                                                                                                                                  | cli      | base/list.test cli-t197; doc base/doc.test doc-t64–t67                                                                                                                   | none                              | todo   |
| Documents without starting the application                                                                                                                                                                                                                                                                                                                                                                      | doc      | base/doc.test doc-t64–t67                                                                                                                                                | none                              | todo   |
| Previewing a template from the command line                                                                                                                                                                                                                                                                                                                                                                     | template | base/template-cli.test template-t16–t17                                                                                                                                  | none                              | todo   |
| `leyyo sync i18n`                                                                                                                                                                                                                                                                                                                                                                                               | cli      | base/text-catalogs.test cli-t250–t257                                                                                                                                    | none                              | todo   |
| Catalog files and `leyyo sync i18n`                                                                                                                                                                                                                                                                                                                                                                             | i18n     | base/catalog-files.test i18n-t33–t37                                                                                                                                     | none                              | todo   |
| `leyyo caches`                                                                                                                                                                                                                                                                                                                                                                                                  | cli      | base/caches.test cli-t67–t70                                                                                                                                             | none                              | todo   |
| Editor support: the naming rules of `@leyyo/cli-eslint`, `@leyyo/cli-schemas` and `leyyo editor`                                                                                                                                                                                                                                                                                                                | cli      | eslint/source-rules.test cli-t276–t277; base/doctor.test cli-t148; schemas/schemas.test cli-t360–t363; base/editor.test cli-t151–t155; manifest/names.test cli-t345–t349 | none                              | todo   |
| Editor support: the TypeScript plugin `@leyyo/cli-ts` (FQN completions, the `leyyo.fqn.name`, `twice` and `scope` warnings, the quick fix "add FQN" running `leyyo generate fqn`) and `leyyo editor` adding it to the tsconfig                                                                                                                                                                                  | cli      | ts/plugin.test cli-t364–t368, cli-t371; base/editor.test cli-t155; base/new.test cli-t236; manifest/names.test cli-t349                                                  | none                              | todo   |
| Editor support of an area through `"leyyo": { "editor" }` (the contract and its loading)                                                                                                                                                                                                                                                                                                                        | cli      | ts/plugin.test cli-t369–t370                                                                                                                                             | none                              | todo   |
| Editor support of the HTTP server: a method of an `*Api` contract its `@Controller` does not serve (`leyyo.http.contract-method`, the quick fix adding the stub) and an override with another route (`leyyo.http.contract-route`)                                                                                                                                                                               | server   | base/editor.test server-t127–t134                                                                                                                                        | none                              | todo   |
| Editor support of the context fields: the types of a `defineAslRules` schema completed, `leyyo.ctx.type` on a type nobody defines                                                                                                                                                                                                                                                                               | common   | core/editor.test common-t479–t481                                                                                                                                        | none                              | todo   |
| Editor support of the config: `@Config` prefixes completed from the env files, `leyyo.env.missing` on a required key in neither `.env` nor `.env.example`, the fix adding it                                                                                                                                                                                                                                    | common   | core/editor.test common-t482–t486                                                                                                                                        | none                              | todo   |
| Editor support of the texts: roots and keys of `i18n.find` completed, `leyyo.i18n.error-text` on an error class without its text in `en.json`, the fix inserting it                                                                                                                                                                                                                                             | common   | i18n/editor.test common-t1175–t1178                                                                                                                                      | none                              | todo   |
| Editor support of the entities: field names completed in `@Unique({ with })`, `@Derived`, `@Exchange`, list filters, sorts, `select`, reports, `unset` and `findBy` (through relations after a dot), `leyyo.entity.field` with the fix "did you mean", `.filterable`, `.sortable`, `.unique`, `<entity FQN>:<action>` completed and checked (`.action`), `.field-rule` on a validator against its `@Field` type | entity   | base/editor.test entity-t191–t194                                                                                                                                        | none                              | todo   |
| Editor support of gRPC: a contract and its DTOs compared with the `.proto` (code first: where its test writes it; bound: the file of the generated service), `leyyo.grpc.method`, `.stream`, `.message`, `.field`, `.field-type`, `.proto`, the fixes adding or removing a field of a bound contract                                                                                                            | grpc     | base/editor.test grpc-t71–t76                                                                                                                                            | none                              | todo   |
| Editor support for templates (planned)                                                                                                                                                                                                                                                                                                                                                                          | template | –                                                                                                                                                                        | none                              | todo   |
| Size limits in ESLint                                                                                                                                                                                                                                                                                                                                                                                           | cli      | eslint/rules.test cli-t271–t275; base/doctor.test cli-t147                                                                                                               | none                              | todo   |
| `leyyo migrate nest` (planned)                                                                                                                                                                                                                                                                                                                                                                                  | cli      | –                                                                                                                                                                        | none                              | todo   |

### 80.2 codegen

**Scenario.** `leyyo generate` makes the `Accessory` entity with its routes, texts and tests. Factories build 100 demo bikes for the tests, `leyyo fill` writes the types of the fields, and `leyyo extract` writes the type records.

| Feature                                                        | Repo | Tests                                                                   | Needs | Status |
| -------------------------------------------------------------- | ---- | ----------------------------------------------------------------------- | ----- | ------ |
| `leyyo generate`: working definitions, texts and tests         | cli  | base/generate.test cli-t160–t194                                        | none  | todo   |
| Handlers of every transport generated                          | cli  | base/generate.test cli-t160–t194; manifest/transport.test cli-t350–t356 | none  | todo   |
| `leyyo fill`                                                   | cli  | manifest/fill.test cli-t289–t308                                        | none  | todo   |
| Rules said twice: warnings of `leyyo extract` and `leyyo fill` | cli  | manifest/gen.test cli-t328                                              | none  | todo   |
| `leyyo extract`: type records in `types.json`                  | cli  | manifest/gen.test cli-t309–t333                                         | none  | todo   |
| `leyyo codemod formats`                                        | cli  | manifest/codemod.test cli-t278                                          | none  | todo   |
| Suites every package and every driver passes                   | test | base/data-source-core.test; guard-chain.test                            | none  | todo   |
| Fake servers and temp folders that clean up after themselves   | test | base/helpers.test test-t65–t78                                          | none  | todo   |
| One reset for every package                                    | test | common core/test-resets.test common-t1050–t1053                         | none  | todo   |
| Test records from factories                                    | test | base/factory.test test-t47–t64                                          | none  | todo   |
| One made-up world for every test and sample: Velo              | test | velo/velo.test test-t111–t127                                           | none  | todo   |
| Assets next to a bundle                                        | cli  | build/deps.test cli-t261                                                | none  | todo   |

### 80.3 cluster-release

**Scenario.** The shop's repositories (catalog, orders, workshop, rental) are one cluster: a change in the shared types is published, and every repository that uses it follows in order.

| Feature                                                       | Repo | Tests                                      | Needs     | Status |
| ------------------------------------------------------------- | ---- | ------------------------------------------ | --------- | ------ |
| Many monorepos as one cluster: `cluster.yaml` and `leyyo-all` | cli  | base/cluster.test cli-t71–t75, cli-t85–t87 | none      | todo   |
| The cascade publish                                           | cli  | base/cluster.test cli-t76–t84              | verdaccio | todo   |
| Versions per package, with a guard in the hook                | cli  | base/local.test cli-t203–t222              | none      | todo   |
| A publish that proves the package loads                       | cli  | base/local.test cli-t229                   | verdaccio | todo   |

## 90-showcase

### 90.1 commerce-platform

**Scenario.** The whole chain together: catalog, orders, workshop, rental, search, reports, events and the hub. A customer buys a bike online, picks it up at a branch, and books its first free service in the workshop.

Several services built on every tier: a catalog, orders, search, reports, events and a hub. It
replaces the `orders` example of leyyo/playbook-mono as the place where the areas meet.

| Feature                                                 | Repo     | Tests                                                                                                        | Needs           | Status |
| ------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------ | --------------- | ------ |
| Entities of another service as relation targets         | entity   | base/relations.test entity-t287–t289; http/api.test entity-t469–t474                                         | none            | todo   |
| Search fed from the outbox                              | entity   | base/search.test entity-t371–t379                                                                            | none (meili)    | todo   |
| A ClickHouse replica for reports and BI                 | entity   | clickhouse/clickhouse.test entity-t422–t427                                                                  | clickhouse      | todo   |
| Record rules as query conditions (entity)               | entity   | security/entity.test entity-t497–t499; base/query-filter.test entity-t247–t251                               | none            | todo   |
| Ten stores behind one entity layer, with a shared suite | entity   | base/memory-store.test entity-t367–t369, entity-t371–t384; postgres entity-t83–t121; mongodb entity-t83–t121 | postgres, mongo | todo   |
| Lookups and search on any ORM                           | orm      | base/listing.test orm-t20–t33                                                                                | none            | todo   |
| The same authentication on every transport              | security | jwt/auth.test security-t152–t154                                                                             | none            | todo   |
| One schema per service, no federation                   | graphql  | http/graphql-http.test graphql-t156, graphql-t162                                                            | none            | todo   |
| Operating schedulers of every service from one panel    | playbook | hook/scheduler.test playbook-t96–t105                                                                        | none            | todo   |
| The orders example shows DI and the test kit            | playbook | orders/app.test playbook-t113–t120; orders/fake-store.test playbook-t121–t123                                | none            | todo   |

## Not shown by a sample

Decided as not supported, so there is nothing to show; the platform catalog names them:

- Runtimes other than Node.js (server-mono).

## Coverage notes from the mapping (2026-11-17)

Every built feature has at least one test, but some only thinly or in another repository; a sample
for them is also a good moment to add a test.

- Tested only in another repository: the gateway header of common-mono (tested in caller-mono),
  "One reset for every package" of test-mono (in common-mono), "Entity resolvers in one line" of
  graphql-mono (in entity-mono).
- Thin: "Template data checked when the code compiles" (one test), "Writes that searches see" (the
  shared suite only), "Loops in the application lifecycle" (two tests).
- Run only offline or on an emulator: the Cosmos DB partitions of entity-mono and the Cosmos DB
  container of document-mono.
