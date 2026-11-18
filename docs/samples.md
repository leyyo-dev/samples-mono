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

## Tiers and samples

| Tier | Sample | Shows |
| --- | --- | --- |
| 00-start | 00.1 first-service | `npm create leyyo`, one route, a DTO, an error, a test |
| 10-core | 10.1 decorators | the registry, decorator rules, parametric bases, FQNs, stereotypes |
| | 10.2 types-and-dtos | type expressions, generics, enums, interfaces as DTOs, rules on types |
| | 10.3 rules-and-pipes | validators, pipes, asserts, zod, formats |
| | 10.4 errors | error classes, developer errors, error texts |
| | 10.5 di-and-lifecycle | DI, call scope, overrides, lifecycle, units, tasks |
| | 10.6 config | config sections, secrets, presets, settings, live changes |
| | 10.7 context-and-language | the call context, the caller's language, texts, the text client |
| | 10.8 logs | masking, levels, writers, ECS |
| | 10.9 utilities | util-mono, text-mono |
| | 10.10 templates | template-mono |
| 20-http | 20.1 server-providers | one app on every provider, functions, static files, pages |
| | 20.2 contract-and-remote | `@HttpApi`, `@Remote`, errors revived, versions, lists |
| | 20.3 http-client | the client over six libraries, limits, retries, tokens |
| | 20.4 streams-and-uploads | NDJSON, SSE, uploads, downloads, redirects |
| | 20.5 api-docs | OpenAPI, AsyncAPI, viewers |
| | 20.6 bulk | `POST /bulk` |
| 30-realtime | 30.1 websocket-chat | ws and Socket.IO, auth, rooms across pods |
| | 30.2 grpc-service | proto-first and code-first, gRPC-Web, streams |
| | 30.3 graphql-api | resolvers, batch fields, limits, subscriptions |
| 40-messaging | 40.1 broker-events | brokers, retries, DLQ, broadcast groups |
| | 40.2 job-queue | queues, pg-boss features, tenants |
| | 40.3 pubsub-signals | pub/sub on Redis, NATS, PostgreSQL |
| | 40.4 mqtt-devices | MQTT, the broker in process, devices |
| | 40.5 cqrs-commands | commands over a queue or HTTP |
| | 40.6 scheduler | jobs across pods, remote control |
| | 40.7 saga | a process over several services with compensations |
| 50-data | 50.1 sql | the SQL drivers, knex, Kysely |
| | 50.2 orm-adapters | Prisma, TypeORM, Mongoose, MikroORM, Drizzle, Sequelize |
| | 50.3 newsql | CockroachDB, YugabyteDB, TiDB, Spanner |
| | 50.4 document-stores | Couchbase, MongoDB, Firestore, DynamoDB, Cosmos DB |
| | 50.5 entity-catalog | the entity layer |
| | 50.6 cache | cache, cache-aside |
| | 50.7 bucket-files | object storage |
| | 50.8 search | search engines |
| | 50.9 vectors-and-llm | vector stores, LLMs, RAG |
| | 50.10 analytics | columnar and time series |
| | 50.11 graph | graph databases |
| | 50.12 wide-column | wide-column databases |
| | 50.13 legacy-integration | SFTP, SSH, FTP, LDAP, SOAP, IMAP |
| 60-security | 60.1 authentication | schemes, JWT, API keys, Basic |
| | 60.2 authorization | permissions, policies, record and field access |
| | 60.3 caller | IP, geo, app version, origin, cookies, sessions, CSRF, limits |
| | 60.4 data-protection | protectors by purpose, a key ring that rotates, encrypted cookies and fields |
| 70-ops | 70.1 kubernetes-ready | infra routes, drain, readiness, metrics, traces |
| | 70.2 hub-and-hooks | the hook server, hub areas, remote control |
| 80-tooling | 80.1 cli-tour | the commands of `leyyo` |
| | 80.2 codegen | `generate`, `fill`, `gen`, codemods |
| | 80.3 cluster-release | clusters of repositories, versions, publish |
| 90-showcase | 90.1 commerce-platform | several services: catalog, orders, search, reports, events, hub |

## 00-start

### 00.1 first-service

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| `leyyo new` and `npm create leyyo` | cli | base/new.test [5.1]; create-leyyo [1.1] | none | todo |
| `leyyo add` and `leyyo start` | cli | base/start-add.test [8.1], [8.2] | none | todo |
| An application template for `leyyo new` (planned) | cli | – | none | todo |
| Output is a whitelist | common | core/handler.test [10.2]; core/dto.test [12.2] | none | todo |
| Errors as classes with params, causes and a public face | common | core/errors.test [2.1]-[2.4] | none | todo |
| A test application from the test's own values | test | base/test-kit.test [1.1], [1.3] | none | todo |
| A handler called through the whole pipeline, without a server | test | base/test-kit.test [1.1] | none | todo |
| Errors asserted by their class | test | base/test-kit.test [1.2] | none | todo |
| Tests that answer requests without a network | server | base/http.test [1.4] | none | todo |
| Tests without the network (HTTP client) | http | base/memory.test [5.1] | none | todo |
| A memory model and a shared suite (LLM) | llm | base/memory.test [6] | none | todo |

## 10-core

### 10.1 decorators

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Standard decorators, no `reflect-metadata` | common | core/registry.test [1.4], [1.5] | none | todo |
| Decorators that check where they are put | common | core/registry.test [1.7]; core/setup.test [17.1] | none | todo |
| Parametric base classes and decorator presets | common | core/rule.test [25.1], [25.2] | none | todo |
| Names and roles every tool can read: FQNs and stereotypes | common | core/stereotype.test [32.1]-[32.3] | none | todo |
| One copy of each package per process | common | core/package-guard.test [24.1] | none | todo |

### 10.2 types-and-dtos

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Formats instead of the built-ins `text` and `integer` | common | core/format.test [52.1]-[52.3] | none | todo |
| Type expressions checked at every level | common | core/types.test [5.1]-[5.4] | none | todo |
| Enums and literals known by name | common | core/types.test [5.5] | none | todo |
| Interfaces and type aliases as DTOs | common | core/infer.test [53.5], [53.8], [53.11], [53.12] | none | todo |
| Unions picked by a field or a key | common | core/variants.test [54.1]-[54.8] | none | todo |
| Rules written on the type: format types and tags | common | core/infer.test [53.1], [53.2] | none | todo |
| Rules written as TypeScript types | rule | types/types.test [3.1]-[3.4] | none | todo |
| Input that cannot hurt the service: unknown fields and size limits | common | core/infer.test [53.7]; core/types.test [5.8] | none | todo |
| One rule pipeline for input, output and logs | common | core/pipeline.test [9.2]-[9.4] | none | todo |
| Checks compiled into one function (planned) | common | – | none | todo |

### 10.3 rules-and-pipes

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| One rule that checks, documents and gives samples | rule | validator/validator.test [1.10], [1.12] | none | todo |
| Pipes that run at a fixed stage and never change their input | rule | pipe/pipe.test [2.1], [2.8] | none | todo |
| Rules on the items, keys and values of a collection | rule | validator/validator.test [1.5]; pipe/pipe.test [2.4] | none | todo |
| Rules on the whole object | rule | validator/validator.test [1.15] | none | todo |
| Dates relative to now and by their parts | rule | validator/validator.test [1.6] | none | todo |
| Wrong options fail where the rule is used | rule | validator/validator.test [1.8]; base/rule.test [6.2] | none | todo |
| Violations that are errors with a name, never with the value | rule | zod/zod.test [3.2.2]; validator/validator.test [1.11] | none | todo |
| zod as one copy, with Leyyo's errors | rule | zod/zod.test [3.2]-[3.4] | none | todo |
| Chained asserts in code, with the DTO pipeline | rule | assert/assert.test [5.1]-[5.6] | none | todo |
| Format values made in code | rule | validator/validator.test [1.14]; format/format.test [4.12] | none | todo |
| Rule options read from config | common | core/pipeline.test [9.8] | none | todo |
| New format types and country packages (planned) | rule | – | none | todo |
| Any Standard Schema library as a rule (planned) | rule | – | none | todo |

