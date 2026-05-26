import { graphManager } from "../../graph/instance";

/**
 * MCP Tool: getNodeDetails
 * 
 * INPUT: { nodeId: string }
 * 
 * WHY THIS MATTERS:
 * Beyond just structural relationships, the AI needs to understand the 
 * "look and feel" of the design. This tool extracts specific visual 
 * properties like colors, fonts, and opacity from the raw Canva data.
 */
export const getNodeDetails = async (args: { nodeId: string }) => {
  const { nodeId } = args;
  const node = graphManager.getNode(nodeId);
  
  if (!node) {
    return {
      success: false,
      error: `Node with ID ${nodeId} not found.`
    };
  }

  const raw = node.rawData as any;
  const details: any = {
    id: node.id,
    type: node.type,
    role: node.role,
    opacity: node.opacity,
    rotation: node.rotation,
    position: node.position,
    size: node.size
  };

  // Extract Text-specific styling
  if (node.type === "text" && raw.text) {
    details.textStyles = {
      content: raw.text.content,
      fontSize: raw.text.fontSize,
      fontFamily: raw.text.fontFamily,
      color: raw.text.color,
      fontWeight: raw.text.fontWeight,
      alignment: raw.text.alignment
    };
  }

  // Extract Image/Shape-specific styling
  if (node.type === "image" && raw.image) {
    details.imageDetails = {
      altText: raw.image.altText,
      dimensions: raw.image.dimensions
    };
  }

  if ((node.type === "shape" || (node as any).type === "rect") && raw.shape) {
    details.shapeStyles = {
      fillColor: raw.shape.fillColor,
      borderColor: raw.shape.borderColor,
      borderWidth: raw.shape.borderWidth
    };
  }

  return {
    success: true,
    data: details
  };
};
