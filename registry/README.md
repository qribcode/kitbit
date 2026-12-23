# Static registry example

This folder is a static registry in the shape from SPEC.md. A plain file server can host it. Each file path maps to one registry URL under `/r/`:

| URL | File |
| --- | --- |
| `GET /r/search?q=login` | `index.json` (searched by the client, plain words matched against `about` and `words`) |
| `GET /r/@kitbit/login-form` | `@kitbit/login-form.json` |
| `GET /r/@kitbit/login-form/0.1.0` | `@kitbit/login-form/0.1.0.json` |

`POST /r/publish` needs a small server. It is not part of this static example.

## Files

- `index.json`: the search list. Each item has `name`, `version`, `about`, `preview`, and `words` for plain-word search.
- `@kitbit/login-form.json`: the info entry. It is the manifest fields plus trust fields and the version list (SPEC.md sections 2 and 4).
- `@kitbit/login-form/0.1.0.json`: one exact version. It holds the hash and a pointer to the source.

A static host must serve extensionless paths from `.json` files. On GitHub Pages or a plain file server, add that rule, or use the `.json` path directly.

The entry and version files are written by hand here. When `kitbit publish` is real, the registry builds them from `manifest.json` and the bundle.
