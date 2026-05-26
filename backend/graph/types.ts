import type { ExportedElement } from "../../src/types/design-export";

export type SemanticRole =
  | "MAIN_HEADING"
  | "SUBTITLE"
  | "BODY_TEXT"
  | "HERO_IMAGE"
  | "DECORATION"
  | "BACKGROUND"
  | "UNKNOWN";

export type RelationType =
  | "ABOVE"
  | "BELOW"
  | "LEFT_OF"
  | "RIGHT_OF"
  | "ALIGNED_X"
  | "ALIGNED_Y"
  | "OVERLAPS"
  | "SAME_LAYER_NEAR";

export interface GraphNode {
  id: string;
  type: "text" | "image" | "shape" | "other";
  role: SemanticRole;
  position: { x: number; y: number };
  size: { width: number; height: number };
  layerIndex: number;
  rotation: number;
  opacity: number;
  metadata?: Record<string, any>;
  rawData: ExportedElement;
}

export interface GraphEdge {
  source: string;
  target: string;
  relation: RelationType;
  weight?: number;
  metadata?: Record<string, any>;
}

export interface Graph {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export interface BoundingBox {
  left: number;
  top: number;
  right: number;
  bottom: number;
  centerX: number;
  centerY: number;
}

/**
 * Adjacency List structure for efficient graph traversal.
 * Maps node ID to its outgoing edges.
 */
export type AdjacencyList = Record<string, GraphEdge[]>;