### 10.4 errors

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Developer errors that guide | common | core/developer-guide.test [40.1] | none | todo |
| Problems only a developer can fix, in `.TODO.md` | common | core/developer-todos.test [58.1] | none | todo |
| Developer warnings that can be silenced on purpose (planned) | common | core/developer-warning.test [45.1] | none | todo |
| One error body, filters, and RFC 9457 when asked | server | base/error-filters.test [3.1]-[3.3] | none | todo |
| Deciding what an error becomes | util | enveloper/enveloper.test [1.1]-[1.5] | none | todo |

### 10.5 di-and-lifecycle

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Dependency injection without string tokens or `forwardRef` | common | core/di.test [6.1]-[6.3] | none | todo |
| A call scope that does not spread | common | core/call-scope.test [38.1]-[38.3] | none | todo |
| Replacing or copying a library class | common | core/override.test [26.1]; core/di.test [6.5.1] | none | todo |
| A lifecycle with draining, ordered hooks and time limits | common | core/lifecycle.test [7.1]-[7.3] | none | todo |
| Lazy units found by name | common | core/catalog.test [8.1], [8.2] | none | todo |
| One middleware model on every transport | common | core/handler.test [10.3.1], [10.3.6] | none | todo |
| Time limits on every call | common | core/handler.test [10.3.4], [10.3.5] | none | todo |
| Tasks that run with the application's config | common | core/tasks.test [47.1] | none | todo |
| Wrapping any method of a service in order | common | core/method-interceptor.test [57.1] | none | todo |
| Caching on methods: `@Cacheable` (planned) | common | – | redis | todo |
| Connections by DI token (planned) | mqtt | – | none | todo |

### 10.6 config

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Company-wide config values in code: `config.preset` | common | core/config.test [13.5.1] | none | todo |
| Config sections as typed classes | common | core/config.test [13.1]; core/config-paths.test [19.1] | none | todo |
| Secrets in config | common | core/settings-secret.test [31.1] | none | todo |
| Driver config: aliases, fallbacks and sections read on demand | common | core/config-alias.test [34.1]-[34.4] | none | todo |
| Settings next to config, and listeners of changes | common | core/settings.test [30.1]-[30.3] | none | todo |
| Config changes while running, with rollback | app | config/config-changes.test [1.1], [1.2] | none | todo |

### 10.7 context-and-language

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| A context in every call, with typed fields | common | core/asl.test [20.1], [20.4] | none | todo |
| The call's language on every transport, for errors and values | common | core/language.test [28.1], [28.2] | none | todo |
| The caller's language for the whole call | caller | language/language.test [1.1]-[1.4] | none | todo |
| Texts in layers, from files to a text server | common | i18n/texts.test [1.1], [1.2], [1.5] | none | todo |
| Texts that change after a deploy: the text client | i18n | client/client.test [1.1], [1.2] | none | todo |
| Two source modes: `server` and `app` | i18n | client/client.test [1.3] | none | todo |
| Server texts in the error texts and `texts.find` | i18n | client/client.test [1.5] | none | todo |
| Variations of the application | i18n | client/client.test [1.2.1]; webhook/webhook.test [1.1.1] | none | todo |
| Languages: editable, publishable, default, aliases | i18n | client/client.test [1.4]; base/model.test [2.1] | none | todo |
| Locales: BCP 47, custom `-x-` locales and the fallback chain | i18n | locale/locales.test [1.1]-[1.5] | none | todo |
| Plural texts (planned) | i18n | – | none | todo |

### 10.8 logs

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Logs that mask personal data everywhere | common | core/log.test [14.1.3], [14.1.6] | none | todo |
| Levels per logger name, changed while running | log | levels/levels.test [1.1] | none | todo |
| Shorter stacks in log lines | log | stack/stack.test [1.1] | none | todo |
| Writers that neither crash nor fill the memory | log | stdout/stdout.test [1.1] | none | todo |
| pino's speed without pino's logger | log | pino/pino.test [1.1] | none | todo |

### 10.9 utilities

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Masked ids: sequence numbers that cannot be counted | util | cloak/cloak.test [1.2], [1.4] | none | todo |
| One retry for the whole platform | util | retry/retry.test [1.1]-[1.5] | none | todo |
| Retries and circuit breakers on service methods: `@Retryable`, `@CircuitBreaker` | util | retry/retry.test [1.6]; circuit/circuit.test [1.1], [1.2] | none | todo |
| Dates in UTC, whatever the process's time zone | util | date/date.test [1.2], [1.6] | none | todo |
| Utility types for the backend and the front end | util | types/types.test [1.1]-[1.5] | none | todo |
| Items compared by their key | util | collection/collection.test [1.1], [1.5] | none | todo |
| Slugs that read right in Turkish and with currency signs | text | slug/slug.test [1.1], [1.3] | none | todo |
| Text cases as one type with names and aliases | text | case/case.test [1.1], [1.6] | none | todo |
| Libraries wrapped once, never installed by the application | text | case/case.test [1.5]; slug/slug.test [1.4] | none | todo |

### 10.10 templates

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Templates that speak the caller's language | template | mustache/mustache.test [1.3], [1.4] | none | todo |
| Template data checked when the code compiles | template | base/template.test [2.5.1] | none | todo |
| Templates that cannot run code or grow without end | template | mustache/mustache.test [1.9], [1.12] | none | todo |
| The application's own values in every template | template | base/template.test [2.4]; sources/sources.test [1.1] | none | todo |
| More engines (planned) | template | – | none | todo |

## 20-http

### 20.1 server-providers

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| The same application on Express, Fastify, `node:http` and functions | server | express, fastify, aws suites [1.1] | none | todo |
| A server without a framework: `@leyyo/server-node` | server | node/node.test [1.1] | none | todo |
| Lambda, Azure Functions and Cloud Run functions without an adapter | server | aws, azure, gcp handler.test [2.1] | none (deploy: account) | todo |
| Paths that cannot slip past a gateway rule | server | base/http.test [1.22], [1.11] | none | todo |
| Static files served by Leyyo, on functions too | server | base/http.test [1.20] | none | todo |
| Pages from templates, with error pages by name | server | render/render.test [1.1]-[1.4] | none | todo |
| Routes matched by specificity on every provider (planned) | server | – | none | todo |
| Route checks at startup (planned) | server | base/http.test [1.2.7] (part) | none | todo |
| Route style warnings and legacy APIs (planned) | server | – | none | todo |
| More providers (planned) | server | – | none | todo |
| Every platform by its name: the platform catalog (planned) | server | – | none | todo |
| A fetch provider under the function platforms (planned) | server | – | none | todo |

### 20.2 contract-and-remote

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| One HTTP contract for the server and the client | common | http/contract.test [1.1] | none | todo |
| One input DTO with a source per field | common | http/contract.test [1.2], [1.4] | none | todo |
| Lists with paging and filters by contract | common | http/list-filter.test [3.1] | none | todo |
| API versions in the media type | common | http/contract.test [1.6] | none | todo |
| Generic DTOs from input to OpenAPI | common | core/dto.test [12.5]; doc base/doc.test [1.2.4] | none | todo |
| Errors revived across services by class | common | core/error-def.test [3.3], [3.7] | none | todo |
| Errors from another service come back as their classes | http | suite [1.3]; base/client.test [1.9.1] | none | todo |
| Calling a service through its contract: `@Remote` | http | base/remote.test [2.1], [2.2], [2.4] | none | todo |
| Event streams that reconnect, typed | http | base/remote.test [2.3] | none | todo |
| The HTTP contract tested from both ends, in memory | test | base/integration.test [3.1] | none | todo |
| Precognition: validate without running the handler (planned) | rule | – | none | todo |

