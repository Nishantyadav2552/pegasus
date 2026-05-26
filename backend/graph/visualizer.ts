import type { Graph } from "./types";

export function toMermaid(graph: Graph): string {
  let mermaid = "graph TD\n";

  graph.nodes.forEach((node) => {
    const safeId = node.id.replace(/-/g, "_");
    const label = `${node.role} (${node.type})`;
    mermaid += `  ${safeId}["${label}"]\n`;
  });

  const skipRelations = ["BELOW", "RIGHT_OF"];

  graph.edges.forEach((edge) => {
    if (skipRelations.includes(edge.relation)) return;

    const fromId = edge.source.replace(/-/g, "_");
    const toId = edge.target.replace(/-/g, "_");

    mermaid += `  ${fromId} -- "${edge.relation}" --> ${toId}\n`;
  });

  return mermaid;
}
