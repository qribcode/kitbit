// Types for the kitbit manifest and lock file.
// The JSON Schema files next to this package are the source of truth for the shape.

/** One prop in the component contract. */
export interface PropSpec {
  name: string;
  /** TypeScript type, written as text. */
  type: string;
  default?: unknown;
  required?: boolean;
  description?: string;
}

/** The info file for one version of a component (see SPEC.md section 2). */
export interface Manifest {
  /** Publisher and component name: @publisher/component. */
  name: string;
  version: string;
  about: string;
  props: PropSpec[];
  variant?: string[];
  size?: string[];
  /** What the component touches: keys, network calls, storage. */
  needs?: string;
  /** How the component adapts to the host look. */
  theme?: string;
  preview?: string;
  /** Number of source files in the bundle. */
  files?: number;
  /** Hash of the bundle: sha256-<base64>. */
  hash: string;
}

/** One entry in kitbit.lock (see SPEC.md section 7). */
export interface LockEntry {
  version: string;
  hash: string;
  /** URL of the exact version in the registry. */
  resolved: string;
}

/** The kitbit.lock file. Keys are component names. */
export type LockFile = Record<string, LockEntry>;

/** A component name: @publisher/component. */
export type ComponentName = `@${string}/${string}`;

export const NAME_PATTERN = /^@([a-z0-9][a-z0-9-]*)\/([a-z0-9][a-z0-9-]*)$/;
export const VERSION_PATTERN = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;
export const HASH_PATTERN = /^sha256-[A-Za-z0-9+/=]+$/;

/** Split a component name into publisher and component. Returns null if the name is not valid. */
export function parseName(name: string): { publisher: string; component: string } | null {
  const match = NAME_PATTERN.exec(name);
  if (!match) return null;
  return { publisher: match[1], component: match[2] };
}

/** Split a tag like @kitbit/login-form@0.1.0 into name and pinned version. */
export function parseTag(
  tag: string,
): { name: string; version: string | null } | null {
  const at = tag.lastIndexOf("@");
  const hasVersion = at > 0;
  const name = hasVersion ? tag.slice(0, at) : tag;
  const version = hasVersion ? tag.slice(at + 1) : null;
  if (!parseName(name)) return null;
  if (version !== null && !VERSION_PATTERN.test(version)) return null;
  return { name, version };
}