### 20.3 http-client

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| One HTTP client over six libraries | http | axios, fetch suites [1.1]; base/clients.test [6.1] | none | todo |
| The same time and size limits with every library | http | suite [1.7]; base/client.test [1.7], [1.8] | none | todo |
| The call's context on every outgoing request | http | base/client.test [1.3], [1.4.2] | none | todo |
| Retries that are safe by default | http | base/client.test [1.6] | none | todo |
| A circuit breaker on a client or a `@Remote` | http | base/client.test [1.6.9] | none | todo |
| Request hooks as middleware (planned) | http | – | none | todo |

### 20.4 streams-and-uploads

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Streams with back pressure: NDJSON and server-sent events | server | suite [1.1.10], [1.1.11]; base/http.test [1.17] | none | todo |
| Bodies and uploads within limits, refused cleanly | server | base/http.test [1.21], [1.2.5] | none | todo |
| Timeouts against slow clients, and a shutdown that drains | server | suite [1.1.35]; base/http.test [1.27] | none | todo |
| Redirects that never lead away, and downloads | server | base/http.test [1.19], [1.13] | none | todo |
| An abort signal when the client goes away (planned) | server | suite [1.1.12] (part) | none | todo |

### 20.5 api-docs

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| The document from what the server already runs | doc | openapi/openapi.test [1.1]; base/doc.test [1.2] | none | todo |
| Error answers from `@Throws` | doc | openapi/openapi.test [1.1.5] | none | todo |
| Separate schemas for the request and the answer | doc | openapi/openapi.test [1.1.7] | none | todo |
| Samples that are stable and pass the rules | doc | base/doc.test [1.7] | none | todo |
| API versions in the media type (document) | doc | openapi/openapi.test [1.1.11] | none | todo |
| Event streams in the document | doc | openapi/openapi.test [1.1.8] | none | todo |
| AsyncAPI from the senders and readers | doc | asyncapi/asyncapi.test [1.1], [1.4] | none | todo |
| Served only where it is safe | doc | openapi/openapi.test [1.2.4] | none | todo |
| Viewers from the package, with no inline script | doc | swagger-ui [1.1]; asyncapi-ui [1.1] | none | todo |
| Personal data and secrets marked in the schema | doc | base/doc.test [1.2.2], [1.7.6] | none | todo |

### 20.6 bulk

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Bulk requests through the real routes | app | bulk/bulk.test [1.1] | none | todo |
| `Content-Language` on every transport | i18n | http/package.test [1.2] | none | todo |

## 30-realtime

### 30.1 websocket-chat

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| WebSocket on the HTTP port, on every server provider | websocket | ws/ws-lib.test [1.1]; base/ws.test [2.1] | none | todo |
| The same handlers on ws and on Socket.IO | websocket | socketio/socket-io.test [1.1] | none | todo |
| Messages through the same pipeline as HTTP | websocket | ws/ws-lib.test [1.1.3], [1.1.8] | none | todo |
| Authentication after the upgrade, never in the URL | websocket | ws/auth.test [4.1.1]-[4.1.3] | none | todo |
| Connections that close when the token expires | websocket | ws/auth.test [4.1.4] | none | todo |
| Rooms and broadcasts across pods | websocket | pubsub/relay.test [2.1.1]-[2.1.4] | redis | todo |
| A relay that browsers can trust | websocket | pubsub/relay.test [2.1.5], [2.2] | redis | todo |
| Limits a slow or noisy client cannot break | websocket | ws/security.test [3.1], [3.3.1] | none | todo |
| Contexts per connection and per message | websocket | ws/ws-lib.test [1.1.9]; base/relay.test [4.2.1] | none | todo |
| Shutdown that drains sockets | websocket | base/ws.test [2.3] | none | todo |
| WebSocket APIs of API Gateway (planned) | websocket | – | account | todo |
| Socket.IO long polling (planned) | websocket | – | none | todo |
| A message contract shared with front ends (planned) | websocket | – | none | todo |

### 30.2 grpc-service

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| gRPC handlers on the same model as HTTP | grpc | connect/connect.test [3.1.1], [3.1.4] | none | todo |
| Two gRPC libraries behind one API, tested against each other | grpc | connect/connect-server.test [5.1]; grpcjs [2.1] | none | todo |
| Code first: the `.proto` written from DTOs | grpc | connect/contract.test [10.1], [10.4.1] | none | todo |
| gRPC from code or from a `.proto` (generate) | cli | base/generate.test [4.1.29]-[4.1.31] | none | todo |
| Requests checked against protovalidate rules | grpc | connect/validation.test [11] | none | todo |
| Errors as `google.rpc.Status`, revived by class on the client | grpc | base/status.test [15.1]-[15.3] | none | todo |
| Deadlines and cancels that reach the calls below | grpc | base/client.test [16.1.2]; grpcjs [2.3.1] | none | todo |
| Streams in the call's context, with back pressure | grpc | connect/each.test [12] | none | todo |
| Correlation and context fields across services, untrusted by default | grpc | grpcjs/grpc-js.test [2.5.1] | none | todo |
| gRPC-Web for browsers on the HTTP port | grpc | web/grpc-web.test [1.2], [1.3] | none | todo |
| Health and reflection, built in | grpc | connect/reflection.test [9]; connect/infra.test [6] | none | todo |
| A pool of typed clients, also by contract | grpc | connect/bound.test [14.1] | none | todo |

### 30.3 graphql-api

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Resolvers on the same DTOs, rules and middleware as REST | graphql | base/graphql-engine.test [6.1.1]; base/resolver.test [4.1] | none | todo |
| Schema names that never fail the build, generics included | graphql | base/schema-builder.test [5.2] | none | todo |
| The rules of a field written in the schema | graphql | base/schema-builder.test [5.6] | none | todo |
| Batch fields instead of DataLoader | graphql | base/graphql-engine.test [6.1.12], [6.1.16] | none | todo |
| Hidden fields answer `null` | graphql | base/graphql-engine.test [6.11] | none | todo |
| Middleware once per operation, `@Public` only when everything is public | graphql | base/graphql-engine.test [6.1.5]-[6.1.7] | none | todo |
| Limits on depth, fields, tokens and introspection | graphql | base/graphql-engine.test [6.3] | none | todo |
| Errors by class, partial results and texts in the caller's language | graphql | http/graphql-http.test [2.8], [2.9] | none | todo |
| Kebab-case values as GraphQL enums | graphql | base/graphql-enum.test [2.1], [2.2] | none | todo |
| GraphQL over HTTP on any server provider | graphql | http/graphql-http.test [2.1], [2.7] | none | todo |
| `@defer` and `@stream` | graphql | http/graphql-http.test [2.5.1]; ws/graphql-ws.test [2.2.1] | none | todo |
| Subscriptions on the HTTP port, with credentials and limits | graphql | ws/graphql-ws.test [2.1], [2.3], [2.6] | none | todo |
| The SDL as a file (planned) | graphql | – | none | todo |
| An Angular GraphQL client with the enum translation (planned) | graphql | – | none | todo |

## 40-messaging

