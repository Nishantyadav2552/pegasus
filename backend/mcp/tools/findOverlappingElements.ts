import { graphManager } from "../../graph/instance";

/**
 * MCP Tool: findOverlappingElements
 * 
 * INPUT: { nodeId: string }
 * 
 * WHY THIS MATTERS:
 * Overlaps often indicate foreground/background relationships or grouping. 
 * This tool helps the AI understand the layering (Z-index) of the design.
 */
export const findOverlappingElements = async (args: { nodeId: string }) => {
  const { nodeId } = args;
  
  // This utilizes the edge detection logic from GraphManager
  const edges = graphManager.getEdges(nodeId);
  const overlappingNodes = edges
    .filter(e => e.relation === "OVERLAPS")
    .map(e => graphManager.getNode(e.target))
    .filter(n => !!n);

  return {
    success: true,
    data: overlappingNodes.map(n => ({
      id: n!.id,
      role: n!.role,
      layerIndex: n!.layerIndex
    }))
  };
};
