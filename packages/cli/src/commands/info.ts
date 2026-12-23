// kitbit info <@publisher/component>
// SPEC.md sections 2 and 3: GET /r/<name>
// Shows the manifest, the props contract, and the trust fields.

import { parseTag } from "@kitbit/schema";

export function info(args: string[]): number {
  const tag = args[0];

  if (!tag) {
    console.error("usage: kitbit info <@publisher/component>");
    return 1;
  }

  const parsed = parseTag(tag);

  if (!parsed) {
    console.error(`kitbit info: "${tag}" is not a component name. Use @publisher/component.`);
    return 1;
  }

  console.error(`kitbit info ${tag}: not implemented yet (see SPEC.md sections 2 and 3).`);
  return 1;
}