### 40.1 broker-events

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| One API over six brokers | broker | base/memory.test [2.1]; kafka, rabbitmq suites [2.1] | kafka, rabbitmq | todo |
| The same retries and dead letters on every broker | broker | base/retry.test [8.1]; base/replay.test [13] | kafka | todo |
| Handler timeout, abort signal and grace | broker | base/consumers.test [14.2.1], [14.4] | none | todo |
| Correlation, data version and baggage in headers | broker | base/events.test [5.3] | none | todo |
| Broadcast groups, one per pod | broker | suite [2.1.2], [2.3.2] | kafka | todo |
| Listeners and producers through the handler pipeline | broker | base/events.test [5.1], [5.2] | none | todo |
| Optional brokers | broker | base/health.test [7.1.3], [7.2.1] | none | todo |
| Stop running handlers on shutdown (planned) | broker | – | none | todo |
| Live changes over a broker or webhooks (texts) | i18n | broker/broker.test [1.1]; webhook/webhook.test [1.1] | none | todo |
| CloudEvents from event triggers (planned) | server | – | account | todo |

### 40.2 job-queue

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Job queues on PostgreSQL, Redis or SQS behind one API | queue | pgboss, bullmq, aws suites [2.1] | postgres, redis | todo |
| BullMQ's features on pg-boss too | queue | pgboss/pgboss.test [2.4]-[2.11] | postgres | todo |
| Concurrency per tenant on pg-boss | queue | pgboss/pgboss.test [2.7.1] | postgres | todo |
| Capability flags instead of silent no-ops | queue | base/queue.test [5.5.2] | none | todo |
| Job timeout, abort signal and grace | queue | base/queue.test [5.7], [5.8], [5.10.1] | none | todo |
| Correlation and data version on every job | queue | base/queue.test [5.6], [5.9] | none | todo |
| Workers and dispatchers through the handler pipeline | queue | base/decorators.test [7.1], [7.2] | none | todo |
| Optional queue connections | queue | base/health.test [8.1.3], [8.2.1] | none | todo |
| Stop running jobs on shutdown (planned) | queue | – | none | todo |

### 40.3 pubsub-signals

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Signals every pod must see, on Redis, NATS or PostgreSQL | pubsub | redis, nats, postgres suites [2.1] | redis | todo |
| Pub/sub on PostgreSQL, for services without Redis | pubsub | postgres/postgres.test [2], [4.1] | postgres | todo |
| Sharing the connection of the cache or the database | pubsub | redis/setup.test [3.4]; postgres/setup.test [3.4] | redis | todo |
| Correlation id, data version and baggage in headers | pubsub | base/base.test [5.3], [5.8] | none | todo |
| A time limit for every handler, with an abort signal | pubsub | base/base.test [5.7] | none | todo |
| Bounded memory: pending messages and channel markers | pubsub | base/base.test [5.5], [5.9] | none | todo |
| Every call has a ceiling | pubsub | base/health.test [8.4] | none | todo |
| Optional connections | pubsub | base/health.test [8.1.3] | none | todo |
| A memory pub/sub and the shared suite for tests | pubsub | base/memory.test [2]; base/contract.test [11] | none | todo |

### 40.4 mqtt-devices

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Acknowledged once the handler ran | mqtt | js/setup.test [4.2.2]; js/server.test [3.1] | none | todo |
| Persistent sessions survive a deploy | mqtt | base/session.test [14.1] | none | todo |
| A broker inside the process | mqtt | aedes/aedes.test [2.1]; base/broker.test [10.1] | none | todo |
| AWS IoT Core with X.509, SigV4 and custom authorizers | mqtt | aws/setup.test [3]; aws/server.test [2] | account | todo |
| Messages from devices are not trusted | mqtt | base/mqtt.test [5.4], [5.7.1] | none | todo |
| Topic templates for publishers | mqtt | base/topic.test [9.1.4]; base/decorators.test [7.2] | none | todo |
| Correlation id and data version as MQTT 5 user properties | mqtt | base/mqtt.test [5.3] | none | todo |
| A time limit for every handler, and a bounded backlog | mqtt | base/mqtt.test [5.6], [5.9] | none | todo |
| Optional connections | mqtt | base/health.test [8.1.3] | none | todo |
| Connection hooks, a memory server and the shared suite | mqtt | base/hook.test [13.1]; base/memory.test [2] | none | todo |
| Broker over WebSocket (planned) | mqtt | – | none | todo |
| Broker clustering on Redis (planned) | mqtt | – | redis | todo |

### 40.5 cqrs-commands

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Every command is validated, logged, counted, traced and run in a transaction | cqrs | base/cqrs.test [1.1], [1.4.1] | none | todo |
| Missing handlers fail the start, not the first call | cqrs | base/cqrs.test [1.3] | none | todo |
| One call wherever the handler is: routes to transports | cqrs | base/routing.test [4.1] | none | todo |
| Commands through a job queue, with a check of who sent them | cqrs | queue/queue.test [1.1.1]-[1.1.7] | postgres | todo |
| Commands and queries over HTTP, never open | cqrs | http/http.test [1.1], [1.2] | none | todo |
| The data version of a queued command reaches the handler | cqrs | queue/queue.test [1.1.6] | none | todo |
| No failed jobs while the service starts or stops | cqrs | queue/lifecycle.test [3.1.1] | postgres | todo |
| Waiting for a queued command's result (planned) | cqrs | – | postgres | todo |

### 40.6 scheduler

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| One run per scheduled time across pods | scheduler | base/scheduler.test [1.4.1], [1.4.2]; sql/sql-store.test | postgres | todo |
| A job that must not overlap, across pods | scheduler | base/scheduler.test [1.4.3] | postgres | todo |
| History, progress and errors of each run | scheduler | base/scheduler.test [1.1.1], [1.2] | none | todo |
| Taking over a dead pod's run and resuming where it stopped | scheduler | base/scheduler.test [1.7] | postgres | todo |
| A time missed while no pod ran | scheduler | base/scheduler.test [1.8] | postgres | todo |
| Timeout, cancel, manual runs with a payload, dry runs | scheduler | base/scheduler.test [1.3]; base/commands.test [9.3] | none | todo |
| Pausing, switching off and stopping jobs from outside | scheduler | base/commands.test [9.2], [9.4] | none | todo |
| Remote control over HTTP, never open, with a live feed | scheduler | http/http-plug.test [2.1]-[2.6] | none | todo |
| Testing a job without waiting for its time | scheduler | base/scheduler.test [1.8.4] | none | todo |

### 40.7 saga

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Placing an order over stock, payment and shipping: a saga | saga | base/saga.test [2.1]-[2.5] | none | todo |

## 50-data

### 50.1 sql

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| One error class set for five databases | sql | postgres, mysql [3.1]; suite [n.2] | none (sqlite) | todo |
| Named connections with one setup for every database | sql | base/database.test [3.1]-[3.5] | none (sqlite) | todo |
| Statements in the database's own dialect, the client for the rest | sql | base/database.test [3.4], [3.8] | postgres | todo |
| Timeouts that stop waiting forever, and stop the server too | sql | postgres [3.2], [6.3]; mysql [6.1] | postgres | todo |
| knex and Kysely on the same connection | sql | knex/knex.test [2.1], [2.6]; kysely [2.1] | none (sqlite) | todo |
| Transactions on service methods: `@Transactional` | sql | sqlite/sqlite.test [3.1.6], [3.4] | none (sqlite) | todo |
| Migrations and seeds: `@leyyo/sql-migrate` | sql | migrate/migrate.test [2.1]-[2.5]; migrate/postgres.test [3.1.1] | none (sqlite); postgres for the lock | todo |
| A shared suite every driver passes | sql | sqlite/sqlite.test [2] | none | todo |
| Health, metrics and lifecycle hooks of every connection | sql | base/health.test [5.1]; base/metrics.test [6.1] | none | todo |

