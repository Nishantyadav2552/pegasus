import { GraphNode, GraphEdge } from "./types";

/**
 * GraphStore provides an efficient in-memory storage for graph nodes and edges.
 * 
 * WHY USE MAPS?
 * Maps provide O(1) average time complexity for lookups, insertions, and deletions.
 * Using arrays would require O(n) scans for every query, which doesn't scale for complex designs.
 * 
 * WHY ADJACENCY LISTS?
 * An adjacency list (mapping node IDs to their outgoing edges) is the standard
 * for efficient graph traversal. It allows us to find neighbors of a node instantly
 * without scanning the entire edge set (O(1) vs O(E)).
 */
export class GraphStore {
  private nodes: Map<string, GraphNode> = new Map();
  private adjacencyList: Map<string, GraphEdge[]> = new Map();

  /**
   * Adds or updates a node in the graph.
   */
  public setNode(node: GraphNode): void {
    this.nodes.set(node.id, node);
    if (!this.adjacencyList.has(node.id)) {
      this.adjacencyList.set(node.id, []);
    }
  }

  /**
   * Retrieves a node by its ID.
   */
  public getNode(id: string): GraphNode | undefined {
    return this.nodes.get(id);
  }

  /**
   * Removes a node and all its associated edges.
   */
  public deleteNode(id: string): void {
    this.nodes.delete(id);
    this.adjacencyList.delete(id);
    
    // Remove edges pointing to this node from other nodes
    for (const [sourceId, edges] of this.adjacencyList.entries()) {
      const filteredEdges = edges.filter(edge => edge.target !== id);
      this.adjacencyList.set(sourceId, filteredEdges);
    }
  }

  /**
   * Adds an edge between nodes.
   */
  public addEdge(edge: GraphEdge): void {
    const edges = this.adjacencyList.get(edge.source) || [];
    // Prevent duplicate edges with same relation to same target
    if (!edges.some(e => e.target === edge.target && e.relation === edge.relation)) {
      edges.push(edge);
      this.adjacencyList.set(edge.source, edges);
    }
  }

  /**
   * Removes a specific edge.
   */
  public deleteEdge(source: string, target: string, relation?: string): void {
    const edges = this.adjacencyList.get(source);
    if (edges) {
      const filteredEdges = edges.filter(edge => 
        edge.target !== target || (relation && edge.relation !== relation)
      );
      this.adjacencyList.set(source, filteredEdges);
    }
  }

  /**
   * Returns all nodes.
   */
  public getAllNodes(): GraphNode[] {
    return Array.from(this.nodes.values());
  }

  /**
   * Returns all edges for a specific node.
   */
  public getEdges(nodeId: string): GraphEdge[] {
    return this.adjacencyList.get(nodeId) || [];
  }

  /**
   * Clears the entire graph.
   */
  public clear(): void {
    this.nodes.clear();
    this.adjacencyList.clear();
  }

  /**
   * Serializes the store to a plain object for JSON persistence.
   */
  public toJSON() {
    return {
      nodes: Array.from(this.nodes.values()),
      edges: Array.from(this.adjacencyList.values()).flat(),
    };
  }

  /**
   * Rehydrates the store from a plain object.
   */
  public fromJSON(data: { nodes: GraphNode[]; edges: GraphEdge[] }) {
    this.clear();
    data.nodes.forEach(node => this.setNode(node));
    data.edges.forEach(edge => this.addEdge(edge));
  }
}
