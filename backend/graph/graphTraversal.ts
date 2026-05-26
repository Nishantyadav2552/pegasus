import { GraphStore } from "./graphStore";
import { GraphNode } from "./types";

/**
 * Graph traversal algorithms.
 * 
 * Traversal allows the AI to "walk" the design, discovering related elements 
 * based on spatial or semantic hierarchy.
 */

/**
 * Breadth-First Search (BFS)
 * Good for finding the closest nodes in terms of relationships.
 */
export function bfs(
  store: GraphStore,
  startNodeId: string,
  visit: (node: GraphNode) => void
): void {
  const queue: string[] = [startNodeId];
  const visited = new Set<string>();

  while (queue.length > 0) {
    const nodeId = queue.shift()!;
    if (visited.has(nodeId)) continue;

    const node = store.getNode(nodeId);
    if (!node) continue;

    visit(node);
    visited.add(nodeId);

    const neighbors = store.getEdges(nodeId);
    for (const edge of neighbors) {
      if (!visited.has(edge.target)) {
        queue.push(edge.target);
      }
    }
  }
}

/**
 * Depth-First Search (DFS)
 * Good for exploring deep nested hierarchies or complete paths.
 */
export function dfs(
  store: GraphStore,
  startNodeId: string,
  visit: (node: GraphNode) => void
): void {
  const visited = new Set<string>();

  function traverse(nodeId: string) {
    if (visited.has(nodeId)) return;
    
    const node = store.getNode(nodeId);
    if (!node) return;

    visit(node);
    visited.add(nodeId);

    const neighbors = store.getEdges(nodeId);
    for (const edge of neighbors) {
      traverse(edge.target);
    }
  }

  traverse(startNodeId);
}

/**
 * Retrieves a neighborhood of nodes within a certain number of hops.
 */
export function getNeighborhood(
  store: GraphStore,
  centerNodeId: string,
  radius: number
): GraphNode[] {
  const neighborhood: GraphNode[] = [];
  const visited = new Map<string, number>(); // ID -> distance
  const queue: [string, number][] = [[centerNodeId, 0]];

  while (queue.length > 0) {
    const [nodeId, dist] = queue.shift()!;
    if (visited.has(nodeId) && visited.get(nodeId)! <= dist) continue;

    const node = store.getNode(nodeId);
    if (!node) continue;

    if (!visited.has(nodeId)) {
      neighborhood.push(node);
    }
    visited.set(nodeId, dist);

    if (dist < radius) {
      const neighbors = store.getEdges(nodeId);
      for (const edge of neighbors) {
        queue.push([edge.target, dist + 1]);
      }
    }
  }

  return neighborhood;
}