### 50.2 orm-adapters

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Keep your ORM when you move to Leyyo | orm | prisma/prisma.test [2.1]; base/pool.test [2.1] | none (sqlite) | todo |
| One `@Field` class drives the schemas of five ORMs | orm | typeorm [2.1]; mongoose [2.1]; drizzle/tables.test [3.1] | none (sqlite) | todo |
| One connection pool shared with the Leyyo driver | orm | prisma [2.2.2]; mikroorm [2.3.1] | postgres | todo |
| ORM errors as Leyyo error classes | orm | base/errors.test [8.1] | none (sqlite) | todo |
| Health, optional connections and metrics | orm | base/pool.test [2.1.8]; base/metrics.test [6.1] | none | todo |
| MikroORM on SQL Server metrics and Oracle (planned) | orm | – | mssql | todo |

### 50.3 newsql

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| A distributed SQL database is just another SQL connection | newsql | cockroachdb [3.1], [3.3]; spanner [3.1] | cockroachdb | todo |
| Conflicts that ask for a retry, and outcomes that must not be retried | newsql | cockroachdb [3.4]; yugabytedb [3.4] | cockroachdb | todo |
| A busy cluster is not a down cluster | newsql | base/errors.test [6.1]; tidb [3.2] | cockroachdb | todo |
| Timeouts that stop the work on the server, schema changes included | newsql | cockroachdb [3.7]; spanner [3.3.4] | cockroachdb | todo |
| Spanner's other dialect and features (planned) | newsql | – | spanner-emulator | todo |

### 50.4 document-stores

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Five document stores behind one API | document | base/memory.test [2.1]-[2.4]; couchbase, mongodb [2] | none (couchbase, mongo) | todo |
| One query AST, run natively, the rest over a bounded scan | document | base/narrow.test [7.5] | none | todo |
| Transactions on stores without interactive transactions | document | base/buffered.test [8.1] | none | todo |
| Cosmos DB: one container, transactions inside a partition | document | cosmos/cosmos.test [2.6]; cosmos/sql.test [4.1] | cosmos-emulator | todo |
| Busy is not down: one set of error classes | document | base/errors.test [14.1] | none | todo |
| Timeouts that stop the server side too | document | mongodb/limits.test [7.1]; dynamodb/timeout.test [5.1] | mongo | todo |
| Regular expressions from users, checked | document | base/pattern.test [12.1] | none | todo |
| Unique and list indexes where the store has them | document | couchbase [2.6]; mongodb/setup.test [3.1] | mongo | todo |
| A memory store and a shared suite for every driver | document | base/memory.test [2] | none | todo |
| Health, metrics and optional stores | document | base/metrics.test [9.1]; base/hooks.test [10.1] | none | todo |
| DynamoDB queries through indexes (planned) | document | – | dynamodb-local | todo |

### 50.5 entity-catalog

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| One definition drives every shape: view, pair, portion | entity | base/meta.test [1.1]; base/repo.test [2.5] | none | todo |
| A pair looks the same for every entity | entity | base/pair.test [4.1], [4.2] | none | todo |
| Relations embedded as portions: reads without joins | entity | base/example.test [5.1], [5.2] | none | todo |
| Historical or current, per edge, kept up to date by resumable jobs | entity | base/worker.test [8.1]; base/feeds.test [20.1] | none | todo |
| What a deleted source does: keep, mark, cascade | entity | base/worker.test [8.2], [8.3] | none | todo |
| Related values going in and out | entity | base/relations.test [15.2], [15.3] | none | todo |
| One read per target entity: batches, request memo, pair caches | entity | base/relations.test [15.4], [15.7] | none | todo |
| Polymorphic relations | entity | base/relations.test [15.1.2]-[15.1.4] | none | todo |
| Multi-tenancy that fails closed | entity | base/repo.test [2.2]; base/isolation-keys.test [19.2] | none | todo |
| Keys that start with the isolation, for Cosmos DB partitions | entity | base/isolation-keys.test [19.1] | cosmos-emulator | todo |
| Trash as an operation, with recover and purge | entity | base/repo.test [2.6]; base/portions.test [12.3] | none | todo |
| Unique fields on every store | entity | base/repo.test [2.3]; base/unique.test | none | todo |
| System fields, optimistic lock and fields a write may not change | entity | base/repo.test [2.12], [2.14] | none | todo |
| Validation inside the repository | entity | base/repo.test [2.16] | none | todo |
| Derived fields, date parts and exchange amounts | entity | base/portions.test [12.1], [12.2] | none | todo |
| Translated record fields and texts by FQN | entity | base/labels.test [9.3]; base/pair.test [4.2] | none | todo |
| Lazy schema upgrades, then in the background | entity | base/upgrade.test [11.1] | none | todo |
| An index plan from the entity | entity | base/entity-schema.test [17.1]-[17.4] | postgres | todo |
| A transactional outbox | entity | base/outbox.test [6.1]-[6.4] | none | todo |
| Workers that are safe to run twice | entity | base/worker.test [8.6] | none | todo |
| Cache-aside with negative cache, single flight and a revision guard | entity | base/repo.test [2.13], [2.21], [2.24] | redis | todo |
| Filters from callers, checked; reports in YAML | entity | base/repo.test [2.20]; base/report.test [10.1] | none | todo |
| Standard HTTP routes and GraphQL fields from the entity | entity | http/api.test [1.1]; graphql/entity-resolver.test [1.1] | none | todo |
| Entity resolvers in one line | graphql | entity graphql/entity-resolver.test [1.1] | none | todo |
| Loops in the application lifecycle | entity | base/outbox.test [6.5.1], [6.5.2] | none | todo |
| Lifecycle hooks, observers and notifications (planned) | entity | base/repo.test [2.10] (part) | none | todo |
| History of `@InHistory` fields (planned) | entity | – | none | todo |
| Explicit reads across isolations: `repo.across(...)` (planned) | entity | – | none | todo |
| A trash component (planned) | entity | – | none | todo |

### 50.6 cache

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Every write has a TTL, every key the service's prefix | cache | base/pool.test [3.2], [3.4] | none | todo |
| Writes guarded by a revision | cache | suite [n.2]; aside/cache-aside.test [2.2] | redis | todo |
| Secondary keys that never lead to the wrong value | cache | suite [n.3]; aside/cache-aside.test [2.3] | redis | todo |
| Cache-aside for any value, done once | cache | aside/cache-aside.test [2.1]-[2.5] | none | todo |
| Caching a service method: `@Cacheable` | cache | aside/cacheable.test [3.1], [3.2] | none | todo |
| A cache failure is a miss, and busy is not down | cache | base/errors.test [10.1]; redis/timeout.test [7.1] | redis | todo |
| One server, a Cluster or a proxy, said where it is set up | cache | redis/cluster.test [5]; redis/single-server.test [6.1] | redis | todo |
| A memory cache and a shared suite | cache | base/memory.test [2] | none | todo |
| Health, metrics and hooks of every connection | cache | base/health.test [6.1]; base/metrics.test [7.1] | none | todo |
| Cache-aside with a negative cache and a shared cache (texts) | i18n | cache/cache.test [1.1]; client/client.test [1.8] | redis | todo |
| Sessions behind a cache (planned) | caller | – | redis | todo |

