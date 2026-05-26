import { graphManager } from "../../graph/instance";

/**
 * MCP Tool: findAlignedElements
 * 
 * INPUT: { nodeId: string }
 * 
 * WHY THIS MATTERS:
 * Visual alignment is a key design principle. By exposing this as a tool, 
 * the AI can reason about the visual balance and structure of the design 
 * (e.g., "Are these three icons perfectly aligned on the X-axis?").
 */
export const findAlignedElements = async (args: { nodeId: string }) => {
  const { nodeId } = args;
  const alignedNodes = graphManager.findAlignedElements(nodeId);

  return {
    success: true,
    data: alignedNodes.map(n => ({
      id: n.id,
      role: n.role,
      type: n.type,
      position: n.position
    }))
  };
};
