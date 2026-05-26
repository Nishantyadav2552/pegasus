import { graphManager } from "../../graph/instance";

/**
 * MCP Tool: searchNodesByText
 * 
 * INPUT: { query: string }
 * 
 * WHY THIS MATTERS:
 * In a complex design, the AI might want to find something specific like 
 * "the text box that mentions pricing". This tool enables semantic search 
 * within the design graph.
 */
export const searchNodesByText = async (args: { query: string }) => {
  const { query } = args;
  const allNodes = graphManager.getAllNodes();
  const lowercaseQuery = query.toLowerCase();

  const results = allNodes.filter(n => {
    if (n.type !== "text") return false;
    const content = (n.rawData as any).text?.content || "";
    return content.toLowerCase().includes(lowercaseQuery);
  });

  return {
    success: true,
    data: results.map(n => ({
      id: n.id,
      role: n.role,
      content: (n.rawData as any).text?.content
    }))
  };
};
