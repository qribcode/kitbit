// kitbit search <words>
// SPEC.md section 3: GET /r/search?q=<words>
// Shows a short list: name, version, about, preview.

export function search(args: string[]): number {
  const query = args.join(" ").trim();

  if (!query) {
    console.error("usage: kitbit search <words>");
    return 1;
  }

  console.error(`kitbit search "${query}": not implemented yet (see SPEC.md section 3).`);
  return 1;
}
