// kitbit add <@publisher/component>[@version]
// SPEC.md section 7: fetch the exact version, check the hash, write kitbit.lock.
// The source goes to the cache, not into the app's files.

import { parseTag } from "@kitbit/schema";

export function add(args: string[]): number {
  const tag = args[0];

  if (!tag) {
    console.error("usage: kitbit add <@publisher/component>[@version]");
    return 1;
  }

  const parsed = parseTag(tag);

  if (!parsed) {
    console.error(`kitbit add: "${tag}" is not a component name. Use @publisher/component.`);
    return 1;
  }

  console.error(`kitbit add ${tag}: not implemented yet (see SPEC.md section 7).`);
  return 1;
}
