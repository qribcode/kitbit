# Build step example (spec section 7)

This is a notes-only example. There is no runnable Vite app yet. It shows the source an app writes and what the build step does with it.

## 1. The app writes a tag

`src/LoginPage.tsx` in a plain React app:

```tsx
import { useState } from "react";

export function LoginPage() {
  const [email, setEmail] = useState("");

  async function login(values: { email: string; remember: boolean }) {
    await fetch("/api/login", { method: "POST", body: JSON.stringify(values) });
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-6">
      <@kitbit/login-form email={email} onSubmit={login} showRemember size="md" />
    </main>
  );
}
```

The tag is not valid JSX on its own. The build step replaces it before Vite or TypeScript reads the file.

## 2. The build step runs before the app builds

1. **Scan.** Find every `<@publisher/component ... />` tag in the source files.
2. **Check props.** Read the manifest for each component. Check the props at the call site against the props contract. Warn or fail on a missing required prop, an unknown prop, or a `variant` / `size` value that is not in the manifest.
3. **Fetch.** Look in the cache for the exact version. If it is not there, fetch it from the registry: `GET /r/@kitbit/login-form/0.1.0`.
4. **Check the hash.** Compute sha256 of the fetched bundle and compare it with the manifest hash. If it differs, stop the build. Write the result to `kitbit.lock` (see this folder).
5. **Generate.** Write the import lines and a small generated module that maps each tag to `LoginForm` from the cache. Replace each tag with the generated component and pass the props through.

Nothing is fetched in the browser. The cache stays outside the app's files.

## 3. The lock file

`examples/vite-app/kitbit.lock`:

```json
{
  "@kitbit/login-form": {
    "version": "0.1.0",
    "hash": "sha256-...",
    "resolved": "https://registry.kitbit.dev/r/@kitbit/login-form/0.1.0"
  }
}
```

This matches `packages/schema/lock.schema.json` and the example in SPEC.md section 7.

## Status

The build step is not implemented yet. The registry side is the static folder in `registry/`: the version file holds the hash that covers `components/login-form/login-form.tsx`.
