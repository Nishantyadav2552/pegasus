import { graphManager } from "../../graph/instance";

/**
 * MCP Tool: getSectionHierarchy
 * 
 * WHY THIS MATTERS:
 * Designs are composed of logical "sections" (e.g., Header, Footer, Hero). 
 * This tool performs higher-level semantic reasoning to group nodes together, 
 * providing the AI with a macro view of the layout.
 */
export const getSectionHierarchy = async () => {
  const allNodes = graphManager.getAllNodes();
  
  const sections = {
    hero: allNodes.filter(n => n.role === "HERO_IMAGE" || n.role === "MAIN_HEADING"),
    background: allNodes.filter(n => n.role === "BACKGROUND"),
    content: allNodes.filter(n => n.role === "BODY_TEXT" || n.role === "SUBTITLE"),
    decorations: allNodes.filter(n => n.role === "DECORATION")
  };

  return {
    success: true,
    data: {
      heroSection: sections.hero.map(n => n.id),
      backgroundSection: sections.background.map(n => n.id),
      contentSection: sections.content.map(n => n.id),
      decorationCount: sections.decorations.length
    }
  };
};
