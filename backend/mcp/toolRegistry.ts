import { findMainHeadings } from "./tools/findMainHeadings";
import { getNeighbors } from "./tools/getNeighbors";
import { findAlignedElements } from "./tools/findAlignedElements";
import { findOverlappingElements } from "./tools/findOverlappingElements";
import { getSectionHierarchy } from "./tools/getSectionHierarchy";
import { getNodeDetails } from "./tools/getNodeDetails";
import { getAllNodes } from "./tools/getAllNodes";
import { getAllEdges } from "./tools/getAllEdges";
import { searchNodesByText } from "./tools/searchNodesByText";

/**
 * Tool Registry for the Canva AI MCP Server.
 */
export const tools = [
  {
    name: "get_all_nodes",
    description: "Returns a complete list of all nodes in the design with their basic properties (id, role, type, position, size, etc.).",
    inputSchema: { type: "object", properties: {}, required: [] },
    handler: getAllNodes
  },
  {
    name: "get_all_edges",
    description: "Returns every relationship (edge) in the design graph.",
    inputSchema: { type: "object", properties: {}, required: [] },
    handler: getAllEdges
  },
  {
    name: "get_node_details",
    description: "Returns deep visual details of a specific node (colors, fonts, raw text content) by its ID.",
    inputSchema: {
      type: "object",
      properties: {
        nodeId: { type: "string", description: "The ID of the node to inspect." }
      },
      required: ["nodeId"]
    },
    handler: getNodeDetails
  },
  {
    name: "search_nodes_by_text",
    description: "Search for text nodes that contain a specific string.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "The text to search for." }
      },
      required: ["query"]
    },
    handler: searchNodesByText
  },
  {
    name: "get_neighbors",
    description: "Returns the neighbors and specific relationships of a specific node.",
    inputSchema: {
      type: "object",
      properties: {
        nodeId: { type: "string", description: "The ID of the node to inspect." }
      },
      required: ["nodeId"]
    },
    handler: getNeighbors
  },
  {
    name: "find_main_headings",
    description: "Semantic shortcut to find all elements acting as main headings.",
    inputSchema: { type: "object", properties: {}, required: [] },
    handler: findMainHeadings
  },
  {
    name: "get_section_hierarchy",
    description: "Groups elements into logical design sections (Hero, Content, Background).",
    inputSchema: { type: "object", properties: {}, required: [] },
    handler: getSectionHierarchy
  },
  {
    name: "find_aligned_elements",
    description: "Finds nodes visually aligned with the target node.",
    inputSchema: {
      type: "object",
      properties: {
        nodeId: { type: "string", description: "The ID of the node to check alignment for." }
      },
      required: ["nodeId"]
    },
    handler: findAlignedElements
  },
  {
    name: "find_overlapping_elements",
    description: "Finds nodes that visually overlap with the target node.",
    inputSchema: {
      type: "object",
      properties: {
        nodeId: { type: "string", description: "The ID of the node to check overlaps for." }
      },
      required: ["nodeId"]
    },
    handler: findOverlappingElements
  }
];
