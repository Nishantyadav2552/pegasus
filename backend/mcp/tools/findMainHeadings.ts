import { graphManager } from "../../graph/instance";

/**
 * MCP Tool: findMainHeadings
 * 
 * WHY THIS MATTERS:
 * Instead of giving the AI a raw list of all elements, we provide a tool 
 * that filters for the most semantically significant elements. 
 * This reduces context window usage and focuses the AI on the design hierarchy.
 */
export const findMainHeadings = async () => {
  const nodes = graphManager.findMainHeadings();
  
  return {
    success: true,
    data: nodes.map(n => ({
      id: n.id,
      text: (n.rawData as any).text?.content,
      position: n.position,
      role: n.role
    }))
  };
};