### 50.7 bucket-files

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Fifteen storages behind one API | bucket | base/memory.test [6]; s3/s3.test [2.1], [3] | none (minio) | todo |
| Signed links that cannot carry stored XSS | bucket | s3/s3.test [3]; suite [n.4] | minio | todo |
| Signed links on a plain folder | bucket | fs/fs.test [2.4] | none | todo |
| Create-only writes | bucket | s3/s3.test [3]; gcs/gcs.test [3] | minio | todo |
| One key rule, and tenants sharing a bucket with a prefix | bucket | base/base.test [3.2], [3.4] | none | todo |
| A folder that behaves like object storage | bucket | fs/fs.test [2.1], [2.8] | none | todo |
| GridFS for installations that already run MongoDB | bucket | gridfs/gridfs.test [2.1], [5.5] | mongo | todo |
| One error class set, throttling as 429 | bucket | s3/s3.test [2.2]; azure/azure.test [2.2] | none | todo |
| Downloads that cannot hold a connection forever | bucket | s3/s3.test [4.4]; gridfs/gridfs.test [5.4] | minio | todo |
| A memory bucket, a shared suite, health and metrics | bucket | base/memory.test [6]; base/health.test [5.1] | none | todo |
| Signed CDN links (planned) | bucket | – | account | todo |

### 50.8 search

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Sixteen search engines, one API | search | base/base.test [3.1]-[3.5]; meili/meili.test [3.1] | none (meili) | todo |
| Searches in the shape of the list filters | search | suite [n.3], [n.4], [n.9] | none | todo |
| Declared indexes: the user's request is checked before the engine sees it | search | base/base.test [3.6] | none | todo |
| The same matching on every engine | search | suite [n.15]-[n.18] | none | todo |
| Writes that searches see | search | suite [n.8] | none | todo |
| Timeouts that stop the work | search | elastic/elastic.test [3.3]; meili/meili.test [3.4] | opensearch | todo |
| One set of errors for every engine | search | base/base.test [3.4] | none | todo |
| One connection for the database and its search | search | postgres/postgres.test [3.1]; mongo/mongo.test [3.1] | postgres | todo |
| A shared suite every driver passes, and a memory engine for tests | search | base/memory-suite.test [9] | none | todo |
| Health checks, metrics and hooks per engine | search | base/health.test [5.1]; base/metrics.test [7.1] | none | todo |

### 50.9 vectors-and-llm

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Fourteen vector stores, one API | vector | base/memory.test [6.7]; qdrant/qdrant.test [3.1] | none (qdrant) | todo |
| One form of distance | vector | base/store.test [3.5.3], [3.6.2] | none | todo |
| Filters in the shape of the list filters | vector | base/memory.test [6.7]; postgres [3.2] | none | todo |
| One set of errors for every vector library | vector | base/store.test [3.4] | none | todo |
| One connection for the SQL, document or cache layer and the vectors | vector | postgres/postgres.test [3.1.4] | postgres | todo |
| LangChain retrievers on any store | vector | langchain/langchain.test [2.1] | none | todo |
| A shared suite every driver passes, and a memory store for tests | vector | base/memory.test [6]; sqlite [2] | none | todo |
| One API over nine providers | llm | base/model.test [3.5]; openai/openai.test [3.2] | ollama or account | todo |
| Named connections with DI, lifecycle and config | llm | base/model.test [3.2], [3.9.1] | none | todo |
| One set of errors and timeouts that always end | llm | base/model.test [3.4], [3.16] | none | todo |
| A tool loop with checked arguments | llm | base/model.test [3.6], [3.12.3] | none | todo |
| Refused, never dropped | llm | base/model.test [3.10.1], [3.14.1] | none | todo |
| Bridges to LangChain and the Vercel AI SDK | llm | langchain [2]; ai-sdk [2] | none | todo |
| Computer use of OpenAI | llm | openai/openai.test [3.2.10], [3.2.11] | account | todo |
| Driving the computer: `@leyyo/llm-computer` (planned) | llm | – | account | todo |

### 50.10 analytics

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Eight analytical databases behind one thin layer | columnar | base/base.test [3.4]; duckdb/duckdb.test [2] | none | todo |
| A base of its own, not the SQL base | columnar | base/base.test [3.1]-[3.3] | none | todo |
| Bulk insert as a first-class call | columnar | base/base.test [3.5] | none | todo |
| No integer loses a digit | columnar | duckdb [3.1]; bigquery [3.1] | none | todo |
| Timeouts that also stop the work on the server | columnar | clickhouse/clickhouse.test [4.5] | clickhouse | todo |
| Lost sessions come back on their own | columnar | base/base.test [3.7] | account | todo |
| One set of errors, throttling a 429 | columnar | base/base.test [3.4] | none | todo |
| DuckDB in memory as the test database | columnar | duckdb/duckdb.test [2] | none | todo |
| Redshift over the protocol or the Data API, in one package | columnar | redshift/redshift.test [2], [3] | account | todo |
| Named connections in the lifecycle (columnar) | columnar | base/base.test [3.9]; base/hook.test [7.1] | none | todo |
| One point for six time series databases | timeseries | base/database.test [3.4]; influx [3.1] | none (influx) | todo |
| One read, raw or in buckets, on every driver | timeseries | base/database.test [3.7] | none | todo |
| Built on the other Leyyo connections | timeseries | postgres [3.1]; redis [3.1] | postgres | todo |
| Never a silent cut | timeseries | base/database.test [3.8], [3.9] | none | todo |
| One set of errors (time series) | timeseries | base/database.test [3.5] | none | todo |
| A memory database and a shared suite (time series) | timeseries | base/memory.test [6] | none | todo |
| Named connections in the lifecycle (time series) | timeseries | base/database.test [3.1]-[3.3] | none | todo |
| Range options: fill, several fields, limit (planned) | timeseries | – | none | todo |
| Retention and downsampling rules in the setup (planned) | timeseries | – | redis | todo |

### 50.11 graph

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Seven graph databases, one setup and one lifecycle | graphdb | base/database.test [3.1]-[3.5]; neo4j [2] | neo4j | todo |
| One set of errors for every graph library | graphdb | base/database.test [3.4]; neo4j [3.1] | neo4j | todo |
| Transactions in one shape | graphdb | suite [n.5]; gremlin [3.2] | arango | todo |
| A shared suite every driver passes, and a memory graph for tests | graphdb | base/memory.test [6.4] | none | todo |
| AWS Neptune with IAM | graphdb | neptune/neptune.test [3.1], [3.2] | account | todo |
| Neo4j integers read whole | graphdb | neo4j/neo4j.test [3.3], [3.5] | neo4j | todo |
| Health checks, metrics and hooks per connection | graphdb | base/health.test [5.1]; base/hooks.test [8.1] | none | todo |
| Dgraph writes in `execute` (planned) | graphdb | – | dgraph | todo |
| Large answers as streams (planned) | graphdb | – | neo4j | todo |

### 50.12 wide-column

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| One row model for Cassandra, Bigtable, HBase and Azure Tables | widecolumn | base/base.test [3.4]; cassandra [2] | none (cassandra) | todo |
| HBase without a Node.js client | widecolumn | hbase/hbase.test [3.7], [4.1] | hbase | todo |
| A scan that is refused where the keys have no order | widecolumn | base/base.test [3.6] | cassandra | todo |
| One set of errors for every wide-column database | widecolumn | base/base.test [3.7] | none | todo |
| A memory database and a suite every driver passes | widecolumn | base/memory.test [6.1], [7] | none | todo |
| Reads that never run without an end | widecolumn | base/base.test [3.10], [3.12] | none | todo |
| Named connections in the lifecycle | widecolumn | base/base.test [3.1]-[3.3] | none | todo |
| Versions, TTL and conditional writes (planned) | widecolumn | – | cassandra | todo |
| Many rows at once (planned) | widecolumn | – | cassandra | todo |

