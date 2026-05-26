import { graphManager } from "../../graph/instance";

/**
 * MCP Tool: getAllNodes
 * 
 * WHY THIS MATTERS:
 * Provides the LLM with a complete inventory of every element in the design. 
 * This is the "Bird's Eye View" that allows the AI to understand the total 
 * scope before drilling down into specific node details.
 */
export const getAllNodes = async () => {
  const nodes = graphManager.getAllNodes();
  
  return {
    success: true,
    data: nodes.map(n => ({
      id: n.id,
      type: n.type,
      role: n.role,
      layerIndex: n.layerIndex,
      position: n.position,
      size: n.size,
      rotation: n.rotation,
      opacity: n.opacity
    }))
  };
};
