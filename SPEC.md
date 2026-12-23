# kitbit

components by tag, for agents and people.

An open registry of UI components. You add a reference in your code, and the build pulls the component from the registry. The code stays in a cache. You see it only when you ask.

Like npm, for UI components.

## 1. The tag

A component is used by a tag:

```tsx
<@paulmbe/login-form email={email} onSubmit={login} />
```

- `@paulmbe` is the publisher.
- `login-form` is the component name.
- Props are passed like any React component.
- A version can be pinned in the manifest, or with `@paulmbe/login-form@2.1.0`.

The tag is the import. The agent writes the tag, and the build does the rest.

## 2. The entry file

Each published component has a small info file (the manifest). Agents read this first.

```yaml
name: @paulmbe/login-form
version: 2.1.0
about: email and google sign in
props:
  - name: email
    type: string
  - name: onSubmit
    type: (values) => Promise<void>
  - name: showRemember
    type: boolean
    default: false
variant: [default, compact]
size: [sm, md]
needs: no keys, no outside calls
theme: uses host tokens
preview: preview.png
files: 3
hash: sha256-...
```

Rules:
- `props` is required. It is the contract between the component and the host app.
- `variant` and `size` are the only style props. `className` is always allowed.
- `needs` tells the user what the component touches: keys, network calls, storage.
- `theme` says how it adapts to the host look.

## 3. Registry actions

The registry answers four calls. Everything works from plain JSON over HTTP, and can be hosted as static files.

- **search** `GET /r/search?q=login`
  Plain words in. A short list out. Each item has name, version, `about`, and a preview image.
- **info** `GET /r/@paulmbe/login-form`
  The full entry, with its props and trust fields.
- **code** `GET /r/@paulmbe/login-form/2.1.0`
  The bundle for one exact version, with its hash.
- **publish** `POST /r/publish`
  Upload the bundle and the info file. The registry checks the manifest, runs a build check, scans `needs`, and stores the version. Publishing a version is permanent. Publishing a new version is a new upload.

## 4. Trust fields

Each entry shows:

- who published it
- when
- how many versions
- use count
- verified or not
- what it touches (from `needs`)

Agents read these before they pick. Humans see them as badges.

## 5. Theme and UI approach

The app owns the look. The component owns the shape and behavior.

- Colors, radius, spacing and fonts come from theme variables in the host app (the shadcn way).
- A component must never hardcode a color.
- Build on the shadcn base: radix or base ui under the hood, same token names. Components stay small, and people already know how to theme them.
- Style props are listed in the props contract, so an agent knows they exist.
- The preview image shows the default theme, with a note that the component adapts.

## 6. Framework rules

React based, with no framework inside the component.

- A component must work in Next.js, Remix, Vite, or any React setup.
- No framework imports (`next/link`, `next/image`, router hooks).
- No data fetching inside a component. Data and routes come in through props.
- Interactive parts are client components.
- The host app stays a normal React app.

## 7. Build step

A small step runs before the app builds:

1. Scan the source files for tags.
2. Read each props contract and check props at the call site.
3. Fetch the exact version from the cache or the registry.
4. Check the hash. Write the result to the lock file.
5. Generate the import lines and placeholders the app needs.

No magic at page open. Nothing is fetched in the browser.

Example lock file (`kitbit.lock`):

```json
{
  "@paulmbe/login-form": {
    "version": "2.1.0",
    "hash": "sha256-...",
    "resolved": "https://registry.kitbit.dev/r/@paulmbe/login-form/2.1.0"
  }
}
```

## 8. Local development

- **Preview**: build and preview the component alone, like a small Storybook. Pick a theme, and fill props from the contract with sample data. The author sees it in a few themes before publishing.
- **Dev override**: point `@paulmbe/login-form` at a local folder for a while. Test changes inside a real app before publishing a version.
- **Eject**: `kitbit eject @paulmbe/login-form` copies the source into the project and removes the tag, for when you want to own the code.

## 9. Journey

1. Author builds a component in the preview.
2. Author publishes a version with `kitbit publish`.
3. Agent or person writes a tag in their app.
4. The build fetches the version, checks the hash, and bundles it.
5. The app is live, and the component is reactive.

## 10. First version (v0)

- The tag format and the manifest schema.
- A static registry: `index.json` plus one JSON file per item.
- A CLI: `search`, `info`, `add`, `publish`, `eject`.
- A build step for a plain React app (Vite) first, then Next.js.
- One example component: `@kitbit/login-form`.
- The public registry at `registry.kitbit.dev`.

## 11. Open source

- MIT license.
- The spec, the CLI and the registry server are all open.
- Anyone can host their own registry from static files.
- The public registry is one instance of the same code.

## 12. Non-goals for now

- Non-React frameworks.
- Buying and selling components.
- Running component code on the registry server.
