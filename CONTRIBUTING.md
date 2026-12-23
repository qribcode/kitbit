# Contributing to kitbit

Thanks for your help. kitbit is early and spec first. [SPEC.md](SPEC.md) is the source of truth for the design.

## Before a large change

Open an issue first for new features or design changes. Say what problem it solves and how it fits the spec. Small fixes, docs, and examples can go straight to a pull request.

## Ground rules

- Keep components plain React. No framework imports, no hardcoded colors, theme tokens only.
- Keep the registry and the CLI small. No heavy framework if plain code or Node built-ins do the job.
- A component reads data and routes through props. It does not fetch.
- Every component has a manifest that matches `packages/schema/manifest.schema.json`.

## Development

You need Node.js 20 or newer and pnpm.

```sh
pnpm install
pnpm build
pnpm kitbit --help
```

## Pull requests

- Make one focused change per pull request.
- Run `pnpm build` before you push.
- Say what you changed and how you checked it.

By contributing, you agree that your work is released under the [MIT license](LICENSE).
