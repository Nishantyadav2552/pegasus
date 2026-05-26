import type { ExportedTextElement } from "../../src/types/design-export";
import type { GraphNode, SemanticRole } from "./types";

export function semanticAnalyzer(nodes: GraphNode[]): GraphNode[] {
  return nodes.map((node) => {
    const role = detectRole(node, nodes);
    return { ...node, role };
  });
}

function detectRole(node: GraphNode, allNodes: GraphNode[]): SemanticRole {
  if (node.type === "text") {
    const textEl = node.rawData as ExportedTextElement;
    const fontSize = textEl.text.fontSize || 0;

    if (fontSize > 40) return "MAIN_HEADING";
    if (fontSize > 24) return "SUBTITLE";
    if (fontSize > 0) return "BODY_TEXT";
  }

  if (node.type === "image") {
    const area = node.size.width * node.size.height;

    if (area > 100000) return "HERO_IMAGE";

    if (area < 5000 || node.opacity < 0.5) return "DECORATION";
  }

  if (node.type === "shape") {
    const isLowestLayer = !allNodes.some(
      (n) => n.id !== node.id && n.layerIndex < node.layerIndex,
    );
    const area = node.size.width * node.size.height;
    if (isLowestLayer && area > 200000) return "BACKGROUND";

    return "DECORATION";
  }

  return "UNKNOWN";
}