### 50.13 legacy-integration

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Legacy systems as first-class connections | legacy | base/base.test [3.1]-[3.5] | none | todo |
| One file interface for SFTP and FTP | legacy | base/files-memory.test [10.1]; sftp [2]-[4] | openssh | todo |
| SSH with a pinned host key | legacy | ssh/ssh.test [2.2], [3.2] | openssh | todo |
| LDAP: a service bind and user checks that do not disturb it | legacy | ldap/ldap.test [1.1], [3.1] | lldap | todo |
| SOAP calls by operation name | legacy | soap/soap.test [3.1], [3.2] | none | todo |
| A test double for every driver | legacy | ssh-memory [5.1]; soap-memory [4.1] | none | todo |
| Waits that never last forever | legacy | ssh/ssh.test [3.3]; base/download-guard.test [11.1] | none | todo |
| Systems not yet tried on real servers (planned) | legacy | ldap, imap [1.1], ftp [3.1] | account | todo |

## 60-security

### 60.1 authentication

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Several schemes, exactly one credential | security | base/schemes.test [11.1] | none | todo |
| JWT verification that survives an identity provider outage | security | jwt/auth.test [1.6] | none | todo |
| JWT defaults that cannot be weakened | security | jwt/auth.test [1.5], [1.7] | none | todo |
| Token checks of modern OAuth | security | base/token.test [10.1], [10.2] | none | todo |
| Basic and API keys for tools and partners | security | basic/auth.test [1.1]; api-key/auth.test [1.1] | none | todo |
| Service-to-service tokens: `oidcClientCredentials` | http | base/hooks.test [4.2] | keycloak | todo |
| No redirects, no credentials in the address, no token to another host | http | base/client.test [1.1.4], [1.5] | none | todo |
| Signed requests and raw answers (planned) | http | – | none | todo |
| A `security` provider area (planned) | security | – | none | todo |
| Passport strategies and claims mappers (planned) | security | – | none | todo |
| `@ApiKey` per route (planned) | security | – | none | todo |
| Basic only over TLS (planned) | security | – | none | todo |
| A data protection key ring (planned) | common | – | postgres | todo |
| Signed URLs (planned) | server | – | none | todo |

### 60.2 authorization

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Rules on any claim | security | base/claims.test [9.1], [9.2] | none | todo |
| Permissions that read the same in every service of a group | security | base/permission.test [7.1]; base/facet.test [8.1] | none | todo |
| Named gates | security | base/gates.test [12.1] | none | todo |
| Policies on the records a handler returns | security | base/policy.test [3.1], [3.2] | none | todo |
| Record rules as query filters | security | base/record-access.test [14.1], [14.2] | postgres | todo |
| Field access in both directions | security | base/field-access.test [4.1] | none | todo |
| Conflicting decorators fail at start | security | base/stereotypes.test [15.1] | none | todo |
| HTML cleaning and operator injection | rule | sanitize/sanitize.test [1.1], [1.2] | none | todo |
| Templates that cannot run code (security view) | template | mustache/mustache.test [1.12], [1.13] | none | todo |

### 60.3 caller

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| A gateway that sends the caller under another header | common | caller gateway/gateway.test [1.2], [1.5] | none | todo |
| Who is calling, read once, available everywhere | caller | base/caller.test [1.3], [1.4] | none | todo |
| The real client address behind proxies | caller | ip/ip.test [1.1], [1.5] | none | todo |
| Country, time zone and VPN flag of the address | caller | ip/ip.test [1.2]; geo/geo.test [1.1] | none | todo |
| Refusing outdated mobile apps | caller | app/app.test [1.3] | none | todo |
| Where a call comes from, and refusing forbidden hosts | caller | origin/origin.test [1.1]-[1.3] | none | todo |
| Headers in the query, but never the dangerous ones | caller | language/language.test [1.3.1]; ip/ip.test [1.3.2] | none | todo |
| The caller fields from the gateway in one header | caller | gateway/gateway.test [1.1]-[1.5] | none | todo |
| Signed cookies with secure defaults | caller | cookie/cookie.test [1.1]-[1.3] | none | todo |
| Sessions kept in the database, safely | caller | session/session.test [1.1] | mongo | todo |
| CSRF tokens bound to the session | caller | csrf/csrf.test [1.1], [1.2] | none | todo |
| Rate limits on every transport | caller | limit/limit.test [1.1] | redis | todo |
| Baggage only from trusted callers | server | base/http.test [1.10] | none | todo |
| A webhook that fails closed | i18n | webhook/webhook.test [1.2] | none | todo |
| Renewing the CSRF token after a sign-in on its own (planned) | caller | csrf/csrf.test [1.1.5] (explicit call) | none | todo |
| Time limits on session and limit stores (planned) | caller | – | redis | todo |

### 60.4 data-protection

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Keeping a session cookie and a customer's IBAN unreadable, with keys that rotate | protect | base/protect.test [1.2]-[1.5]; entity/entity-key-store.test [2.1] | none | todo |
| Cookies and CSRF tokens on a key ring that rotates | caller | cookie/cookie.test [1.4]; csrf/csrf.test [1.3] | none | todo |
| Encrypted fields with keys that rotate | entity | base/encrypted.test [22.1] | none | todo |

## 70-ops

### 70.1 kubernetes-ready

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| A drain that fails readiness first | app | infra/shutdown.test [3.1.1]-[3.1.3] | none | todo |
| Packages tell how long their drain takes: `shutdown.need` | app | infra/shutdown.test [3.1.4] | none | todo |
| A readiness report per connection: `required`, `usedBy`, `DEGRADED` | app | infra/health.test [1.1] | none | todo |
| Optional connections and health without a hard dependency | common | core/connections.test [46.1] | redis | todo |
| Metrics behind a token, and who the pod is: `/infra/metrics`, `/infra/info` | app | infra/metrics.test [2.1] | none | todo |
| One span per call, with the same names in logs and traces | app | otel/otel.test [1.1]-[1.3] | jaeger | todo |
| Context across services: correlation, baggage and traces | common | core/propagation.test [33.1] | none | todo |
| Every route measured and reported, without code | server | base/observability.test [6.1] | none | todo |
| Slow calls marked and measured | http | base/metrics.test [3.1.1] | none | todo |
| Elastic Common Schema with its index template | log | ecs/ecs.test [1.1] | elasticsearch | todo |
| Endpoints and metrics without extra code (WebSocket) | websocket | base/metrics.test [5.1.1] | none | todo |
| Draining calls and measuring them (gRPC) | grpc | connect/infra.test [6]; connect/duration.test [13.1] | none | todo |
| Kubernetes times the jobs: the one job mode | scheduler | k8s/k8s-cron-job.test [2.2], [2.3] | none | todo |
| The CronJob yaml from the code (planned) | scheduler | k8s/k8s-cron-job.test [2.1] (part) | none | todo |
| Serving `/infra` on a port of its own (planned) | app | – | none | todo |
| The gRPC port in Kubernetes and the gateway (planned) | grpc | – | none | todo |
| Cost, metrics and health per connection (LLM) | llm | base/metrics.test [7.1] | none | todo |

