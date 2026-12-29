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

_Example applications that demonstrate how to use Leyyo packages._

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

No sample is written yet; the plan is `docs/samples.md`. Each sample will be a workspace of its own
in `workspaces/<tier>-<name>`, listed in the root `workspaces`, with a README of its own on how to
run it. Every package is private: samples are run and read, never published.

The comparison with NestJS (tier 05) lives in a repository of its own,
[leyyo-dev/vs-nest-mono](https://github.com/leyyo-dev/vs-nest-mono): one workspace per
topic, each with a NestJS and a Leyyo application and the scenarios that send both the same
requests.

## Commands

```sh
npm install      # the @leyyo packages come from the registry of @leyyo:registry
npm test         # every scenario suite
npm run check    # x:type, lint, format, knip, test
npm run fix      # format and lint fixes
```
