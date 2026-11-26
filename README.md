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

░█████████████  ░███████ ░████████  ░███████
░██   ░██   ░██░██    ░██░██    ░██░██    ░██
░██   ░██   ░██░██    ░██░██    ░██░██    ░██
░██   ░██   ░██░██    ░██░██    ░██░██    ░██
░██   ░██   ░██ ░███████ ░██    ░██ ░███████
```
<!-- banner:end -->
<!-- prettier-ignore-end -->

🟩 leyyo
🟩 monorepo
🟩 samples

🟦 typescript

🟥 x-monorepo

# @leyyo/samples-mono

The runnable samples of the Leyyo platform. Every sample tells a part of one story, **Velo**, a
bicycle shop chain with branches, a web shop, a repair workshop and a fleet of rental e-bikes, and
the samples go in tiers from the first service to a platform of several services. The plan of all
samples, their scenarios and the tests they borrow from is `docs/samples.md`.

Everything of Velo is made up; see
[Velo is made up](https://github.com/leyyo-dev/test-mono/blob/main/docs/velo.md).

## Samples

| Folder                              | Package                              | What it shows                                            |
| ----------------------------------- | ------------------------------------ | -------------------------------------------------------- |
| `workspaces/05-nest-pitfalls`       | `@leyyo/samples-nest-pitfalls`       | NestJS pitfalls, side by side: the scenario suite        |
| `workspaces/05-nest-pitfalls/leyyo` | `@leyyo/samples-nest-pitfalls-leyyo` | the web shop routes on Leyyo, memory stores              |
| `workspaces/05-nest-pitfalls/nest`  | `@leyyo/samples-nest-pitfalls-nest`  | the same routes on NestJS 12 with its default validation |

Every package is private: samples are run and read, never published. Each sample has a README
of its own with how to run it.

## Commands

```sh
npm install      # the @leyyo packages come from the registry of @leyyo:registry
npm test         # every scenario suite
npm run check    # x:type, lint, format, knip, test
npm run fix      # format and lint fixes
```