### 70.2 hub-and-hooks

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Hooks to a central application, never in the way | common | core/hook.test [36.1]-[36.4]; core/hub.test [42.1] | none | todo |
| A central server that sees every service, pod and connection | playbook | hook/sources.test [6.1]; hook/app.test [10.1] | none | todo |
| Only the server may write commands; services may only report | playbook | hook/http-transport.test [4.2], [4.4] | none | todo |
| Signed commands and signed reports | playbook | hook/hook-signing.test [13.1] | none | todo |
| One contract over HTTP polls or a broker | playbook | hook/http-transport.test [4.1]; hook/broker-transport.test [5.1] | none | todo |
| Areas plug in as modules on a plumbing that knows none | playbook | hook/broker-transport.test [5.1.1] | none | todo |
| Bounded memory, with every drop counted | playbook | hook/registry-bounds.test [11] | none | todo |
| Hooks over HTTP: `httpHookTransport` | http | base/hooks.test [4.1] | none | todo |
| The hook transport over a broker | broker | base/hooks.test [10.2] | kafka | todo |
| Client call endpoints reported to the hub | http | base/endpoints.test [7.1] | none | todo |
| Endpoint reports and topic policies (broker) | broker | base/hooks.test [10.4.1], [10.4.2] | none | todo |
| Queue policies and endpoint reports | queue | base/hooks.test [10.2.1], [10.2.2] | none | todo |
| Channel policies and endpoint reports | pubsub | base/hooks.test [10.2.1], [10.2.2] | none | todo |
| Topic policies and endpoint reports (MQTT) | mqtt | base/hook.test [13.2.1], [13.2.2] | none | todo |
| Connection hooks (pub/sub) | pubsub | base/hooks.test [10.1] | none | todo |
| Pausing readers on every pod from the hub | app | hub/messaging-area.test [4.1.1] | none | todo |
| Pausing readers from the hub on every pod (broker) | broker | base/hooks.test [10.4.4] | none | todo |
| Pausing workers from the hub on every pod | queue | base/hooks.test [10.2.4]-[10.2.7] | none | todo |
| Pausing subscribers from the hub, on every pod (pub/sub) | pubsub | base/hooks.test [10.2.4], [10.3] | none | todo |
| Pausing subscribers from the hub, on every pod (MQTT) | mqtt | base/hook.test [13.2.4] | none | todo |
| Log levels from the center, audited before applied | app | hub/logger-area.test [2.1] | none | todo |
| Watched errors, folded | app | hub/error-hub.test [1.1] | none | todo |
| Hub areas: opt-in, signed, audited | app | hub/config-area.test [3.1.5], [3.1.6] | none | todo |
| A config server client that starts without its server | app | config-client/config-server.test [1.1] | none | todo |
| Routes turned off for maintenance from the hub | server | base/maintenance.test [4.1] | none | todo |
| Every service's documents in one place | doc | base/doc.test [1.5] | none | todo |
| Commands over a broker or a hook, aimed at one service and signed | scheduler | broker/broker-plug.test [2.2]-[2.4] | none | todo |
| Hooks and metrics for every run | scheduler | base/hook.test [8.1]; base/metrics.test [6.1.1] | none | todo |
| The config server itself (planned) | app | – | none | todo |
| Modules for entity search documents and i18n texts (planned) | playbook | – | none | todo |
| Persistence and replicas (planned) | playbook | – | postgres | todo |
| Kafka as the hook broker (planned) | playbook | – | kafka | todo |
| Tracing the playbook services (planned) | playbook | – | jaeger | todo |

## 80-tooling

### 80.1 cli-tour

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| `leyyo doctor` | cli | base/doctor.test [7.1] | none | todo |
| The static manifest and `leyyo list` | cli | manifest/manifest.test [1.1]-[1.3]; base/list.test [10.1] | none | todo |
| `leyyo info` and `leyyo update` | cli | base/deps.test [6.1] | none | todo |
| Starting a service with its database, cache and a trace dashboard in one command (`leyyo dev`) | cli | base/dev.test [16.1]-[16.4] | postgres, redis, aspire-dashboard | todo |
| `leyyo run`: tasks of an application | cli | base/start-add.test [8.3], [8.1.4] (`migrate`, `seed`, `start --migrate`); runner/runner.test [1.1] | none | todo |
| Commands the packages bring: `openapi`, `asyncapi`, `template` | cli | base/list.test [10.1.2]; doc base/doc.test [1.6] | none | todo |
| Documents without starting the application | doc | base/doc.test [1.6] | none | todo |
| Previewing a template from the command line | template | base/template-cli.test [3.1] | none | todo |
| `leyyo texts export` and `send` | cli | base/text-catalogs.test [11.1], [11.2] | none | todo |
| Catalog files and `leyyo texts export` / `send` | i18n | base/catalog-files.test [4.1], [4.2] | none | todo |
| `leyyo caches` | cli | base/caches.test [13.3] | none | todo |
| Editor support (planned) | cli | – | none | todo |
| Editor support for templates (planned) | template | – | none | todo |
| Size limits in ESLint (planned) | cli | – | none | todo |
| `leyyo migrate nest` (planned) | cli | – | none | todo |

### 80.2 codegen

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| `leyyo generate`: working definitions, texts and tests | cli | base/generate.test [4.1] | none | todo |
| Handlers of every transport generated | cli | base/generate.test [4.1]; manifest/transport.test [7.1] | none | todo |
| `leyyo fill` | cli | manifest/fill.test [9.1]-[9.3], [9.1.16] | none | todo |
| Rules said twice: warnings of `leyyo gen` and `leyyo fill` | cli | manifest/gen.test [14.3.11] | none | todo |
| `leyyo gen`: type records in `types.json` | cli | manifest/gen.test [14.1]-[14.5] | none | todo |
| `leyyo codemod formats` | cli | manifest/codemod.test [15.1] | none | todo |
| Suites every package and every driver passes | test | base/data-source-core.test; guard-chain.test | none | todo |
| Fake servers and temp folders that clean up after themselves | test | base/helpers.test [8.1]-[8.5] | none | todo |
| One reset for every package | test | common core/test-resets.test [37.1] | none | todo |
| Test records from factories | test | base/factory.test [13.1]-[13.7] | none | todo |
| Assets next to a bundle | cli | build/deps.test [3.3] | none | todo |

### 80.3 cluster-release

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Many monorepos as one cluster: `cluster.yaml` and `leyyo-all` | cli | base/cluster.test [1.1], [1.2], [1.4] | none | todo |
| The cascade publish | cli | base/cluster.test [1.3] | verdaccio | todo |
| Versions per package, with a guard in the hook | cli | base/local.test [3.1], [3.2] | none | todo |
| A publish that proves the package loads | cli | base/local.test [3.4.3] | verdaccio | todo |

## 90-showcase

### 90.1 commerce-platform

Several services built on every tier: a catalog, orders, search, reports, events and a hub. It
replaces the `orders` example of leyyo/playbook-mono as the place where the areas meet.

| Feature | Repo | Tests | Needs | Status |
| --- | --- | --- | --- | --- |
| Entities of another service as relation targets | entity | base/relations.test [15.8]; http/api.test [1.4] | none | todo |
| Search fed from the outbox | entity | base/search.test [14.3], [14.5] | none (meili) | todo |
| A ClickHouse replica for reports and BI | entity | clickhouse/clickhouse.test [3.1], [3.2] | clickhouse | todo |
| Record rules as query conditions (entity) | entity | security/entity.test [1.1]; base/query-filter.test [18.1] | none | todo |
| Ten stores behind one entity layer, with a shared suite | entity | base/memory-store.test [14]; postgres [2]; mongodb [2] | postgres, mongo | todo |
| Pairs and search on any ORM | orm | base/listing.test [4.1]-[4.3] | none | todo |
| The same authentication on every transport | security | jwt/auth.test [1.4.8]-[1.4.10] | none | todo |
| One schema per service, no federation | graphql | http/graphql-http.test [2.1.1], [2.1.7] | none | todo |
| Operating schedulers of every service from one panel | playbook | hook/scheduler.test [7.1]-[7.3] | none | todo |
| The orders example shows DI and the test kit (planned) | playbook | orders/app.test [1.1]-[1.3] | none | todo |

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
