import type { ExportedElement } from "../../src/types/design-export";
import { createNodes } from "./createNodes";
import { createEdges } from "./createEdges";
import { semanticAnalyzer } from "./semanticAnalyzer";
import type { Graph } from "./types";
import { GraphManager } from "./GraphManager";

export function buildGraph(elements: ExportedElement[]): Graph {
  const manager = new GraphManager();

  // 1. Create and analyze nodes
  let nodes = createNodes(elements);
  nodes = semanticAnalyzer(nodes);
  
  // 2. Populate manager with nodes
  nodes.forEach(node => manager.addNode(node));

  // 3. Create edges and add to manager
  const edges = createEdges(nodes);
  edges.forEach(edge => manager.addEdge(edge));

  // 4. Return the complete graph structure
  return {
    nodes: manager.getAllNodes(),
    edges: manager.getAllNodes().flatMap(node => manager.getEdges(node.id)),
  };
}
