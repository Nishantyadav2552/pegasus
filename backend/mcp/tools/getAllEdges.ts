import { graphManager } from "../../graph/instance";

/**
 * MCP Tool: getAllEdges
 * 
 * WHY THIS MATTERS:
 * Relationships define the structure of a design. By exposing all edges at once, 
 * the AI can perform complex topological reasoning (e.g., finding clusters, 
 * paths, or global alignment patterns) that single-neighbor lookups can't see.
 */
export const getAllEdges = async () => {
  const nodes = graphManager.getAllNodes();
  const allEdges = nodes.flatMap(node => graphManager.getEdges(node.id));

  return {
    success: true,
    data: allEdges.map(e => ({
      source: e.source,
      target: e.target,
      relation: e.relation,
      weight: e.weight
    }))
  };
};
