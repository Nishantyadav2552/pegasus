import fs from "fs";
import path from "path";
import { GraphStore } from "./graphStore";
import { GraphNode, GraphEdge, SemanticRole } from "./types";
import * as queries from "./graphQueries";
import * as traversal from "./graphTraversal";

/**
 * GraphManager is the central orchestration layer for the design knowledge graph.
 * 
 * ARCHITECTURE ROLE:
 * This class acts as a Facade. Future AI agents or MCP (Model Context Protocol) 
 * tools will interact ONLY with this manager, never with the raw storage. 
 * This ensures data integrity and allows us to swap the underlying storage 
 * (e.g., to Neo4j) without breaking the AI's tool-calling logic.
 */
export class GraphManager {
  private store: GraphStore;
  // Use a stable path relative to this file's directory
  private PERSIST_PATH = path.join(__dirname, "..", "..", "data", "graph-state.json");

  constructor() {
    this.store = new GraphStore();
  }

  /**
   * Persists the current graph state to disk.
   * This is used to share data between the Express server and the MCP server.
   */
  public save(): void {
    const data = this.store.toJSON();
    const dir = path.dirname(this.PERSIST_PATH);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(this.PERSIST_PATH, JSON.stringify(data, null, 2), "utf-8");
    console.error(`[GraphManager] SAVED ${data.nodes.length} nodes to: ${this.PERSIST_PATH} at ${new Date().toISOString()}`);
  }

  /**
   * Loads the graph state from disk.
   */
  public load(): void {
    if (!fs.existsSync(this.PERSIST_PATH)) {
      console.error(`[GraphManager] Persist file not found at: ${this.PERSIST_PATH}`);
      return;
    }
    try {
      const stats = fs.statSync(this.PERSIST_PATH);
      const content = fs.readFileSync(this.PERSIST_PATH, "utf-8");
      const data = JSON.parse(content);
      this.store.fromJSON(data);
      console.error(`[GraphManager] LOADED ${data.nodes.length} nodes from: ${this.PERSIST_PATH} (Last Modified: ${stats.mtime.toISOString()})`);
    } catch (error) {
      console.error("Failed to load graph state from disk:", error);
    }
  }

  // --- Core Mutation Methods ---

  public addNode(node: GraphNode): void {
    this.store.setNode(node);
  }

  public addEdge(edge: GraphEdge): void {
    this.store.addEdge(edge);
  }

  public removeNode(id: string): void {
    this.store.deleteNode(id);
  }

  public removeEdge(source: string, target: string, relation?: string): void {
    this.store.deleteEdge(source, target, relation);
  }

  public clearGraph(): void {
    this.store.clear();
  }

  // --- Core Retrieval Methods ---

  public getNode(id: string): GraphNode | undefined {
    return this.store.getNode(id);
  }

  public getAllNodes(): GraphNode[] {
    return this.store.getAllNodes();
  }

  /**
   * Returns all outgoing edges for a node (Adjacency List lookup).
   */
  public getEdges(nodeId: string): GraphEdge[] {
    return this.store.getEdges(nodeId);
  }

  /**
   * Returns nodes connected to the given node.
   */
  public getNeighbors(nodeId: string): GraphNode[] {
    return this.store.getEdges(nodeId)
      .map(edge => this.store.getNode(edge.target))
      .filter((n): n is GraphNode => !!n);
  }

  /**
   * Returns the relationship(s) from a source node to a target node.
   */
  public getRelationship(sourceId: string, targetId: string): GraphEdge[] {
    return this.store.getEdges(sourceId).filter(edge => edge.target === targetId);
  }

  // --- High-Level Semantic Queries ---

  public findByRole(role: SemanticRole): GraphNode[] {
    return queries.findByRole(this.store, role);
  }

  public findByType(type: string): GraphNode[] {
    return queries.findByType(this.store, type);
  }

  public findMainHeadings(): GraphNode[] {
    return queries.findMainHeadings(this.store);
  }

  public findHeroSections(): GraphNode[] {
    return queries.findHeroSections(this.store);
  }

  public findAlignedElements(nodeId: string): GraphNode[] {
    return queries.findAlignedElements(this.store, nodeId);
  }

  public getNodesByLayer(layerIndex: number): GraphNode[] {
    return queries.getNodesByLayer(this.store, layerIndex);
  }

  public findNearestNode(x: number, y: number): GraphNode | undefined {
    return queries.findNearestNode(this.store, x, y);
  }

  // --- Traversal Methods ---

  public bfs(startNodeId: string, callback: (node: GraphNode) => void): void {
    traversal.bfs(this.store, startNodeId, callback);
  }

  public dfs(startNodeId: string, callback: (node: GraphNode) => void): void {
    traversal.dfs(this.store, startNodeId, callback);
  }

  public getNeighborhood(centerNodeId: string, radius: number = 1): GraphNode[] {
    return traversal.getNeighborhood(this.store, centerNodeId, radius);
  }
}

/**
 * EXAMPLE USAGE:
 * 
 * const manager = new GraphManager();
 * 
 * // Add nodes
 * manager.addNode({ id: "h1", role: "MAIN_HEADING", type: "text", ... });
 * manager.addNode({ id: "img1", role: "HERO_IMAGE", type: "image", ... });
 * 
 * // Add relationship
 * manager.addEdge({ source: "h1", target: "img1", relation: "ABOVE" });
 * 
 * // Query
 * const headings = manager.findMainHeadings();
 * const neighbors = manager.getNeighbors("h1");
 */
