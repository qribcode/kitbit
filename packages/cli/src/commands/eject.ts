// kitbit eject <@publisher/component>
// SPEC.md section 8: copy the source into the project and remove the tag.

import { parseTag } from "@kitbit/schema";

export function eject(args: string[]): number {
  const tag = args[0];

  if (!tag) {
    console.error("usage: kitbit eject <@publisher/component>");
    return 1;
  }

  const parsed = parseTag(tag);

  if (!parsed) {
    console.error(`kitbit eject: "${tag}" is not a component name. Use @publisher/component.`);
    return 1;
  }

  console.error(`kitbit eject ${tag}: not implemented yet (see SPEC.md section 8).`);
  return 1;
}
