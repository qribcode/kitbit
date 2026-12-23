# kitbit

**components by tag, for agents and people.**

kitbit is a public registry of React UI components, like npm for UI components. An app writes a tag in its source. A build step fetches that exact version from the registry, checks a hash, and bundles it. The component source stays in a cache, out of the app's files, until you ask to see it or eject it.

Every component has a small info file (the manifest) with its props contract, and the registry is searchable in plain words. AI coding agents are the main users.

## The tag

```tsx
<@paulmbe/login-form email={email} onSubmit={login} />
```

- `@paulmbe` is the publisher.
- `login-form` is the component name.
- Props are passed like any React component.
- Pin a version in the manifest, or with `@paulmbe/login-form@2.1.0`.

The tag is the import. The agent writes the tag, and the build does the rest.

## How it works

1. An author publishes a component. Each version has a manifest: props, trust fields, hash, and what it touches (`needs`).
2. An agent or a person searches the registry in plain words and reads the manifest.
3. The app writes the tag in its source, for example in a `.tsx` file.
4. A build step runs before the app builds. It scans source files for tags, checks props against the contract, fetches the exact version, checks the hash, writes `kitbit.lock`, and generates the imports.
5. Nothing is fetched in the browser. `kitbit eject` copies the source into your app when you want to own it.

The registry is plain JSON over HTTP. It can be hosted as static files. See [SPEC.md](SPEC.md) for the full design.

## Repository layout

| Path | What it is |
| --- | --- |
| `packages/schema` | JSON Schema and TypeScript types for the manifest and `kitbit.lock` |
| `packages/cli` | The `kitbit` CLI. Command entry points are stubs for now |
| `registry/` | A static registry example: `index.json` and the `@kitbit/login-form` entry |
| `components/login-form` | The `@kitbit/login-form` example component and its manifest |
| `examples/vite-app` | Notes and a lock file that show the build step (spec section 7) |

## Project status

**Early, spec first.** The design in [SPEC.md](SPEC.md) is agreed. The repository is a working skeleton: the schemas, one example component, a static registry example, and stub CLI commands. Nothing is published to npm and no registry is deployed yet.

## Development

```sh
pnpm install
pnpm build
pnpm kitbit --help
```

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md). Small, focused changes are welcome.

## License

[MIT](LICENSE)
