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
  a real server, on the containers of the docker catalog (`my-<name>`).
- **An entry** is one feature the sample must show:
  - **Feature:** the heading of its use case;
  - **Repo:** the repository whose `docs/use-cases.md` holds it;
  - **Tests:** where the code to borrow from is, under `<repo>/workspaces/`;
  - **Needs:** `none` (memory drivers or in process), a container, or `account` (a cloud account);
  - **Status:** `todo` until the sample shows it.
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
[Velo is made up](https://github.com/leyyonet/test-mono/blob/main/docs/velo.md).

## Tiers and samples

| Tier         | Sample                    | Shows                                                                        |
| ------------ | ------------------------- | ---------------------------------------------------------------------------- |
| 00-start     | 00.1 first-service        | `npm create leyyo`, one route, a DTO, an error, a test                       |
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

| Feature                                                       | Repo   | Tests                                          | Needs | Status |
| ------------------------------------------------------------- | ------ | ---------------------------------------------- | ----- | ------ |
| `leyyo new` and `npm create leyyo`                            | cli    | base/new.test [5.1]; create-leyyo [1.1]        | none  | todo   |
| `leyyo add` and `leyyo start`                                 | cli    | base/start-add.test [8.1], [8.2]               | none  | todo   |
| An application template for `leyyo new` (planned)             | cli    | –                                              | none  | todo   |
| Output is a whitelist                                         | common | core/handler.test [10.2]; core/dto.test [12.2] | none  | todo   |
| Errors as classes with params, causes and a public face       | common | core/errors.test [2.1]-[2.4]                   | none  | todo   |
| A test application from the test's own values                 | test   | base/test-kit.test [1.1], [1.3]                | none  | todo   |
| A handler called through the whole pipeline, without a server | test   | base/test-kit.test [1.1]                       | none  | todo   |
| Errors asserted by their class                                | test   | base/test-kit.test [1.2]                       | none  | todo   |
| Tests that answer requests without a network                  | server | base/http.test [1.4]                           | none  | todo   |
| Tests without the network (HTTP client)                       | http   | base/memory.test [5.1]                         | none  | todo   |
| A memory model and a shared suite (LLM)                       | llm    | base/memory.test [6]                           | none  | todo   |

## 10-core

### 10.1 decorators

**Scenario.** The catalog names its classes by FQN (`velo.catalog.Bike`, `velo.catalog.Wheelset`). One parametric base, `CatalogController(Bike)`, gives bikes, helmets and accessories the same routes. A route decorator put on a field by mistake stops the start with a guiding error.

| Feature                                                   | Repo   | Tests                                            | Needs | Status |
| --------------------------------------------------------- | ------ | ------------------------------------------------ | ----- | ------ |
| Standard decorators, no `reflect-metadata`                | common | core/registry.test [1.4], [1.5]                  | none  | todo   |
| Decorators that check where they are put                  | common | core/registry.test [1.7]; core/setup.test [17.1] | none  | todo   |
| Parametric base classes and decorator presets             | common | core/rule.test [25.1], [25.2]                    | none  | todo   |
| Names and roles every tool can read: FQNs and stereotypes | common | core/stereotype.test [32.1]-[32.3]               | none  | todo   |
| One copy of each package per process                      | common | core/package-guard.test [24.1]                   | none  | todo   |

### 10.2 types-and-dtos

**Scenario.** A bike is one of three: a road bike (gears), a mountain bike (suspension travel) or an e-bike (battery in Wh), picked by its `kind`. The frame size is a literal (`xs` to `xl`), the wheel size a format with limits, a rental's return time a format of primitive `date` and a branch's ledger number a `bigint` sent as text, and an order answers `Page<OrderLineDto>`. The order request is a plain TypeScript interface. A stock update with unknown fields or 10,000 lines is refused before the handler runs.

| Feature                                                            | Repo   | Tests                                             | Needs | Status |
| ------------------------------------------------------------------ | ------ | ------------------------------------------------- | ----- | ------ |
| Formats instead of the built-ins `text` and `integer`              | common | core/format.test [52.1]-[52.3]                    | none  | todo   |
| A format says what its values are: the primitive and the wire form | common | core/format.test [52.4]; http client.test [1.2.7] | none  | todo   |
| Type expressions checked at every level                            | common | core/types.test [5.1]-[5.4]                       | none  | todo   |
| Enums and literals known by name                                   | common | core/types.test [5.5]                             | none  | todo   |
| Interfaces and type aliases as DTOs                                | common | core/infer.test [53.5], [53.8], [53.11], [53.12]  | none  | todo   |
| Unions picked by a field or a key                                  | common | core/variants.test [54.1]-[54.8]                  | none  | todo   |
| Rules written on the type: format types and tags                   | common | core/infer.test [53.1], [53.2]                    | none  | todo   |
| Rules written as TypeScript types                                  | rule   | types/types.test [3.1]-[3.4]                      | none  | todo   |
| Input that cannot hurt the service: unknown fields and size limits | common | core/infer.test [53.7]; core/types.test [5.8]     | none  | todo   |
| One rule pipeline for input, output and logs                       | common | core/pipeline.test [9.2]-[9.4]                    | none  | todo   |
| Checks compiled into one function (planned)                        | common | –                                                 | none  | todo   |

### 10.3 rules-and-pipes

**Scenario.** The checkout's rules: the frame number is trimmed and upper-cased by a pipe, then checked by its pattern. The delivery date is at least tomorrow, and a basket holds at most 20 lines with no SKU twice. Either a pickup branch or a delivery address is given (a rule on the whole object). The largest discount is read from config, and the supplier's zod schema is reused as it is.

| Feature                                                      | Repo   | Tests                                                      | Needs | Status |
| ------------------------------------------------------------ | ------ | ---------------------------------------------------------- | ----- | ------ |
| One rule that checks, documents and gives samples            | rule   | validator/validator.test [1.10], [1.12]                    | none  | todo   |
| Pipes that run at a fixed stage and never change their input | rule   | pipe/pipe.test [2.1], [2.8]                                | none  | todo   |
| Rules on the items, keys and values of a collection          | rule   | validator/validator.test [1.5]; pipe/pipe.test [2.4]       | none  | todo   |
| Rules on the whole object                                    | rule   | validator/validator.test [1.15]                            | none  | todo   |
| Dates relative to now and by their parts                     | rule   | validator/validator.test [1.6]                             | none  | todo   |
| Wrong options fail where the rule is used                    | rule   | validator/validator.test [1.8]; base/rule.test [6.2]       | none  | todo   |
| Violations that are errors with a name, never with the value | rule   | zod/zod.test [3.2.2]; validator/validator.test [1.11]      | none  | todo   |
| zod as one copy, with Leyyo's errors                         | rule   | zod/zod.test [3.2]-[3.4]                                   | none  | todo   |
| Chained asserts in code, with the DTO pipeline               | rule   | assert/assert.test [5.1]-[5.6]                             | none  | todo   |
| Format values made in code                                   | rule   | validator/validator.test [1.14]; format/format.test [4.12] | none  | todo   |
| Rule options read from config                                | common | core/pipeline.test [9.8]                                   | none  | todo   |
| New format types and country packages (planned)              | rule   | –                                                          | none  | todo   |
| Any Standard Schema library as a rule (planned)              | rule   | –                                                          | none  | todo   |

### 10.4 errors

**Scenario.** Selling the last bike twice is an `OutOfStockError({ sku, branch })` (409), and an expired reservation a `ReservationExpiredError`. The reseller marketplace asks for RFC 9457 bodies. A developer who forgot `leyyo gen` for the `Bike` record finds the problem in `.TODO.md`, and a deliberate exception is silenced with `@Suppress` and its reason.

| Feature                                            | Repo   | Tests                                                                                                              | Needs | Status |
| -------------------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------ | ----- | ------ |
| Developer errors that guide                        | common | core/developer-guide.test [40.1]                                                                                   | none  | todo   |
| Problems only a developer can fix, in `.TODO.md`   | common | core/developer-todos.test [58.1]                                                                                   | none  | todo   |
| Developer warnings that can be silenced on purpose | common | core/developer-warning.test [45.1], [45.3], [45.4], [45.5]; core/infer.test [53.12.2]; core/override.test [26.1.5] | none  | todo   |
| One error body, filters, and RFC 9457 when asked   | server | base/error-filters.test [3.1]-[3.3]                                                                                | none  | todo   |
| Deciding what an error becomes                     | util   | enveloper/enveloper.test [1.1]-[1.5]                                                                               | none  | todo   |

### 10.5 di-and-lifecycle

**Scenario.** `OrderService` gets `StockService` and `PriceService` without tokens, and the call scope holds one customer's basket. The shop replaces the library's `PriceService` with its own Turkish VAT rules. `@Retryable` and `@Transactional` wrap the checkout. A deploy waits for running checkouts (draining), and a nightly stock recount runs as a task with the application's config.

| Feature                                                    | Repo   | Tests                                           | Needs | Status |
| ---------------------------------------------------------- | ------ | ----------------------------------------------- | ----- | ------ |
| Dependency injection without string tokens or `forwardRef` | common | core/di.test [6.1]-[6.3]                        | none  | todo   |
| A call scope that does not spread                          | common | core/call-scope.test [38.1]-[38.3]              | none  | todo   |
| Replacing or copying a library class                       | common | core/override.test [26.1]; core/di.test [6.5.1] | none  | todo   |
| A lifecycle with draining, ordered hooks and time limits   | common | core/lifecycle.test [7.1]-[7.3]                 | none  | todo   |
| Lazy units found by name                                   | common | core/catalog.test [8.1], [8.2]                  | none  | todo   |
| One middleware model on every transport                    | common | core/handler.test [10.3.1], [10.3.6]            | none  | todo   |
| Time limits on every call                                  | common | core/handler.test [10.3.4], [10.3.5]            | none  | todo   |
| Tasks that run with the application's config               | common | core/tasks.test [47.1]                          | none  | todo   |
| Wrapping any method of a service in order                  | common | core/method-interceptor.test [57.1]             | none  | todo   |
| Connections by DI token (planned)                          | mqtt   | –                                               | none  | todo   |

### 10.6 config

**Scenario.** Branch opening hours and the VAT rate are typed config sections, and the payment provider's key is a secret. A company preset fixes the currency (`TRY`) for every service. The summer sale percentage is a setting changed while the service runs, and rolled back when the new value is wrong.

| Feature                                                       | Repo   | Tests                                                  | Needs | Status |
| ------------------------------------------------------------- | ------ | ------------------------------------------------------ | ----- | ------ |
| Company-wide config values in code: `config.preset`           | common | core/config.test [13.5.1]                              | none  | todo   |
| Config sections as typed classes                              | common | core/config.test [13.1]; core/config-paths.test [19.1] | none  | todo   |
| Secrets in config                                             | common | core/settings-secret.test [31.1]                       | none  | todo   |
| Driver config: aliases, fallbacks and sections read on demand | common | core/config-alias.test [34.1]-[34.4]                   | none  | todo   |
| Settings next to config, and listeners of changes             | common | core/settings.test [30.1]-[30.3]                       | none  | todo   |
| Config changes while running, with rollback                   | app    | config/config-changes.test [1.1], [1.2]                | none  | todo   |

### 10.7 context-and-language

**Scenario.** Customers write in Turkish, English and German; product names, errors and enum values answer in the caller's language on every transport. The texts start in the service's files, later come from the text server and change after a deploy. The rental site is a variation with its own wording, and its locale falls back to the shop's.

| Feature                                                       | Repo   | Tests                                                    | Needs | Status |
| ------------------------------------------------------------- | ------ | -------------------------------------------------------- | ----- | ------ |
| A context in every call, with typed fields                    | common | core/asl.test [20.1], [20.4]                             | none  | todo   |
| The call's language on every transport, for errors and values | common | core/language.test [28.1], [28.2]                        | none  | todo   |
| The caller's language for the whole call                      | caller | language/language.test [1.1]-[1.4]                       | none  | todo   |
| Texts in layers, from files to a text server                  | common | i18n/texts.test [1.1], [1.2], [1.5]                      | none  | todo   |
| Texts that change after a deploy: the text client             | i18n   | client/client.test [1.1], [1.2]                          | none  | todo   |
| Two source modes: `server` and `app`                          | i18n   | client/client.test [1.3]                                 | none  | todo   |
| Server texts in the error texts and `texts.find`              | i18n   | client/client.test [1.5]                                 | none  | todo   |
| Variations of the application                                 | i18n   | client/client.test [1.2.1]; webhook/webhook.test [1.1.1] | none  | todo   |
| Languages: editable, publishable, default, aliases            | i18n   | client/client.test [1.4]; base/model.test [2.1]          | none  | todo   |
| Locales: BCP 47, custom `-x-` locales and the fallback chain  | i18n   | locale/locales.test [1.1]-[1.5]                          | none  | todo   |
| Plural texts (planned)                                        | i18n   | –                                                        | none  | todo   |

### 10.8 logs

**Scenario.** Order logs keep the customer's name, phone and address masked, also in errors and nested objects. During a payment incident the checkout logger goes to `debug` on every pod without a restart, and stack traces stay short enough to read.

| Feature                                        | Repo   | Tests                            | Needs | Status |
| ---------------------------------------------- | ------ | -------------------------------- | ----- | ------ |
| Logs that mask personal data everywhere        | common | core/log.test [14.1.3], [14.1.6] | none  | todo   |
| Levels per logger name, changed while running  | log    | levels/levels.test [1.1]         | none  | todo   |
| Shorter stacks in log lines                    | log    | stack/stack.test [1.1]           | none  | todo   |
| Writers that neither crash nor fill the memory | log    | stdout/stdout.test [1.1]         | none  | todo   |
| pino's speed without pino's logger             | log    | pino/pino.test [1.1]             | none  | todo   |

### 10.9 utilities

**Scenario.** Order numbers are masked, so a competitor cannot count the shop's sales. Product slugs read right in Turkish (`karbon-yol-bisikleti`). Delivery dates stay in UTC whatever the pod's time zone, and calls to the supplier's stock API retry with jitter behind a circuit breaker.

| Feature                                                                          | Repo | Tests                                                     | Needs | Status |
| -------------------------------------------------------------------------------- | ---- | --------------------------------------------------------- | ----- | ------ |
| Masked ids: sequence numbers that cannot be counted                              | util | cloak/cloak.test [1.2], [1.4]                             | none  | todo   |
| One retry for the whole platform                                                 | util | retry/retry.test [1.1]-[1.5]                              | none  | todo   |
| Retries and circuit breakers on service methods: `@Retryable`, `@CircuitBreaker` | util | retry/retry.test [1.6]; circuit/circuit.test [1.1], [1.2] | none  | todo   |
| Dates in UTC, whatever the process's time zone                                   | util | date/date.test [1.2], [1.6]                               | none  | todo   |
| Utility types for the backend and the front end                                  | util | types/types.test [1.1]-[1.5]                              | none  | todo   |
| Items compared by their key                                                      | util | collection/collection.test [1.1], [1.5]                   | none  | todo   |
| Slugs that read right in Turkish and with currency signs                         | text | slug/slug.test [1.1], [1.3]                               | none  | todo   |
| Text cases as one type with names and aliases                                    | text | case/case.test [1.1], [1.6]                               | none  | todo   |
| Libraries wrapped once, never installed by the application                       | text | case/case.test [1.5]; slug/slug.test [1.4]                | none  | todo   |

### 10.10 templates

**Scenario.** The order confirmation and the workshop's repair receipt are templates in the customer's language. Their data is the order DTO, checked when the code compiles. A template cannot run code or loop without end, and the shop's name, address and logo reach every template.

| Feature                                            | Repo     | Tests                                                | Needs | Status |
| -------------------------------------------------- | -------- | ---------------------------------------------------- | ----- | ------ |
| Templates that speak the caller's language         | template | mustache/mustache.test [1.3], [1.4]                  | none  | todo   |
| Template data checked when the code compiles       | template | base/template.test [2.5.1]                           | none  | todo   |
| Templates that cannot run code or grow without end | template | mustache/mustache.test [1.9], [1.12]                 | none  | todo   |
| The application's own values in every template     | template | base/template.test [2.4]; sources/sources.test [1.1] | none  | todo   |
| More engines (planned)                             | template | –                                                    | none  | todo   |

## 20-http

### 20.1 server-providers

**Scenario.** The web shop's API runs on Fastify, and the same application runs as a Lambda function for a campaign page. The product photos are static files, also on the function. A missing bike shows the shop's own error page by its name. `GET /categories/all` lists every category while `GET /categories/:category` shows one, whichever file was loaded first, and a route someone forgot to secure is named at startup and stays closed in production.

| Feature                                                             | Repo   | Tests                                                                                       | Needs                  | Status |
| ------------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------------------- | ---------------------- | ------ |
| The same application on Express, Fastify, `node:http` and functions | server | express, fastify, aws suites [1.1]                                                          | none                   | todo   |
| A server without a framework: `@leyyo/server-node`                  | server | node/node.test [1.1]                                                                        | none                   | todo   |
| Lambda, Azure Functions and Cloud Run functions without an adapter  | server | aws, azure, gcp handler.test [2.1]; base/node-runtime.test [10.1]                           | none (deploy: account) | todo   |
| Paths that cannot slip past a gateway rule                          | server | base/http.test [1.22], [1.11]                                                               | none                   | todo   |
| Static files served by Leyyo, on functions too                      | server | base/http.test [1.20]                                                                       | none                   | todo   |
| Pages from templates, with error pages by name                      | server | render/render.test [1.1]-[1.4]                                                              | none                   | todo   |
| Routes matched by specificity on every provider                     | server | node, express, fastify, aws, azure, gcp suites [1.2]; base/route-checks.test [11.1], [11.2] | none                   | todo   |
| Route checks at startup                                             | server | base/route-checks.test [11.3], [11.4]; base/http.test [1.2.7]                               | none                   | todo   |
| Route style warnings and legacy APIs (planned)                      | server | –                                                                                           | none                   | todo   |
| More providers (planned)                                            | server | –                                                                                           | none                   | todo   |
| Every platform by its name: the platform catalog (planned)          | server | –                                                                                           | none                   | todo   |
| A fetch provider under the function platforms (planned)             | server | –                                                                                           | none                   | todo   |

### 20.2 contract-and-remote

**Scenario.** The `orders` service calls `catalog` through its contract, `@Remote(CatalogApi)`; `catalog` is written down once as `velo.catalog.CatalogService` (`@RemoteService`: its address, token, time limit and circuit), which the remote and a plain client of the same service share. An `OutOfStockError` thrown in `catalog` comes back in `orders` as its class. The bike list pages and filters by brand, size and price, and version 2 of the API adds `weightKg` in the media type.

| Feature                                                      | Repo   | Tests                                                 | Needs | Status |
| ------------------------------------------------------------ | ------ | ----------------------------------------------------- | ----- | ------ |
| One HTTP contract for the server and the client              | common | http/contract.test [1.1]                              | none  | todo   |
| One input DTO with a source per field                        | common | http/contract.test [1.2], [1.4]                       | none  | todo   |
| Lists with paging and filters by contract                    | common | http/list-filter.test [3.1]                           | none  | todo   |
| API versions in the media type                               | common | http/contract.test [1.6]                              | none  | todo   |
| Generic DTOs from input to OpenAPI                           | common | core/dto.test [12.5]; doc base/doc.test [1.2.4]       | none  | todo   |
| Errors revived across services by class                      | common | core/error-def.test [3.3], [3.7]                      | none  | todo   |
| Errors from another service come back as their classes       | http   | suite [1.3]; base/client.test [1.9.1]                 | none  | todo   |
| Calling a service through its contract: `@Remote`            | http   | base/remote.test [2.1], [2.2], [2.4]                  | none  | todo   |
| Each called service defined once: `@RemoteService`           | http   | base/remote.test [2.5]; util remote/remote.test [1.1] | none  | todo   |
| Event streams that reconnect, typed                          | http   | base/remote.test [2.3]                                | none  | todo   |
| The HTTP contract tested from both ends, in memory           | test   | base/integration.test [3.1]                           | none  | todo   |
| Precognition: validate without running the handler (planned) | rule   | –                                                     | none  | todo   |

### 20.3 http-client

**Scenario.** The shop calls the supplier's stock API and the cargo company's tracking API. Each call has its time limit, retries only safe methods, and carries the call's correlation id. When the cargo API is down, its circuit opens and the order page stops waiting for it.

| Feature                                          | Repo | Tests                                              | Needs | Status |
| ------------------------------------------------ | ---- | -------------------------------------------------- | ----- | ------ |
| One HTTP client over six libraries               | http | axios, fetch suites [1.1]; base/clients.test [6.1] | none  | todo   |
| The same time and size limits with every library | http | suite [1.7]; base/client.test [1.7], [1.8]         | none  | todo   |
| The call's context on every outgoing request     | http | base/client.test [1.3], [1.4.2]                    | none  | todo   |
| Retries that are safe by default                 | http | base/client.test [1.6]                             | none  | todo   |
| A circuit breaker on a client or a `@Remote`     | http | base/client.test [1.6.9]                           | none  | todo   |
| Request hooks as middleware (planned)            | http | –                                                  | none  | todo   |

### 20.4 streams-and-uploads

**Scenario.** The accountant exports every order of the year as NDJSON, and a customer follows a repair's status over server-sent events. Product photos upload within size limits, invoices download as PDFs, and the redirect after payment never leads to another host.

| Feature                                                   | Repo   | Tests                                           | Needs | Status |
| --------------------------------------------------------- | ------ | ----------------------------------------------- | ----- | ------ |
| Streams with back pressure: NDJSON and server-sent events | server | suite [1.1.10], [1.1.11]; base/http.test [1.17] | none  | todo   |
| Bodies and uploads within limits, refused cleanly         | server | base/http.test [1.21], [1.2.5]                  | none  | todo   |
| Timeouts against slow clients, and a shutdown that drains | server | suite [1.1.35]; base/http.test [1.27]           | none  | todo   |
| Redirects that never lead away, and downloads             | server | base/http.test [1.19], [1.13]                   | none  | todo   |
| An abort signal when the client goes away (planned)       | server | suite [1.1.12] (part)                           | none  | todo   |

### 20.5 api-docs

**Scenario.** A reseller marketplace builds its integration from the catalog's OpenAPI and the AsyncAPI of `orders.order-placed`. The error answers come from `@Throws`, the samples pass the rules, and the customer's phone number is marked as personal data in the schema.

| Feature                                         | Repo | Tests                                           | Needs | Status |
| ----------------------------------------------- | ---- | ----------------------------------------------- | ----- | ------ |
| The document from what the server already runs  | doc  | openapi/openapi.test [1.1]; base/doc.test [1.2] | none  | todo   |
| Error answers from `@Throws`                    | doc  | openapi/openapi.test [1.1.5]                    | none  | todo   |
| Separate schemas for the request and the answer | doc  | openapi/openapi.test [1.1.7]                    | none  | todo   |
| Samples that are stable and pass the rules      | doc  | base/doc.test [1.7]                             | none  | todo   |
| API versions in the media type (document)       | doc  | openapi/openapi.test [1.1.11]                   | none  | todo   |
| Event streams in the document                   | doc  | openapi/openapi.test [1.1.8]                    | none  | todo   |
| AsyncAPI from the senders and readers           | doc  | asyncapi/asyncapi.test [1.1], [1.4]             | none  | todo   |
| Served only where it is safe                    | doc  | openapi/openapi.test [1.2.4]                    | none  | todo   |
| Viewers from the package, with no inline script | doc  | swagger-ui [1.1]; asyncapi-ui [1.1]             | none  | todo   |
| Personal data and secrets marked in the schema  | doc  | base/doc.test [1.2.2], [1.7.6]                  | none  | todo   |

### 20.6 bulk

**Scenario.** The mobile app loads its home screen in one call: featured bikes, the basket and the nearest branch's opening hours, through `POST /bulk` and the real routes.

| Feature                               | Repo | Tests                   | Needs | Status |
| ------------------------------------- | ---- | ----------------------- | ----- | ------ |
| Bulk requests through the real routes | app  | bulk/bulk.test [1.1]    | none  | todo   |
| `Content-Language` on every transport | i18n | http/package.test [1.2] | none  | todo   |

## 30-realtime

### 30.1 websocket-chat

**Scenario.** A customer chats with the mechanic about a repair. Each repair ticket is a room that works across pods. The connection closes when the customer's token expires, and a client sending too many messages is limited.

| Feature                                              | Repo      | Tests                                           | Needs   | Status |
| ---------------------------------------------------- | --------- | ----------------------------------------------- | ------- | ------ |
| WebSocket on the HTTP port, on every server provider | websocket | ws/ws-lib.test [1.1]; base/ws.test [2.1]        | none    | todo   |
| The same handlers on ws and on Socket.IO             | websocket | socketio/socket-io.test [1.1]                   | none    | todo   |
| Messages through the same pipeline as HTTP           | websocket | ws/ws-lib.test [1.1.3], [1.1.8]                 | none    | todo   |
| Authentication after the upgrade, never in the URL   | websocket | ws/auth.test [4.1.1]-[4.1.3]                    | none    | todo   |
| Connections that close when the token expires        | websocket | ws/auth.test [4.1.4]                            | none    | todo   |
| Rooms and broadcasts across pods                     | websocket | pubsub/relay.test [2.1.1]-[2.1.4]               | redis   | todo   |
| A relay that browsers can trust                      | websocket | pubsub/relay.test [2.1.5], [2.2]                | redis   | todo   |
| Limits a slow or noisy client cannot break           | websocket | ws/security.test [3.1], [3.3.1]                 | none    | todo   |
| Contexts per connection and per message              | websocket | ws/ws-lib.test [1.1.9]; base/relay.test [4.2.1] | none    | todo   |
| Shutdown that drains sockets                         | websocket | base/ws.test [2.3]                              | none    | todo   |
| WebSocket APIs of API Gateway (planned)              | websocket | –                                               | account | todo   |
| Socket.IO long polling (planned)                     | websocket | –                                               | none    | todo   |
| A message contract shared with front ends (planned)  | websocket | –                                               | none    | todo   |

### 30.2 grpc-service

**Scenario.** The warehouse serves stock over gRPC to the branches' point-of-sale terminals, with a stream of stock changes and deadlines that reach the calls below. The branch's tablet app reads the same service over gRPC-Web.

| Feature                                                              | Repo | Tests                                               | Needs | Status |
| -------------------------------------------------------------------- | ---- | --------------------------------------------------- | ----- | ------ |
| gRPC handlers on the same model as HTTP                              | grpc | connect/connect.test [3.1.1], [3.1.4]               | none  | todo   |
| Two gRPC libraries behind one API, tested against each other         | grpc | connect/connect-server.test [5.1]; grpcjs [2.1]     | none  | todo   |
| Code first: the `.proto` written from DTOs                           | grpc | connect/contract.test [10.1], [10.4.1]              | none  | todo   |
| gRPC from code or from a `.proto` (generate)                         | cli  | base/generate.test [4.1.29]-[4.1.31]                | none  | todo   |
| Requests checked against protovalidate rules                         | grpc | connect/validation.test [11]                        | none  | todo   |
| Errors as `google.rpc.Status`, revived by class on the client        | grpc | base/status.test [15.1]-[15.3]                      | none  | todo   |
| Deadlines and cancels that reach the calls below                     | grpc | base/client.test [16.1.2]; grpcjs [2.3.1]           | none  | todo   |
| Streams in the call's context, with back pressure                    | grpc | connect/each.test [12]                              | none  | todo   |
| Correlation and context fields across services, untrusted by default | grpc | grpcjs/grpc-js.test [2.5.1]                         | none  | todo   |
| gRPC-Web for browsers on the HTTP port                               | grpc | web/grpc-web.test [1.2], [1.3]                      | none  | todo   |
| Health and reflection, built in                                      | grpc | connect/reflection.test [9]; connect/infra.test [6] | none  | todo   |
| A pool of typed clients, also by contract                            | grpc | connect/bound.test [14.1]                           | none  | todo   |

### 30.3 graphql-api

**Scenario.** The web shop's front end asks in one GraphQL query for bikes with their sizes in stock and their reviews; the reviews load through batch fields. A subscription tells the customer when a sold-out bike is back in stock. A rental e-bike's battery level is an `Int`, its odometer a `Float`, the branch ledger a `Long` and the staff address an `Email` scalar. The catalog, the rental fleet and the people service join one federated graph as subgraphs; the fleet prices a catalog bike by its weight, and both the catalog (`brandPair`) and the fleet (`rentalBike.brand`) answer a brand's pair. The parts supplier's old Apollo subgraph moves over from its SDL (`leyyo g graphql --from`), its schema kept as it was.

| Feature                                                                     | Repo    | Tests                                                                                                    | Needs                                                   | Status |
| --------------------------------------------------------------------------- | ------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- | ------ |
| Resolvers on the same DTOs, rules and middleware as REST                    | graphql | base/graphql-engine.test [6.1.1]; base/resolver.test [4.1]                                               | none                                                    | todo   |
| Schema names that never fail the build, generics included                   | graphql | base/schema-builder.test [5.2]                                                                           | none                                                    | todo   |
| The rules of a field written in the schema                                  | graphql | base/schema-builder.test [5.6]                                                                           | none                                                    | todo   |
| Batch fields instead of DataLoader                                          | graphql | base/graphql-engine.test [6.1.12], [6.1.16]                                                              | none                                                    | todo   |
| Hidden fields answer `null`                                                 | graphql | base/graphql-engine.test [6.11]                                                                          | none                                                    | todo   |
| Middleware once per operation, `@Public` only when everything is public     | graphql | base/graphql-engine.test [6.1.5]-[6.1.7]                                                                 | none                                                    | todo   |
| Limits on depth, fields, tokens and introspection                           | graphql | base/graphql-engine.test [6.3]                                                                           | none                                                    | todo   |
| Errors by class, partial results and texts in the caller's language         | graphql | http/graphql-http.test [2.8], [2.9]                                                                      | none                                                    | todo   |
| Kebab-case values as GraphQL enums                                          | graphql | base/graphql-enum.test [2.1], [2.2]                                                                      | none                                                    | todo   |
| GraphQL over HTTP on any server provider                                    | graphql | http/graphql-http.test [2.1], [2.7]                                                                      | none                                                    | todo   |
| `@defer` and `@stream`                                                      | graphql | http/graphql-http.test [2.5.1]; ws/graphql-ws.test [2.2.1]                                               | none                                                    | todo   |
| Subscriptions on the HTTP port, with credentials and limits                 | graphql | ws/graphql-ws.test [2.1], [2.3], [2.6]                                                                   | none                                                    | todo   |
| The SDL as a file (`leyyo-build schema`)                                    | graphql | cli build/schema.test [18.1.1]                                                                           | none                                                    | todo   |
| Scalars from formats: `Int` only where it fits                              | graphql | base/schema-builder.test [5.8]; base/graphql-engine.test [6.12]                                          | none                                                    | todo   |
| A subgraph of Apollo Federation 2                                           | graphql | federation/federation.test [2.1], [2.2]; federation-compose/compose.test [1.1]                           | none (composition in process; a router to show it live) | todo   |
| A shared shape as a GraphQL interface                                       | graphql | base/schema-builder.test [5.9]                                                                           | none                                                    | todo   |
| Value types shared by subgraphs: pairs and paging `@shareable` on their own | graphql | base/schema-builder.test [5.10]; federation/federation.test [2.3]; federation-compose/compose.test [1.2] | none (composition in process)                           | todo   |
| A GraphQL schema kept as it is: `leyyo g graphql --from`                    | cli     | base/generate.test [4.1.34]; graphql base/schema-builder.test [5.7.2], [5.11], [5.12]                    | none                                                    | todo   |
| An Angular GraphQL client with the enum translation (planned)               | graphql | –                                                                                                        | none                                                    | todo   |

## 40-messaging

### 40.1 broker-events

**Scenario.** An `orders.order-placed` event reaches stock, invoicing and the email service. A failed invoice is tried again, then goes to the dead letter topic. A price change goes to a broadcast group, so every pod clears its price cache.

| Feature                                              | Repo   | Tests                                                | Needs           | Status |
| ---------------------------------------------------- | ------ | ---------------------------------------------------- | --------------- | ------ |
| One API over six brokers                             | broker | base/memory.test [2.1]; kafka, rabbitmq suites [2.1] | kafka, rabbitmq | todo   |
| The same retries and dead letters on every broker    | broker | base/retry.test [8.1]; base/replay.test [13]         | kafka           | todo   |
| Handler timeout, abort signal and grace              | broker | base/consumers.test [14.2.1], [14.4]                 | none            | todo   |
| Correlation, data version and baggage in headers     | broker | base/events.test [5.3]                               | none            | todo   |
| Broadcast groups, one per pod                        | broker | suite [2.1.2], [2.3.2]                               | kafka           | todo   |
| Listeners and producers through the handler pipeline | broker | base/events.test [5.1], [5.2]                        | none            | todo   |
| Optional brokers                                     | broker | base/health.test [7.1.3], [7.2.1]                    | none            | todo   |
| Stop running handlers on shutdown (planned)          | broker | –                                                    | none            | todo   |
| Live changes over a broker or webhooks (texts)       | i18n   | broker/broker.test [1.1]; webhook/webhook.test [1.1] | none            | todo   |
| CloudEvents from event triggers (planned)            | server | –                                                    | account         | todo   |

### 40.2 job-queue

**Scenario.** Jobs send order confirmations, build invoice PDFs and resize product photos. Every franchise branch is a tenant, so one busy branch never takes all the workers.

| Feature                                               | Repo  | Tests                                  | Needs           | Status |
| ----------------------------------------------------- | ----- | -------------------------------------- | --------------- | ------ |
| Job queues on PostgreSQL, Redis or SQS behind one API | queue | pgboss, bullmq, aws suites [2.1]       | postgres, redis | todo   |
| BullMQ's features on pg-boss too                      | queue | pgboss/pgboss.test [2.4]-[2.11]        | postgres        | todo   |
| Concurrency per tenant on pg-boss                     | queue | pgboss/pgboss.test [2.7.1]             | postgres        | todo   |
| Capability flags instead of silent no-ops             | queue | base/queue.test [5.5.2]                | none            | todo   |
| Job timeout, abort signal and grace                   | queue | base/queue.test [5.7], [5.8], [5.10.1] | none            | todo   |
| Correlation and data version on every job             | queue | base/queue.test [5.6], [5.9]           | none            | todo   |
| Workers and dispatchers through the handler pipeline  | queue | base/decorators.test [7.1], [7.2]      | none            | todo   |
| Optional queue connections                            | queue | base/health.test [8.1.3], [8.2.1]      | none            | todo   |
| Stop running jobs on shutdown (planned)               | queue | –                                      | none            | todo   |

### 40.3 pubsub-signals

**Scenario.** When a price changes, every pod clears its local price cache at once. The small branch setup runs it on PostgreSQL, without Redis.

| Feature                                                  | Repo   | Tests                                             | Needs    | Status |
| -------------------------------------------------------- | ------ | ------------------------------------------------- | -------- | ------ |
| Signals every pod must see, on Redis, NATS or PostgreSQL | pubsub | redis, nats, postgres suites [2.1]                | redis    | todo   |
| Pub/sub on PostgreSQL, for services without Redis        | pubsub | postgres/postgres.test [2], [4.1]                 | postgres | todo   |
| Sharing the connection of the cache or the database      | pubsub | redis/setup.test [3.4]; postgres/setup.test [3.4] | redis    | todo   |
| Correlation id, data version and baggage in headers      | pubsub | base/base.test [5.3], [5.8]                       | none     | todo   |
| A time limit for every handler, with an abort signal     | pubsub | base/base.test [5.7]                              | none     | todo   |
| Bounded memory: pending messages and channel markers     | pubsub | base/base.test [5.5], [5.9]                       | none     | todo   |
| Every call has a ceiling                                 | pubsub | base/health.test [8.4]                            | none     | todo   |
| Optional connections                                     | pubsub | base/health.test [8.1.3]                          | none     | todo   |
| A memory pub/sub and the shared suite for tests          | pubsub | base/memory.test [2]; base/contract.test [11]     | none     | todo   |

### 40.4 mqtt-devices

**Scenario.** The rental e-bikes report their battery level and position over MQTT, and the docking stations lock and unlock them. Messages from bikes are never trusted, and a bike that was offline gets its commands when it comes back.

| Feature                                                   | Repo | Tests                                               | Needs   | Status |
| --------------------------------------------------------- | ---- | --------------------------------------------------- | ------- | ------ |
| Acknowledged once the handler ran                         | mqtt | js/setup.test [4.2.2]; js/server.test [3.1]         | none    | todo   |
| Persistent sessions survive a deploy                      | mqtt | base/session.test [14.1]                            | none    | todo   |
| A broker inside the process                               | mqtt | aedes/aedes.test [2.1]; base/broker.test [10.1]     | none    | todo   |
| AWS IoT Core with X.509, SigV4 and custom authorizers     | mqtt | aws/setup.test [3]; aws/server.test [2]             | account | todo   |
| Messages from devices are not trusted                     | mqtt | base/mqtt.test [5.4], [5.7.1]                       | none    | todo   |
| Topic templates for publishers                            | mqtt | base/topic.test [9.1.4]; base/decorators.test [7.2] | none    | todo   |
| Correlation id and data version as MQTT 5 user properties | mqtt | base/mqtt.test [5.3]                                | none    | todo   |
| A time limit for every handler, and a bounded backlog     | mqtt | base/mqtt.test [5.6], [5.9]                         | none    | todo   |
| Optional connections                                      | mqtt | base/health.test [8.1.3]                            | none    | todo   |
| Connection hooks, a memory server and the shared suite    | mqtt | base/hook.test [13.1]; base/memory.test [2]         | none    | todo   |
| Broker over WebSocket (planned)                           | mqtt | –                                                   | none    | todo   |
| Broker clustering on Redis (planned)                      | mqtt | –                                                   | redis   | todo   |

### 40.5 cqrs-commands

**Scenario.** Reserving a bike (`ReserveBike`) and cancelling a reservation are commands through a queue; `GetBikeAvailability` is a query over HTTP. A command without a handler stops the start.

| Feature                                                                      | Repo | Tests                            | Needs    | Status |
| ---------------------------------------------------------------------------- | ---- | -------------------------------- | -------- | ------ |
| Every command is validated, logged, counted, traced and run in a transaction | cqrs | base/cqrs.test [1.1], [1.4.1]    | none     | todo   |
| Missing handlers fail the start, not the first call                          | cqrs | base/cqrs.test [1.3]             | none     | todo   |
| One call wherever the handler is: routes to transports                       | cqrs | base/routing.test [4.1]          | none     | todo   |
| Commands through a job queue, with a check of who sent them                  | cqrs | queue/queue.test [1.1.1]-[1.1.7] | postgres | todo   |
| Commands and queries over HTTP, never open                                   | cqrs | http/http.test [1.1], [1.2]      | none     | todo   |
| The data version of a queued command reaches the handler                     | cqrs | queue/queue.test [1.1.6]         | none     | todo   |
| No failed jobs while the service starts or stops                             | cqrs | queue/lifecycle.test [3.1.1]     | postgres | todo   |
| Waiting for a queued command's result (planned)                              | cqrs | –                                | postgres | todo   |

### 40.6 scheduler

**Scenario.** Every night one pod syncs stock with the supplier, every morning customers get reminders of their service appointments, and every month the rental invoices are made. Staff run a job by hand with a payload, or pause it during the inventory count.

| Feature                                                    | Repo      | Tests                                                    | Needs    | Status |
| ---------------------------------------------------------- | --------- | -------------------------------------------------------- | -------- | ------ |
| One run per scheduled time across pods                     | scheduler | base/scheduler.test [1.4.1], [1.4.2]; sql/sql-store.test | postgres | todo   |
| A job that must not overlap, across pods                   | scheduler | base/scheduler.test [1.4.3]                              | postgres | todo   |
| History, progress and errors of each run                   | scheduler | base/scheduler.test [1.1.1], [1.2]                       | none     | todo   |
| Taking over a dead pod's run and resuming where it stopped | scheduler | base/scheduler.test [1.7]                                | postgres | todo   |
| A time missed while no pod ran                             | scheduler | base/scheduler.test [1.8]                                | postgres | todo   |
| Timeout, cancel, manual runs with a payload, dry runs      | scheduler | base/scheduler.test [1.3]; base/commands.test [9.3]      | none     | todo   |
| Pausing, switching off and stopping jobs from outside      | scheduler | base/commands.test [9.2], [9.4]                          | none     | todo   |
| Remote control over HTTP, never open, with a live feed     | scheduler | http/http-plug.test [2.1]-[2.6]                          | none     | todo   |
| Testing a job without waiting for its time                 | scheduler | base/scheduler.test [1.8.4]                              | none     | todo   |

### 40.7 saga

**Scenario.** A customer buys a bike: the branch reserves it, the card is charged, the cargo is booked. When the cargo company refuses, the payment is refunded and the bike goes back on the shelf.

| Feature                                                   | Repo | Tests                      | Needs | Status |
| --------------------------------------------------------- | ---- | -------------------------- | ----- | ------ |
| Placing an order over stock, payment and shipping: a saga | saga | base/saga.test [2.1]-[2.5] | none  | todo   |

## 50-data

### 50.1 sql

**Scenario.** Orders, customers and stock live in PostgreSQL. The checkout writes the order and lowers the stock in one transaction (`@Transactional`). A migration adds the frame number column, and a seed loads the demo catalog of 50 bikes.

| Feature                                                           | Repo    | Tests                                                              | Needs                                | Status |
| ----------------------------------------------------------------- | ------- | ------------------------------------------------------------------ | ------------------------------------ | ------ |
| One error class set for five databases                            | sql     | postgres, mysql [3.1]; suite [n.2]                                 | none (sqlite)                        | todo   |
| Named connections with one setup for every database               | sql     | base/database.test [3.1]-[3.5]                                     | none (sqlite)                        | todo   |
| Statements in the database's own dialect, the client for the rest | sql     | base/database.test [3.4], [3.8]                                    | postgres                             | todo   |
| Timeouts that stop waiting forever, and stop the server too       | sql     | postgres [3.2], [6.3]; mysql [6.1]                                 | postgres                             | todo   |
| knex and Kysely on the same connection                            | sql     | knex/knex.test [2.1], [2.6]; kysely [2.1]                          | none (sqlite)                        | todo   |
| Transactions on service methods: `@Transactional`                 | sql     | sqlite/sqlite.test [3.1.6], [3.4]                                  | none (sqlite)                        | todo   |
| Migrations and seeds: `@leyyo/sql-migrate`                        | sql     | migrate/migrate.test [2.1]-[2.5]; migrate/postgres.test [3.1.1]    | none (sqlite); postgres for the lock | todo   |
| One migration engine for every data source: `@leyyo/migrate`      | migrate | base/migrate.test [1.1]-[1.4]; document migrate/migrate.test [1.1] | none (memory stores)                 | todo   |
| A shared suite every driver passes                                | sql     | sqlite/sqlite.test [2]                                             | none                                 | todo   |
| Health, metrics and lifecycle hooks of every connection           | sql     | base/health.test [5.1]; base/metrics.test [6.1]                    | none                                 | todo   |

### 50.2 orm-adapters

**Scenario.** A shop whose catalog already runs on Prisma moves to Leyyo without rewriting it. The same `@Field` class drives the TypeORM and Mongoose schemas, and both share the Leyyo driver's pool.

| Feature                                             | Repo | Tests                                                    | Needs         | Status |
| --------------------------------------------------- | ---- | -------------------------------------------------------- | ------------- | ------ |
| Keep your ORM when you move to Leyyo                | orm  | prisma/prisma.test [2.1]; base/pool.test [2.1]           | none (sqlite) | todo   |
| One `@Field` class drives the schemas of five ORMs  | orm  | typeorm [2.1]; mongoose [2.1]; drizzle/tables.test [3.1] | none (sqlite) | todo   |
| One connection pool shared with the Leyyo driver    | orm  | prisma [2.2.2]; mikroorm [2.3.1]                         | postgres      | todo   |
| ORM errors as Leyyo error classes                   | orm  | base/errors.test [8.1]                                   | none (sqlite) | todo   |
| Health, optional connections and metrics            | orm  | base/pool.test [2.1.8]; base/metrics.test [6.1]          | none          | todo   |
| MikroORM on SQL Server metrics and Oracle (planned) | orm  | –                                                        | mssql         | todo   |

### 50.3 newsql

**Scenario.** The chain opens shops in three countries and moves its orders to CockroachDB. During a flash sale, two customers take the last bike at the same moment; the conflict asks for a retry, and the paid one is never taken twice. The ledger's tables ship as migrations with those of PostgreSQL (`leyyo migrate sql --cockroachdb ledger`).

| Feature                                                               | Repo   | Tests                                   | Needs            | Status |
| --------------------------------------------------------------------- | ------ | --------------------------------------- | ---------------- | ------ |
| A distributed SQL database is just another SQL connection             | newsql | cockroachdb [3.1], [3.3]; spanner [3.1] | cockroachdb      | todo   |
| Conflicts that ask for a retry, and outcomes that must not be retried | newsql | cockroachdb [3.4]; yugabytedb [3.4]     | cockroachdb      | todo   |
| A busy cluster is not a down cluster                                  | newsql | base/errors.test [6.1]; tidb [3.2]      | cockroachdb      | todo   |
| Timeouts that stop the work on the server, schema changes included    | newsql | cockroachdb [3.7]; spanner [3.3.4]      | cockroachdb      | todo   |
| Migrations of a distributed SQL database, one pod at a time           | newsql | cockroachdb [3.9]; spanner [3.9]        | cockroachdb      | todo   |
| Spanner's other dialect and features (planned)                        | newsql | –                                       | spanner-emulator | todo   |

### 50.4 document-stores

**Scenario.** Product content (descriptions and specs that differ per model) lives in MongoDB or Couchbase, and the customers' reviews in Firestore. A search pattern a user types is checked before the store sees it. The indexes of the product content come with the code, as migrations of the store (`leyyo migrate document --mongodb`).

| Feature                                                             | Repo     | Tests                                                  | Needs                   | Status |
| ------------------------------------------------------------------- | -------- | ------------------------------------------------------ | ----------------------- | ------ |
| Five document stores behind one API                                 | document | base/memory.test [2.1]-[2.4]; couchbase, mongodb [2]   | none (couchbase, mongo) | todo   |
| One query AST, run natively, the rest over a bounded scan           | document | base/narrow.test [7.5]                                 | none                    | todo   |
| Transactions on stores without interactive transactions             | document | base/buffered.test [8.1]                               | none                    | todo   |
| Cosmos DB: one container, transactions inside a partition           | document | cosmos/cosmos.test [2.6]; cosmos/sql.test [4.1]        | cosmos-emulator         | todo   |
| Busy is not down: one set of error classes                          | document | base/errors.test [14.1]                                | none                    | todo   |
| Timeouts that stop the server side too                              | document | mongodb/limits.test [7.1]; dynamodb/timeout.test [5.1] | mongo                   | todo   |
| Regular expressions from users, checked                             | document | base/pattern.test [12.1]                               | none                    | todo   |
| Migrations and seeds of a document store: `@leyyo/document-migrate` | document | migrate/migrate.test [1.1]                             | none (memory)           | todo   |
| Unique and list indexes where the store has them                    | document | couchbase [2.6]; mongodb/setup.test [3.1]              | mongo                   | todo   |
| A memory store and a shared suite for every driver                  | document | base/memory.test [2]                                   | none                    | todo   |
| Health, metrics and optional stores                                 | document | base/metrics.test [9.1]; base/hooks.test [10.1]        | none                    | todo   |
| DynamoDB queries through indexes (planned)                          | document | –                                                      | dynamodb-local          | todo   |

### 50.5 entity-catalog

**Scenario.** Bike, Brand, Branch, Customer and Order are entities. An order embeds the bike and the branch as portions, so a report needs no join, and the select boxes of the admin read pairs; the web shop's GraphQL bike list shows each bike's brand and model as pairs, rendered by one component for any pair. A removed product goes to the trash and comes back, every franchise is an isolation, product names are translated, and every write leaves its event in the outbox: a history service hears who moved a repair ticket of the workshop to "in progress" and when, the customer's e-mail protected. The operations team of the rental fleet reads the rentals of several branches at once through `across`, with its permission and a log line per read.

| Feature                                                                                                                                                                                                                                                                    | Repo    | Tests                                                         | Needs           | Status |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ------------------------------------------------------------- | --------------- | ------ |
| One definition drives every shape: view, pair, portion                                                                                                                                                                                                                     | entity  | base/meta.test [1.1]; base/repo.test [2.5]                    | none            | todo   |
| A pair looks the same for every entity                                                                                                                                                                                                                                     | entity  | base/pair.test [4.1], [4.2]                                   | none            | todo   |
| Relations embedded as portions: reads without joins                                                                                                                                                                                                                        | entity  | base/example.test [5.1], [5.2]                                | none            | todo   |
| Historical or current, per edge, kept up to date by resumable jobs                                                                                                                                                                                                         | entity  | base/worker.test [8.1]; base/feeds.test [20.1]                | none            | todo   |
| What a deleted source does: keep, mark, cascade                                                                                                                                                                                                                            | entity  | base/worker.test [8.2], [8.3]                                 | none            | todo   |
| Related values going in and out; a gone record looks like one that never existed                                                                                                                                                                                           | entity  | base/relations.test [15.2], [15.3]                            | none            | todo   |
| One read per target entity: batches, request memo, pair caches                                                                                                                                                                                                             | entity  | base/relations.test [15.4], [15.7]                            | none            | todo   |
| Polymorphic relations                                                                                                                                                                                                                                                      | entity  | base/relations.test [15.1.2]-[15.1.4]                         | none            | todo   |
| Multi-tenancy that fails closed                                                                                                                                                                                                                                            | entity  | base/repo.test [2.2]; base/isolation-keys.test [19.2], [19.3] | none            | todo   |
| Keys that start with the isolation, for Cosmos DB partitions                                                                                                                                                                                                               | entity  | base/isolation-keys.test [19.1]                               | cosmos-emulator | todo   |
| Trash as an operation, with recover and purge                                                                                                                                                                                                                              | entity  | base/repo.test [2.6]; base/portions.test [12.3]               | none            | todo   |
| Unique fields on every store                                                                                                                                                                                                                                               | entity  | base/repo.test [2.3]; base/unique.test                        | none            | todo   |
| System fields, optimistic lock and fields a write may not change                                                                                                                                                                                                           | entity  | base/repo.test [2.12], [2.14]                                 | none            | todo   |
| Validation inside the repository                                                                                                                                                                                                                                           | entity  | base/repo.test [2.16]                                         | none            | todo   |
| Derived fields, date parts and exchange amounts                                                                                                                                                                                                                            | entity  | base/portions.test [12.1], [12.2]                             | none            | todo   |
| Translated record fields and texts by FQN                                                                                                                                                                                                                                  | entity  | base/labels.test [9.3]; base/pair.test [4.2]                  | none            | todo   |
| Lazy schema upgrades, then in the background                                                                                                                                                                                                                               | entity  | base/upgrade.test [11.1]                                      | none            | todo   |
| An index plan from the entity                                                                                                                                                                                                                                              | entity  | base/entity-schema.test [17.1]-[17.4]                         | postgres        | todo   |
| A transactional outbox                                                                                                                                                                                                                                                     | entity  | base/outbox.test [6.1]-[6.4]                                  | none            | todo   |
| Workers that are safe to run twice                                                                                                                                                                                                                                         | entity  | base/worker.test [8.6]                                        | none            | todo   |
| Cache-aside with negative cache, single flight and a revision guard                                                                                                                                                                                                        | entity  | base/repo.test [2.13], [2.21], [2.24]                         | redis           | todo   |
| Filters from callers, checked; reports in YAML                                                                                                                                                                                                                             | entity  | base/repo.test [2.20]; base/report.test [10.1]                | none            | todo   |
| Standard HTTP routes and GraphQL fields from the entity                                                                                                                                                                                                                    | entity  | http/api.test [1.1]; graphql/entity-resolver.test [1.1]       | none            | todo   |
| Pairs in GraphQL: one `Pair` interface, a pair type per entity and per enum list                                                                                                                                                                                           | entity  | graphql/pairs.test [2.1]-[2.4]                                | none            | todo   |
| Entity resolvers in one line                                                                                                                                                                                                                                               | graphql | entity graphql/entity-resolver.test [1.1]                     | none            | todo   |
| Loops in the application lifecycle                                                                                                                                                                                                                                         | entity  | base/outbox.test [6.5.1], [6.5.2]                             | none            | todo   |
| Lifecycle hooks, observers and notifications (planned)                                                                                                                                                                                                                     | entity  | base/repo.test [2.10] (part)                                  | none            | todo   |
| Lifecycle events for a history service: `{entity}.record-created`, `.record-updated` (changed fields, `@InHistory` values before and after, `@Pii` / `@Encrypted` ones protected), `.record-trashed`, `.record-recovered`, `.record-removed`, who, when and system changes | entity  | base/history.test [23.1], [23.2]; base/outbox.test [6.1]      | none            | todo   |
| Explicit reads across isolations: `repo.across()`, permission `<entity FQN>:across`, logged                                                                                                                                                                                | entity  | base/across.test [24.1], [24.2]                               | none            | todo   |
| A trash component (planned)                                                                                                                                                                                                                                                | entity  | –                                                             | none            | todo   |
| The history of every record: who changed what, when (history-mono)                                                                                                                                                                                                         | history | service/app.test [1.1], [1.2]                                 | none            | todo   |

### 50.6 cache

**Scenario.** Product pages and prices are cached with cache-aside; an unknown SKU is cached as "not found". `@Cacheable` keeps `priceOf(sku)` and `@CacheEvict` clears it on a price change. A cache that is down only makes pages slower, never wrong.

| Feature                                                      | Repo   | Tests                                                  | Needs | Status |
| ------------------------------------------------------------ | ------ | ------------------------------------------------------ | ----- | ------ |
| Every write has a TTL, every key the service's prefix        | cache  | base/pool.test [3.2], [3.4]                            | none  | todo   |
| Writes guarded by a revision                                 | cache  | suite [n.2]; aside/cache-aside.test [2.2]              | redis | todo   |
| Secondary keys that never lead to the wrong value            | cache  | suite [n.3]; aside/cache-aside.test [2.3]              | redis | todo   |
| Cache-aside for any value, done once                         | cache  | aside/cache-aside.test [2.1]-[2.5]                     | none  | todo   |
| Caching a service method: `@Cacheable`                       | cache  | aside/cacheable.test [3.1], [3.2]                      | none  | todo   |
| A cache failure is a miss, and busy is not down              | cache  | base/errors.test [10.1]; redis/timeout.test [7.1]      | redis | todo   |
| One server, a Cluster or a proxy, said where it is set up    | cache  | redis/cluster.test [5]; redis/single-server.test [6.1] | redis | todo   |
| A memory cache and a shared suite                            | cache  | base/memory.test [2]                                   | none  | todo   |
| Health, metrics and hooks of every connection                | cache  | base/health.test [6.1]; base/metrics.test [7.1]        | none  | todo   |
| Cache-aside with a negative cache and a shared cache (texts) | i18n   | cache/cache.test [1.1]; client/client.test [1.8]       | redis | todo   |
| Sessions behind a cache (planned)                            | caller | –                                                      | redis | todo   |

### 50.7 bucket-files

**Scenario.** Product photos, invoices and warranty documents are in object storage. An invoice link is signed and expires, and the branches share one bucket, each under its own prefix.

| Feature                                                  | Repo   | Tests                                        | Needs        | Status |
| -------------------------------------------------------- | ------ | -------------------------------------------- | ------------ | ------ |
| Fifteen storages behind one API                          | bucket | base/memory.test [6]; s3/s3.test [2.1], [3]  | none (minio) | todo   |
| Signed links that cannot carry stored XSS                | bucket | s3/s3.test [3]; suite [n.4]                  | minio        | todo   |
| Signed links on a plain folder                           | bucket | fs/fs.test [2.4]                             | none         | todo   |
| Create-only writes                                       | bucket | s3/s3.test [3]; gcs/gcs.test [3]             | minio        | todo   |
| One key rule, and tenants sharing a bucket with a prefix | bucket | base/base.test [3.2], [3.4]                  | none         | todo   |
| A folder that behaves like object storage                | bucket | fs/fs.test [2.1], [2.8]                      | none         | todo   |
| GridFS for installations that already run MongoDB        | bucket | gridfs/gridfs.test [2.1], [5.5]              | mongo        | todo   |
| One error class set, throttling as 429                   | bucket | s3/s3.test [2.2]; azure/azure.test [2.2]     | none         | todo   |
| Downloads that cannot hold a connection forever          | bucket | s3/s3.test [4.4]; gridfs/gridfs.test [5.4]   | minio        | todo   |
| A memory bucket, a shared suite, health and metrics      | bucket | base/memory.test [6]; base/health.test [5.1] | none         | todo   |
| Signed CDN links (planned)                               | bucket | –                                            | account      | todo   |

### 50.8 search

**Scenario.** A customer searches "red carbon road bike 54" with filters for size, price and brand; the search index is fed from the outbox, so a new bike is found as soon as it is saved. A new facet ships as a migration: a new index, the products copied over, the alias switched, once per deploy.

| Feature                                                                   | Repo   | Tests                                                | Needs        | Status |
| ------------------------------------------------------------------------- | ------ | ---------------------------------------------------- | ------------ | ------ |
| Sixteen search engines, one API                                           | search | base/base.test [3.1]-[3.5]; meili/meili.test [3.1]   | none (meili) | todo   |
| Searches in the shape of the list filters                                 | search | suite [n.3], [n.4], [n.9]                            | none         | todo   |
| Declared indexes: the user's request is checked before the engine sees it | search | base/base.test [3.6]                                 | none         | todo   |
| The same matching on every engine                                         | search | suite [n.15]-[n.18]                                  | none         | todo   |
| Writes that searches see                                                  | search | suite [n.8]                                          | none         | todo   |
| Timeouts that stop the work                                               | search | elastic/elastic.test [3.3]; meili/meili.test [3.4]   | opensearch   | todo   |
| One set of errors for every engine                                        | search | base/base.test [3.4]                                 | none         | todo   |
| One connection for the database and its search                            | search | postgres/postgres.test [3.1]; mongo/mongo.test [3.1] | postgres     | todo   |
| A shared suite every driver passes, and a memory engine for tests         | search | base/memory-suite.test [9]                           | none         | todo   |
| Health checks, metrics and hooks per engine                               | search | base/health.test [5.1]; base/metrics.test [7.1]      | none         | todo   |
| Locks across processes beside the indexes: `setRecordIf`                  | search | base/memory-suite.test [9.20]; elastic [2.20]        | none         | todo   |
| Migrations of a search engine, one pod at a time or one job               | search | migrate/migrate.test [1.1], [1.2]                    | none         | todo   |

### 50.9 vectors-and-llm

**Scenario.** A customer asks: "Which bike for a 1.70 m commuter with hills?" The assistant answers from the product specs and the workshop manual (vectors and RAG), and checks the stock through a tool whose arguments are validated. A new embedding model ships as a migration: a new collection, the texts embedded again, once per deploy.

| Feature                                                             | Repo   | Tests                                            | Needs             | Status |
| ------------------------------------------------------------------- | ------ | ------------------------------------------------ | ----------------- | ------ |
| Fourteen vector stores, one API                                     | vector | base/memory.test [6.7]; qdrant/qdrant.test [3.1] | none (qdrant)     | todo   |
| One form of distance                                                | vector | base/store.test [3.5.3], [3.6.2]                 | none              | todo   |
| Filters in the shape of the list filters                            | vector | base/memory.test [6.7]; postgres [3.2]           | none              | todo   |
| One set of errors for every vector library                          | vector | base/store.test [3.4]                            | none              | todo   |
| One connection for the SQL, document or cache layer and the vectors | vector | postgres/postgres.test [3.1.4]                   | postgres          | todo   |
| LangChain retrievers on any store                                   | vector | langchain/langchain.test [2.1]                   | none              | todo   |
| A shared suite every driver passes, and a memory store for tests    | vector | base/memory.test [6]; sqlite [2]                 | none              | todo   |
| Locks across processes beside the collections: `setMarkerIf`        | vector | base/memory.test [6.8]; sqlite [2.8]             | none              | todo   |
| Migrations of a vector store, one pod at a time or one job          | vector | migrate/migrate.test [1.1], [1.2]                | none              | todo   |
| One API over nine providers                                         | llm    | base/model.test [3.5]; openai/openai.test [3.2]  | ollama or account | todo   |
| Named connections with DI, lifecycle and config                     | llm    | base/model.test [3.2], [3.9.1]                   | none              | todo   |
| One set of errors and timeouts that always end                      | llm    | base/model.test [3.4], [3.16]                    | none              | todo   |
| A tool loop with checked arguments                                  | llm    | base/model.test [3.6], [3.12.3]                  | none              | todo   |
| Refused, never dropped                                              | llm    | base/model.test [3.10.1], [3.14.1]               | none              | todo   |
| Bridges to LangChain and the Vercel AI SDK                          | llm    | langchain [2]; ai-sdk [2]                        | none              | todo   |
| Computer use of OpenAI                                              | llm    | openai/openai.test [3.2.10], [3.2.11]            | account           | todo   |
| Driving the computer: `@leyyo/llm-computer` (planned)               | llm    | –                                                | account           | todo   |

### 50.10 analytics

**Scenario.** Sales per branch and month are reported from ClickHouse; the warehouse's tables and views ship as migrations (`leyyo migrate columnar --clickhouse`), run by one pod under a record lease. The rental e-bikes' battery readings go to a time series database and are read in hourly buckets. Their retention and downsampling rules ship as migrations, once per deploy.

| Feature                                                    | Repo       | Tests                                        | Needs         | Status |
| ---------------------------------------------------------- | ---------- | -------------------------------------------- | ------------- | ------ |
| Eight analytical databases behind one thin layer           | columnar   | base/base.test [3.4]; duckdb/duckdb.test [2] | none          | todo   |
| A base of its own, not the SQL base                        | columnar   | base/base.test [3.1]-[3.3]                   | none          | todo   |
| Bulk insert as a first-class call                          | columnar   | base/base.test [3.5]                         | none          | todo   |
| No integer loses a digit                                   | columnar   | duckdb [3.1]; bigquery [3.1]                 | none          | todo   |
| Timeouts that also stop the work on the server             | columnar   | clickhouse/clickhouse.test [4.5]             | clickhouse    | todo   |
| Lost sessions come back on their own                       | columnar   | base/base.test [3.7]                         | account       | todo   |
| One set of errors, throttling a 429                        | columnar   | base/base.test [3.4]                         | none          | todo   |
| DuckDB in memory as the test database                      | columnar   | duckdb/duckdb.test [2]                       | none          | todo   |
| Redshift over the protocol or the Data API, in one package | columnar   | redshift/redshift.test [2], [3]              | account       | todo   |
| Named connections in the lifecycle (columnar)              | columnar   | base/base.test [3.9]; base/hook.test [7.1]   | none          | todo   |
| Locks across processes in the warehouse: `setRecordIf`     | columnar   | duckdb/duckdb.test [2.5]; clickhouse [2.5]   | none (duckdb) | todo   |
| Migrations and seeds of an analytical database             | columnar   | migrate/migrate.test [1.1]-[1.3]             | none (duckdb) | todo   |
| One point for six time series databases                    | timeseries | base/database.test [3.4]; influx [3.1]       | none (influx) | todo   |
| One read, raw or in buckets, on every driver               | timeseries | base/database.test [3.7]                     | none          | todo   |
| Built on the other Leyyo connections                       | timeseries | postgres [3.1]; redis [3.1]                  | postgres      | todo   |
| Never a silent cut                                         | timeseries | base/database.test [3.8], [3.9]              | none          | todo   |
| One set of errors (time series)                            | timeseries | base/database.test [3.5]                     | none          | todo   |
| A memory database and a shared suite (time series)         | timeseries | base/memory.test [6]                         | none          | todo   |
| Named connections in the lifecycle (time series)           | timeseries | base/database.test [3.1]-[3.3]               | none          | todo   |
| Range options: fill, several fields, limit (planned)       | timeseries | –                                            | none          | todo   |
| Locks and histories beside the series: `setRecordIf`       | timeseries | base/memory.test [6.5]; redis [2.5]          | none          | todo   |
| Migrations of a time series database, a pod or a job       | timeseries | migrate/migrate.test [1.1], [1.2]            | none          | todo   |
| Retention and downsampling rules in the setup (planned)    | timeseries | –                                            | redis         | todo   |

### 50.11 graph

**Scenario.** A graph says which parts fit which bikes: cassettes, chains and brakes by groupset and frame. It also answers "customers who bought this helmet also bought". Its constraints and indexes ship as migrations (`leyyo migrate graphdb --neo4j`), and the nightly recomputation runs in one pod under a record lock.

| Feature                                                          | Repo    | Tests                                         | Needs                | Status |
| ---------------------------------------------------------------- | ------- | --------------------------------------------- | -------------------- | ------ |
| Seven graph databases, one setup and one lifecycle               | graphdb | base/database.test [3.1]-[3.5]; neo4j [2]     | neo4j                | todo   |
| One set of errors for every graph library                        | graphdb | base/database.test [3.4]; neo4j [3.1]         | neo4j                | todo   |
| Transactions in one shape                                        | graphdb | suite [n.5]; gremlin [3.2]                    | arango               | todo   |
| A shared suite every driver passes, and a memory graph for tests | graphdb | base/memory.test [6.4]                        | none                 | todo   |
| AWS Neptune with IAM                                             | graphdb | neptune/neptune.test [3.1], [3.2]             | account              | todo   |
| Neo4j integers read whole                                        | graphdb | neo4j/neo4j.test [3.3], [3.5]                 | neo4j                | todo   |
| Health checks, metrics and hooks per connection                  | graphdb | base/health.test [5.1]; base/hooks.test [8.1] | none                 | todo   |
| Locks across processes in the graph: `setRecordIf`               | graphdb | base/memory.test [6.6]; neo4j [2.6]           | none (memory); neo4j | todo   |
| Migrations and seeds of a graph database                         | graphdb | migrate/migrate.test [1.1], [1.2]             | none (memory); neo4j | todo   |
| Dgraph writes in `execute` (planned)                             | graphdb | –                                             | dgraph               | todo   |
| Large answers as streams (planned)                               | graphdb | –                                             | neo4j                | todo   |

### 50.12 wide-column

**Scenario.** Every rental bike writes its ride log, one row per bike per day, to Cassandra or Bigtable. Reads go by key range and never scan without an end. The ride log's tables and indexes ship as migrations, and the nightly battery report runs in one pod under a `putIf` lock.

| Feature                                                       | Repo       | Tests                                   | Needs                    | Status |
| ------------------------------------------------------------- | ---------- | --------------------------------------- | ------------------------ | ------ |
| One row model for Cassandra, Bigtable, HBase and Azure Tables | widecolumn | base/base.test [3.4]; cassandra [2]     | none (cassandra)         | todo   |
| HBase without a Node.js client                                | widecolumn | hbase/hbase.test [3.7], [4.1]           | hbase                    | todo   |
| A scan that is refused where the keys have no order           | widecolumn | base/base.test [3.6]                    | cassandra                | todo   |
| One set of errors for every wide-column database              | widecolumn | base/base.test [3.7]                    | none                     | todo   |
| A memory database and a suite every driver passes             | widecolumn | base/memory.test [6.1], [7]             | none                     | todo   |
| Reads that never run without an end                           | widecolumn | base/base.test [3.10], [3.12]           | none                     | todo   |
| Locks across processes: `putIf` and `deleteIf`                | widecolumn | base/memory.test [7.8]; cassandra [2.8] | none (memory); cassandra | todo   |
| Migrations and seeds of a wide column database                | widecolumn | migrate/migrate.test [1.1], [1.3]       | none (memory); cassandra | todo   |
| Named connections in the lifecycle                            | widecolumn | base/base.test [3.1]-[3.3]              | none                     | todo   |
| Versions, TTL and conditional writes (planned)                | widecolumn | –                                       | cassandra                | todo   |
| Many rows at once (planned)                                   | widecolumn | –                                       | cassandra                | todo   |

### 50.13 legacy-integration

**Scenario.** The supplier drops its price list on SFTP every night, the accountant's invoice system speaks SOAP, staff sign in through the company's LDAP, and the supplier's order confirmations arrive by email (IMAP).

| Feature                                                     | Repo   | Tests                                               | Needs   | Status |
| ----------------------------------------------------------- | ------ | --------------------------------------------------- | ------- | ------ |
| Legacy systems as first-class connections                   | legacy | base/base.test [3.1]-[3.5]                          | none    | todo   |
| One file interface for SFTP and FTP                         | legacy | base/files-memory.test [10.1]; sftp [2]-[4]         | openssh | todo   |
| SSH with a pinned host key                                  | legacy | ssh/ssh.test [2.2], [3.2]                           | openssh | todo   |
| LDAP: a service bind and user checks that do not disturb it | legacy | ldap/ldap.test [1.1], [3.1]                         | lldap   | todo   |
| SOAP calls by operation name                                | legacy | soap/soap.test [3.1], [3.2]                         | none    | todo   |
| A test double for every driver                              | legacy | ssh-memory [5.1]; soap-memory [4.1]                 | none    | todo   |
| Waits that never last forever                               | legacy | ssh/ssh.test [3.3]; base/download-guard.test [11.1] | none    | todo   |
| Systems not yet tried on real servers (planned)             | legacy | ldap, imap [1.1], ftp [3.1]                         | account | todo   |

### 50.14 email

**Scenario.** An order confirmation goes out through the shop's own SMTP relay in development and through Postmark in production, with the receipt as an attachment and the branch as reply-to; the marketing team's newsletter goes through Resend under another name. A test of the checkout reads what the memory connection kept instead of sending mail.

| Feature                                                      | Repo  | Tests                                        | Needs | Status |
| ------------------------------------------------------------ | ----- | -------------------------------------------- | ----- | ------ |
| E-mail providers as named connections                        | email | base/contract.test, smtp/smtp.test           | none  | todo   |
| Messages checked before they leave                           | email | base/wire.test [4.1]-[4.2]                   | none  | todo   |
| Testing code that sends mail                                 | email | base/memory.test [6.1]-[7.1]                 | none  | todo   |
| Switching the e-mail provider without touching the callers   | email | resend, sendgrid, postmark tests [3.1]-[3.2] | none  | todo   |
| Cloud APIs that sign every request, without the vendor's SDK | email | tencent, acs, alibaba tests [3.1.1], [3.3.4] | none  | todo   |

### 50.15 sms

**Scenario.** A rental reminder and the one-time code of a sign-in go to Turkish numbers through Netgsm under the shop's approved header, and to numbers abroad through Twilio under another name. One reminder reaches two of three customers: the third number is refused and marked unreachable, the other two are sent. A test of the sign-in reads the code the memory connection kept instead of sending an SMS.

| Feature                                            | Repo | Tests                                        | Needs   | Status |
| -------------------------------------------------- | ---- | -------------------------------------------- | ------- | ------ |
| SMS providers as named connections                 | sms  | base/contract.test, twilio/twilio.test [3.1] | none    | todo   |
| Numbers and texts checked before they cost money   | sms  | base/wire.test [4.1]-[4.2]                   | none    | todo   |
| Some recipients refused, the rest sent             | sms  | base/base.test [5.4], base/memory.test [7.1] | none    | todo   |
| Testing code that sends SMS                        | sms  | base/memory.test [6.1]-[7.1]                 | none    | todo   |
| Providers not yet tried on real accounts (planned) | sms  | every driver's live.test [4.1]               | account | todo   |

### 50.16 payment

**Scenario.** A rental is paid on the provider's hosted page: Turkish cards through Craftgate, cards abroad through Stripe under another name, so no card number ever reaches the rental's servers. The deposit is held at pick-up and captured in part at return; a damaged helmet is refunded later, and a refund that timed out is repeated with the same idempotency key. The webhook that says "paid" is verified before the rental is marked paid. A test of the return reads what the memory connection kept instead of charging a card.

| Feature                                               | Repo    | Tests                                                                                    | Needs   | Status |
| ----------------------------------------------------- | ------- | ---------------------------------------------------------------------------------------- | ------- | ------ |
| Payment providers as named connections                | payment | base/contract.test, stripe/stripe.test [3.1]                                             | none    | todo   |
| Requests and amounts checked before they cost money   | payment | base/base.test [7.1], base/tools.test [6.1]                                              | none    | todo   |
| A hosted checkout instead of a card form              | payment | stripe/stripe.test [3.1.2], every driver's suite.test                                    | none    | todo   |
| Hold, capture in part, refund in parts                | payment | base/memory.test [5.1.1]-[5.1.2], stripe/stripe.test [3.1.4]                             | none    | todo   |
| Safe to repeat: idempotency keys                      | payment | base/memory.test [5.1.3], base/base.test [7.3.1]                                         | none    | todo   |
| Verified webhooks                                     | payment | stripe/stripe.test [3.2], base/tools.test [6.2]                                          | none    | todo   |
| Providers that sign every request                     | payment | iyzico/iyzico.test [3.4], amazonpay/amazonpay.test [3.3], wechatpay/wechatpay.test [3.4] | none    | todo   |
| Testing code that takes payments                      | payment | base/memory.test [4.1]-[5.1]                                                             | none    | todo   |
| Providers not yet tried on sandbox accounts (planned) | payment | every driver's live.test [4.1]                                                           | account | todo   |

## 60-security

### 60.1 authentication

**Scenario.** Customers sign in with tokens of the identity provider, the branches' point-of-sale terminals use API keys, the accountant's tool uses Basic, and the services call each other with client-credential tokens. The newsletter's unsubscribe link and the e-mail verification link need no sign-in: they are signed, and the verification link expires after a day.

| Feature                                                               | Repo     | Tests                                                        | Needs    | Status |
| --------------------------------------------------------------------- | -------- | ------------------------------------------------------------ | -------- | ------ |
| Several schemes, exactly one credential                               | security | base/schemes.test [11.1]                                     | none     | todo   |
| JWT verification that survives an identity provider outage            | security | jwt/auth.test [1.6]                                          | none     | todo   |
| JWT defaults that cannot be weakened                                  | security | jwt/auth.test [1.5], [1.7]                                   | none     | todo   |
| Token checks of modern OAuth                                          | security | base/token.test [10.1], [10.2]                               | none     | todo   |
| Basic and API keys for tools and partners                             | security | basic/auth.test [1.1]; api-key/auth.test [1.1]               | none     | todo   |
| Service-to-service tokens: `oidcClientCredentials`                    | http     | base/hooks.test [4.2]                                        | keycloak | todo   |
| Calls on behalf of the user: `oidcTokenExchange`                      | http     | base/hooks.test [4.4]                                        | keycloak | todo   |
| No redirects, no credentials in the address, no token to another host | http     | base/client.test [1.1.4], [1.5]                              | none     | todo   |
| Signed requests and raw answers (planned)                             | http     | –                                                            | none     | todo   |
| A `security` provider area (planned)                                  | security | –                                                            | none     | todo   |
| Passport strategies and claims mappers (planned)                      | security | –                                                            | none     | todo   |
| `@ApiKey` per route (planned)                                         | security | –                                                            | none     | todo   |
| Basic only over TLS (planned)                                         | security | –                                                            | none     | todo   |
| Signed URLs                                                           | server   | base/signed-url.test [9.1]; protect: base/protect.test [1.6] | none     | todo   |

### 60.2 authorization

**Scenario.** A branch manager sees only the orders of their branch (record rules as query filters). A mechanic may change a repair ticket but never a price (field rules). A discount above 20% needs a manager (a policy).

| Feature                                                    | Repo     | Tests                                             | Needs    | Status |
| ---------------------------------------------------------- | -------- | ------------------------------------------------- | -------- | ------ |
| Rules on any claim                                         | security | base/claims.test [9.1], [9.2]                     | none     | todo   |
| Permissions that read the same in every service of a group | security | base/permission.test [7.1]; base/facet.test [8.1] | none     | todo   |
| Named gates                                                | security | base/gates.test [12.1]                            | none     | todo   |
| Policies on the records a handler returns                  | security | base/policy.test [3.1], [3.2]                     | none     | todo   |
| Record rules as query filters                              | security | base/record-access.test [14.1], [14.2]            | postgres | todo   |
| Field access in both directions                            | security | base/field-access.test [4.1]                      | none     | todo   |
| Field rules inside nested DTOs, lists and records          | security | base/field-access.test [4.1.10]-[4.1.12]          | none     | todo   |
| Conflicting decorators fail at start                       | security | base/stereotypes.test [15.1]                      | none     | todo   |
| HTML cleaning and operator injection                       | rule     | sanitize/sanitize.test [1.1], [1.2]               | none     | todo   |
| Templates that cannot run code (security view)             | template | mustache/mustache.test [1.12], [1.13]             | none     | todo   |

### 60.3 caller

**Scenario.** Mobile apps older than version 3.2 are refused, and the checkout is rate-limited per customer. The web shop uses signed cookies, sessions and CSRF tokens. The payment provider's webhook fails closed, and the country of the address picks the shipping options.

| Feature                                                      | Repo   | Tests                                              | Needs | Status |
| ------------------------------------------------------------ | ------ | -------------------------------------------------- | ----- | ------ |
| A gateway that sends the caller under another header         | common | caller gateway/gateway.test [1.2], [1.5]           | none  | todo   |
| Who is calling, read once, available everywhere              | caller | base/caller.test [1.3], [1.4]                      | none  | todo   |
| The real client address behind proxies                       | caller | ip/ip.test [1.1], [1.5]                            | none  | todo   |
| Country, time zone and VPN flag of the address               | caller | ip/ip.test [1.2]; geo/geo.test [1.1]               | none  | todo   |
| Refusing outdated mobile apps                                | caller | app/app.test [1.3]                                 | none  | todo   |
| Where a call comes from, and refusing forbidden hosts        | caller | origin/origin.test [1.1]-[1.3]                     | none  | todo   |
| Headers in the query, but never the dangerous ones           | caller | language/language.test [1.3.1]; ip/ip.test [1.3.2] | none  | todo   |
| The caller fields from the gateway in one header             | caller | gateway/gateway.test [1.1]-[1.5]                   | none  | todo   |
| Signed cookies with secure defaults                          | caller | cookie/cookie.test [1.1]-[1.3]                     | none  | todo   |
| Sessions kept in the database, safely                        | caller | session/session.test [1.1]                         | mongo | todo   |
| CSRF tokens bound to the session                             | caller | csrf/csrf.test [1.1], [1.2]                        | none  | todo   |
| Rate limits on every transport                               | caller | limit/limit.test [1.1]                             | redis | todo   |
| Baggage only from trusted callers                            | server | base/http.test [1.10]                              | none  | todo   |
| A webhook that fails closed                                  | i18n   | webhook/webhook.test [1.2]                         | none  | todo   |
| Renewing the CSRF token after a sign-in on its own (planned) | caller | csrf/csrf.test [1.1.5] (explicit call)             | none  | todo   |
| Time limits on session and limit stores (planned)            | caller | –                                                  | redis | todo   |

### 60.4 data-protection

**Scenario.** The IBANs kept for refunds and the customers' phone numbers are encrypted at rest; the session cookie is protected too. The keys rotate every month, and old values stay readable.

| Feature                                                                          | Repo    | Tests                                                             | Needs | Status |
| -------------------------------------------------------------------------------- | ------- | ----------------------------------------------------------------- | ----- | ------ |
| Keeping a session cookie and a customer's IBAN unreadable, with keys that rotate | protect | base/protect.test [1.2]-[1.5]; entity/entity-key-store.test [2.1] | none  | todo   |
| Cookies and CSRF tokens on a key ring that rotates                               | caller  | cookie/cookie.test [1.4]; csrf/csrf.test [1.3]                    | none  | todo   |
| Encrypted fields with keys that rotate                                           | entity  | base/encrypted.test [22.1]                                        | none  | todo   |

## 70-ops

### 70.1 kubernetes-ready

**Scenario.** The shop's services run on Kubernetes. A deploy during a sale fails readiness first and drains the running checkouts. Readiness reports the payment connection, and one order is traced across catalog, orders and payment.

| Feature                                                                     | Repo      | Tests                                                | Needs         | Status |
| --------------------------------------------------------------------------- | --------- | ---------------------------------------------------- | ------------- | ------ |
| A drain that fails readiness first                                          | app       | infra/shutdown.test [3.1.1]-[3.1.3]                  | none          | todo   |
| Packages tell how long their drain takes: `shutdown.need`                   | app       | infra/shutdown.test [3.1.4]                          | none          | todo   |
| A readiness report per connection: `required`, `usedBy`, `DEGRADED`         | app       | infra/health.test [1.1]                              | none          | todo   |
| Optional connections and health without a hard dependency                   | common    | core/connections.test [46.1]                         | redis         | todo   |
| Metrics behind a token, and who the pod is: `/infra/metrics`, `/infra/info` | app       | infra/metrics.test [2.1]                             | none          | todo   |
| One span per call, with the same names in logs and traces                   | app       | otel/otel.test [1.1]-[1.3]                           | jaeger        | todo   |
| Context across services: correlation, baggage and traces                    | common    | core/propagation.test [33.1]                         | none          | todo   |
| Every route measured and reported, without code                             | server    | base/observability.test [6.1]                        | none          | todo   |
| Slow calls marked and measured                                              | http      | base/metrics.test [3.1.1]                            | none          | todo   |
| Elastic Common Schema with its index template                               | log       | ecs/ecs.test [1.1]                                   | elasticsearch | todo   |
| Endpoints and metrics without extra code (WebSocket)                        | websocket | base/metrics.test [5.1.1]                            | none          | todo   |
| Draining calls and measuring them (gRPC)                                    | grpc      | connect/infra.test [6]; connect/duration.test [13.1] | none          | todo   |
| Kubernetes times the jobs: the one job mode                                 | scheduler | k8s/k8s-cron-job.test [2.2], [2.3]                   | none          | todo   |
| The CronJob yaml from the code (planned)                                    | scheduler | k8s/k8s-cron-job.test [2.1] (part)                   | none          | todo   |
| Serving `/infra` on a port of its own (planned)                             | app       | –                                                    | none          | todo   |
| The gRPC port in Kubernetes and the gateway (planned)                       | grpc      | –                                                    | none          | todo   |
| Cost, metrics and health per connection (LLM)                               | llm       | base/metrics.test [7.1]                              | none          | todo   |

### 70.2 hub-and-hooks

**Scenario.** The operations team sees every service, pod and connection in one place. During the mail provider's outage they pause the email workers, they close the checkout routes for maintenance, and they raise the payment service's log level, all signed and audited.

| Feature                                                           | Repo      | Tests                                                            | Needs    | Status |
| ----------------------------------------------------------------- | --------- | ---------------------------------------------------------------- | -------- | ------ |
| Hooks to a central application, never in the way                  | common    | core/hook.test [36.1]-[36.4]; core/hub.test [42.1]               | none     | todo   |
| A central server that sees every service, pod and connection      | playbook  | hook/sources.test [6.1]; hook/app.test [10.1]                    | none     | todo   |
| Only the server may write commands; services may only report      | playbook  | hook/http-transport.test [4.2], [4.4]                            | none     | todo   |
| Signed commands and signed reports                                | playbook  | hook/hook-signing.test [13.1]                                    | none     | todo   |
| One contract over HTTP polls or a broker                          | playbook  | hook/http-transport.test [4.1]; hook/broker-transport.test [5.1] | none     | todo   |
| Areas plug in as modules on a plumbing that knows none            | playbook  | hook/broker-transport.test [5.1.1]                               | none     | todo   |
| Bounded memory, with every drop counted                           | playbook  | hook/registry-bounds.test [11]                                   | none     | todo   |
| Hooks over HTTP: `httpHookTransport`                              | http      | base/hooks.test [4.1]                                            | none     | todo   |
| The hook transport over a broker                                  | broker    | base/hooks.test [10.2]                                           | kafka    | todo   |
| Client call endpoints reported to the hub                         | http      | base/endpoints.test [7.1]                                        | none     | todo   |
| Endpoint reports and topic policies (broker)                      | broker    | base/hooks.test [10.4.1], [10.4.2]                               | none     | todo   |
| Queue policies and endpoint reports                               | queue     | base/hooks.test [10.2.1], [10.2.2]                               | none     | todo   |
| Channel policies and endpoint reports                             | pubsub    | base/hooks.test [10.2.1], [10.2.2]                               | none     | todo   |
| Topic policies and endpoint reports (MQTT)                        | mqtt      | base/hook.test [13.2.1], [13.2.2]                                | none     | todo   |
| Connection hooks (pub/sub)                                        | pubsub    | base/hooks.test [10.1]                                           | none     | todo   |
| Pausing readers on every pod from the hub                         | app       | hub/messaging-area.test [4.1.1]                                  | none     | todo   |
| Pausing readers from the hub on every pod (broker)                | broker    | base/hooks.test [10.4.4]                                         | none     | todo   |
| Pausing workers from the hub on every pod                         | queue     | base/hooks.test [10.2.4]-[10.2.7]                                | none     | todo   |
| Pausing subscribers from the hub, on every pod (pub/sub)          | pubsub    | base/hooks.test [10.2.4], [10.3]                                 | none     | todo   |
| Pausing subscribers from the hub, on every pod (MQTT)             | mqtt      | base/hook.test [13.2.4]                                          | none     | todo   |
| Log levels from the center, audited before applied                | app       | hub/logger-area.test [2.1]                                       | none     | todo   |
| Watched errors, folded                                            | app       | hub/error-hub.test [1.1]                                         | none     | todo   |
| Hub areas: opt-in, signed, audited                                | app       | hub/config-area.test [3.1.5], [3.1.6]                            | none     | todo   |
| A config server client that starts without its server             | app       | config-client/config-server.test [1.1]                           | none     | todo   |
| Routes turned off for maintenance from the hub                    | server    | base/maintenance.test [4.1]                                      | none     | todo   |
| Every service's documents in one place                            | doc       | base/doc.test [1.5]                                              | none     | todo   |
| Commands over a broker or a hook, aimed at one service and signed | scheduler | broker/broker-plug.test [2.2]-[2.4]                              | none     | todo   |
| Hooks and metrics for every run                                   | scheduler | base/hook.test [8.1]; base/metrics.test [6.1.1]                  | none     | todo   |
| The config server itself (planned)                                | app       | –                                                                | none     | todo   |
| Modules for entity search documents and i18n texts (planned)      | playbook  | –                                                                | none     | todo   |
| Persistence and replicas (planned)                                | playbook  | –                                                                | postgres | todo   |
| Kafka as the hook broker (planned)                                | playbook  | –                                                                | kafka    | todo   |
| Tracing the playbook services (planned)                           | playbook  | –                                                                | jaeger   | todo   |

## 80-tooling

### 80.1 cli-tour

**Scenario.** A new developer joins the bike shop's team. `leyyo dev` starts PostgreSQL, Redis and the trace dashboard, `leyyo doctor` points out what is wrong, and `leyyo migrate` and `leyyo seed` load the demo catalog. `leyyo editor` gives the editor the tasks of the release commands and the schemas of the texts and `velo.orders.StockSettings`, and ESLint marks a topic `Orders.OrderPlaced` while it is typed, offering `orders.order-placed`. In the editor, `@leyyo/cli-ts` completes `FQN.of('OutOfStockError')` in the new error class of the orders service and warns that `velo.orders.OrderDto` is defined twice; `@leyyo/server` warns that `OrdersController` does not serve `OrdersApi.cancel` yet, and its quick fix adds the method. `@leyyo/core` completes `velo.orders.OrderChannel` in the shop's context fields and warns that `ORDERS_DB_PASSWORD` is in no env file, offering to add it to `.env.example`; `@leyyo/common-i18n` warns that `OutOfStockError` has no English text yet, and its quick fix writes "Bike {{bikeId}} is out of stock" into `en.json`. `@leyyo/entity` completes `model` in a filter of the bikes' repository and offers `model` for a typed `modle`; `@leyyo/grpc` warns that the rental fleet's `RentalDto` lacks `bikeId` of its `.proto`, and its quick fix adds the field.

| Feature                                                                                                                                                                                                                                                                                                                                                                                                         | Repo     | Tests                                                                                                                                           | Needs                             | Status |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- | ------ |
| `leyyo doctor`                                                                                                                                                                                                                                                                                                                                                                                                  | cli      | base/doctor.test [7.1]                                                                                                                          | none                              | todo   |
| The static manifest and `leyyo list`                                                                                                                                                                                                                                                                                                                                                                            | cli      | manifest/manifest.test [1.1]-[1.3]; base/list.test [10.1]                                                                                       | none                              | todo   |
| `leyyo info` and `leyyo update`                                                                                                                                                                                                                                                                                                                                                                                 | cli      | base/deps.test [6.1]                                                                                                                            | none                              | todo   |
| Starting a service with its database, cache and a trace dashboard in one command (`leyyo dev`)                                                                                                                                                                                                                                                                                                                  | cli      | base/dev.test [16.1]-[16.4]                                                                                                                     | postgres, redis, aspire-dashboard | todo   |
| `leyyo run`: tasks of an application                                                                                                                                                                                                                                                                                                                                                                            | cli      | base/start-add.test [8.3], [8.1.4] (`migrate`, `seed`, `start --migrate`); runner/runner.test [1.1]                                             | none                              | todo   |
| Commands the packages bring: `openapi`, `asyncapi`, `template`                                                                                                                                                                                                                                                                                                                                                  | cli      | base/list.test [10.1.2]; doc base/doc.test [1.6]                                                                                                | none                              | todo   |
| Documents without starting the application                                                                                                                                                                                                                                                                                                                                                                      | doc      | base/doc.test [1.6]                                                                                                                             | none                              | todo   |
| Previewing a template from the command line                                                                                                                                                                                                                                                                                                                                                                     | template | base/template-cli.test [3.1]                                                                                                                    | none                              | todo   |
| `leyyo texts export` and `send`                                                                                                                                                                                                                                                                                                                                                                                 | cli      | base/text-catalogs.test [11.1], [11.2]                                                                                                          | none                              | todo   |
| Catalog files and `leyyo texts export` / `send`                                                                                                                                                                                                                                                                                                                                                                 | i18n     | base/catalog-files.test [4.1], [4.2]                                                                                                            | none                              | todo   |
| `leyyo caches`                                                                                                                                                                                                                                                                                                                                                                                                  | cli      | base/caches.test [13.3]                                                                                                                         | none                              | todo   |
| Editor support: the naming rules of `@leyyo/cli-eslint`, `@leyyo/cli-schemas` and `leyyo editor`                                                                                                                                                                                                                                                                                                                | cli      | eslint/source-rules.test [2.1]-[2.6]; base/doctor.test [7.1.9]; schemas/schemas.test [1.1]; base/editor.test [17.1]; manifest/names.test [17.1] | none                              | todo   |
| Editor support: the TypeScript plugin `@leyyo/cli-ts` (FQN completions, the `leyyo.fqn.name`, `twice` and `scope` warnings, the quick fix "add FQN" running `leyyo generate fqn`) and `leyyo editor` adding it to the tsconfig                                                                                                                                                                                  | cli      | ts/plugin.test [1.1], [1.3]; base/editor.test [17.1.5]; base/new.test [5.1.6]; manifest/names.test [17.1.5]                                     | none                              | todo   |
| Editor support of an area through `"leyyo": { "editor" }` (the contract and its loading)                                                                                                                                                                                                                                                                                                                        | cli      | ts/plugin.test [1.2]                                                                                                                            | none                              | todo   |
| Editor support of the HTTP server: a method of an `*Api` contract its `@Controller` does not serve (`leyyo.http.contract-method`, the quick fix adding the stub) and an override with another route (`leyyo.http.contract-route`)                                                                                                                                                                               | server   | base/editor.test [8.1]                                                                                                                          | none                              | todo   |
| Editor support of the context fields: the types of a `defineAslRules` schema completed, `leyyo.ctx.type` on a type nobody defines                                                                                                                                                                                                                                                                               | common   | core/editor.test [59.1]                                                                                                                         | none                              | todo   |
| Editor support of the config: `@Config` prefixes completed from the env files, `leyyo.env.missing` on a required key in neither `.env` nor `.env.example`, the fix adding it                                                                                                                                                                                                                                    | common   | core/editor.test [59.2]                                                                                                                         | none                              | todo   |
| Editor support of the texts: roots and keys of `texts.find` completed, `leyyo.i18n.error-text` on an error class without its text in `en.json`, the fix inserting it                                                                                                                                                                                                                                            | common   | i18n/editor.test [3.1], [3.2]                                                                                                                   | none                              | todo   |
| Editor support of the entities: field names completed in `@Unique({ with })`, `@Derived`, `@Exchange`, list filters, sorts, `select`, reports, `unset` and `findBy` (through relations after a dot), `leyyo.entity.field` with the fix "did you mean", `.filterable`, `.sortable`, `.unique`, `<entity FQN>:<action>` completed and checked (`.action`), `.field-rule` on a validator against its `@Field` type | entity   | base/editor.test [1.1]                                                                                                                          | none                              | todo   |
| Editor support of gRPC: a contract and its DTOs compared with the `.proto` (code first: where its test writes it; bound: the file of the generated service), `leyyo.grpc.method`, `.stream`, `.message`, `.field`, `.field-type`, `.proto`, the fixes adding or removing a field of a bound contract                                                                                                            | grpc     | base/editor.test [1.1], [2.1]                                                                                                                   | none                              | todo   |
| Editor support for templates (planned)                                                                                                                                                                                                                                                                                                                                                                          | template | –                                                                                                                                               | none                              | todo   |
| Size limits in ESLint                                                                                                                                                                                                                                                                                                                                                                                           | cli      | eslint/rules.test [1.1]-[1.3]; base/doctor.test [7.1.8]                                                                                         | none                              | todo   |
| `leyyo migrate nest` (planned)                                                                                                                                                                                                                                                                                                                                                                                  | cli      | –                                                                                                                                               | none                              | todo   |

### 80.2 codegen

**Scenario.** `leyyo generate` makes the `Accessory` entity with its routes, texts and tests. Factories build 100 demo bikes for the tests, `leyyo fill` writes the types of the fields, and `leyyo gen` writes the type records.

| Feature                                                      | Repo | Tests                                                   | Needs | Status |
| ------------------------------------------------------------ | ---- | ------------------------------------------------------- | ----- | ------ |
| `leyyo generate`: working definitions, texts and tests       | cli  | base/generate.test [4.1]                                | none  | todo   |
| Handlers of every transport generated                        | cli  | base/generate.test [4.1]; manifest/transport.test [7.1] | none  | todo   |
| `leyyo fill`                                                 | cli  | manifest/fill.test [9.1]-[9.3], [9.1.16]                | none  | todo   |
| Rules said twice: warnings of `leyyo gen` and `leyyo fill`   | cli  | manifest/gen.test [14.3.11]                             | none  | todo   |
| `leyyo gen`: type records in `types.json`                    | cli  | manifest/gen.test [14.1]-[14.5]                         | none  | todo   |
| `leyyo codemod formats`                                      | cli  | manifest/codemod.test [15.1]                            | none  | todo   |
| Suites every package and every driver passes                 | test | base/data-source-core.test; guard-chain.test            | none  | todo   |
| Fake servers and temp folders that clean up after themselves | test | base/helpers.test [8.1]-[8.5]                           | none  | todo   |
| One reset for every package                                  | test | common core/test-resets.test [37.1]                     | none  | todo   |
| Test records from factories                                  | test | base/factory.test [13.1]-[13.7]                         | none  | todo   |
| One made-up world for every test and sample: Velo            | test | velo/velo.test [1.1]-[1.6]                              | none  | todo   |
| Assets next to a bundle                                      | cli  | build/deps.test [3.3]                                   | none  | todo   |

### 80.3 cluster-release

**Scenario.** The shop's repositories (catalog, orders, workshop, rental) are one cluster: a change in the shared types is published, and every repository that uses it follows in order.

| Feature                                                       | Repo | Tests                                 | Needs     | Status |
| ------------------------------------------------------------- | ---- | ------------------------------------- | --------- | ------ |
| Many monorepos as one cluster: `cluster.yaml` and `leyyo-all` | cli  | base/cluster.test [1.1], [1.2], [1.4] | none      | todo   |
| The cascade publish                                           | cli  | base/cluster.test [1.3]               | verdaccio | todo   |
| Versions per package, with a guard in the hook                | cli  | base/local.test [3.1], [3.2]          | none      | todo   |
| A publish that proves the package loads                       | cli  | base/local.test [3.4.3]               | verdaccio | todo   |

## 90-showcase

### 90.1 commerce-platform

**Scenario.** The whole chain together: catalog, orders, workshop, rental, search, reports, events and the hub. A customer buys a bike online, picks it up at a branch, and books its first free service in the workshop.

Several services built on every tier: a catalog, orders, search, reports, events and a hub. It
replaces the `orders` example of leyyo/playbook-mono as the place where the areas meet.

| Feature                                                 | Repo     | Tests                                                     | Needs           | Status |
| ------------------------------------------------------- | -------- | --------------------------------------------------------- | --------------- | ------ |
| Entities of another service as relation targets         | entity   | base/relations.test [15.8]; http/api.test [1.4]           | none            | todo   |
| Search fed from the outbox                              | entity   | base/search.test [14.3], [14.5]                           | none (meili)    | todo   |
| A ClickHouse replica for reports and BI                 | entity   | clickhouse/clickhouse.test [3.1], [3.2]                   | clickhouse      | todo   |
| Record rules as query conditions (entity)               | entity   | security/entity.test [1.1]; base/query-filter.test [18.1] | none            | todo   |
| Ten stores behind one entity layer, with a shared suite | entity   | base/memory-store.test [14]; postgres [2]; mongodb [2]    | postgres, mongo | todo   |
| Pairs and search on any ORM                             | orm      | base/listing.test [4.1]-[4.3]                             | none            | todo   |
| The same authentication on every transport              | security | jwt/auth.test [1.4.8]-[1.4.10]                            | none            | todo   |
| One schema per service, no federation                   | graphql  | http/graphql-http.test [2.1.1], [2.1.7]                   | none            | todo   |
| Operating schedulers of every service from one panel    | playbook | hook/scheduler.test [7.1]-[7.3]                           | none            | todo   |
| The orders example shows DI and the test kit            | playbook | orders/app.test [1.1]-[1.3]; orders/fake-store.test [4.1] | none            | todo   |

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
