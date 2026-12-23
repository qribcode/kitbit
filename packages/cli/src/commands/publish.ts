// kitbit publish
// SPEC.md section 3: POST /r/publish
// Uploads the bundle and the manifest from the current folder.
// The registry checks the manifest, runs a build check, and scans needs.

export function publish(args: string[]): number {
  if (args.length > 0) {
    console.error("usage: kitbit publish");
    return 1;
  }

  console.error("kitbit publish: not implemented yet (see SPEC.md section 3).");
  return 1;
}
