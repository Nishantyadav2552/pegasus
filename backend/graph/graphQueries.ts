import { GraphStore } from "./graphStore";
import { GraphNode, SemanticRole } from "./types";

/**
 * Reusable graph query functions.
 * These functions provide high-level semantic and spatial lookups.
 */

export const findByRole = (store: GraphStore, role: SemanticRole): GraphNode[] => {
  return store.getAllNodes().filter(node => node.role === role);
};

export const findByType = (store: GraphStore, type: string): GraphNode[] => {
  return store.getAllNodes().filter(node => node.type === type);
};

export const getNodesByLayer = (store: GraphStore, layerIndex: number): GraphNode[] => {
  return store.getAllNodes().filter(node => node.layerIndex === layerIndex);
};

export const findMainHeadings = (store: GraphStore): GraphNode[] => {
  return findByRole(store, "MAIN_HEADING");
};

export const findHeroSections = (store: GraphStore): GraphNode[] => {
  return findByRole(store, "HERO_IMAGE");
};

export const findDecorationElements = (store: GraphStore): GraphNode[] => {
  return findByRole(store, "DECORATION");
};

/**
 * Finds nodes that are spatially aligned with a target node.
 */
export const findAlignedElements = (store: GraphStore, nodeId: string): GraphNode[] => {
  const edges = store.getEdges(nodeId);
  const alignedIds = edges
    .filter(e => e.relation === "ALIGNED_X" || e.relation === "ALIGNED_Y")
    .map(e => e.target);
  
  return alignedIds
    .map(id => store.getNode(id))
    .filter((n): n is GraphNode => !!n);
};

/**
 * Finds nodes that overlap with a target node.
 */
export const findOverlappingElements = (store: GraphStore, nodeId: string): GraphNode[] => {
  const edges = store.getEdges(nodeId);
  const overlappingIds = edges
    .filter(e => e.relation === "OVERLAPS")
    .map(e => e.target);
  
  return overlappingIds
    .map(id => store.getNode(id))
    .filter((n): n is GraphNode => !!n);
};

/**
 * Finds the node nearest to a specific coordinate.
 */
export const findNearestNode = (
  store: GraphStore,
  x: number,
  y: number
): GraphNode | undefined => {
  let nearest: GraphNode | undefined;
  let minDist = Infinity;

  for (const node of store.getAllNodes()) {
    const dx = node.position.x - x;
    const dy = node.position.y - y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < minDist) {
      minDist = dist;
      nearest = node;
    }
  }

  return nearest;
};
