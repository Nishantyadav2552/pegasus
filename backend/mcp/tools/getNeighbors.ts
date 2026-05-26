import { graphManager } from "../../graph/instance";

/**
 * MCP Tool: getNeighbors
 * 
 * INPUT: { nodeId: string }
 * 
 * WHY THIS MATTERS:
 * Allows the AI to perform "Graph Traversal". If the AI finds a heading, 
 * it can ask "What is near this heading?" to discover sub-headings or 
 * hero images, enabling it to understand local design context.
 */
export const getNeighbors = async (args: { nodeId: string }) => {
  const { nodeId } = args;
  const node = graphManager.getNode(nodeId);
  
  if (!node) {
    return {
      success: false,
      error: `Node with ID ${nodeId} not found.`
    };
  }

  const edges = graphManager.getEdges(nodeId);
  const neighbors = edges.map(edge => {
    const targetNode = graphManager.getNode(edge.target);
    return {
      targetId: edge.target,
      relation: edge.relation,
      role: targetNode?.role,
      type: targetNode?.type
    };
  });

  return {
    success: true,
    data: {
      nodeId,
      role: node.role,
      neighbors
    }
  };
};
