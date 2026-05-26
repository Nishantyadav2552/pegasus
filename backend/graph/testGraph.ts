import { GraphManager } from "./GraphManager";

/**
 * Comprehensive test script for GraphManager operations.
 * This covers mutations, retrieval, semantic queries, and traversal.
 */
async function runTests() {
  console.log("🚀 Starting GraphManager Comprehensive Tests...\n");
  const manager = new GraphManager();

  // --- 1. Testing Mutations (Add) ---
  console.log("--- 1. Testing Mutations (Add) ---");
  manager.addNode({
    id: "h1",
    type: "text",
    role: "MAIN_HEADING",
    position: { x: 100, y: 100 },
    size: { width: 400, height: 80 },
    layerIndex: 10,
    rotation: 0,
    opacity: 1,
    rawData: {} as any
  });

  manager.addNode({
    id: "img1",
    type: "image",
    role: "HERO_IMAGE",
    position: { x: 100, y: 200 },
    size: { width: 400, height: 300 },
    layerIndex: 5,
    rotation: 0,
    opacity: 1,
    rawData: {} as any
  });

  manager.addNode({
    id: "bg1",
    type: "shape",
    role: "BACKGROUND",
    position: { x: 0, y: 0 },
    size: { width: 1920, height: 1080 },
    layerIndex: 0,
    rotation: 0,
    opacity: 1,
    rawData: {} as any
  });

  manager.addEdge({ source: "h1", target: "img1", relation: "ABOVE" });
  manager.addEdge({ source: "bg1", target: "h1", relation: "OVERLAPS" });
  manager.addEdge({ source: "bg1", target: "img1", relation: "OVERLAPS" });
  
  console.log(`Nodes added: ${manager.getAllNodes().length}`);
  console.log(`Edges from bg1: ${manager.getEdges("bg1").length}\n`);

  // --- 2. Testing Retrieval ---
  console.log("--- 2. Testing Retrieval ---");
  const h1 = manager.getNode("h1");
  console.log(`Get h1: ${h1?.role === "MAIN_HEADING" ? "PASS" : "FAIL"}`);
  
  const neighbors = manager.getNeighbors("bg1");
  console.log(`Neighbors of bg1: ${neighbors.map(n => n.id).join(", ")}\n`);

  // --- 3. Testing Semantic Queries ---
  console.log("--- 3. Testing Semantic Queries ---");
  const headings = manager.findMainHeadings();
  console.log(`Find Main Headings: ${headings.length === 1 && headings[0]?.id === "h1" ? "PASS" : "FAIL"}`);

  const heroSections = manager.findHeroSections();
  console.log(`Find Hero Sections: ${heroSections.length === 1 && heroSections[0]?.id === "img1" ? "PASS" : "FAIL"}`);

  const layer0Nodes = manager.getNodesByLayer(0);
  console.log(`Nodes on Layer 0: ${layer0Nodes.length === 1 && layer0Nodes[0]?.id === "bg1" ? "PASS" : "FAIL"}`);

  const nearest = manager.findNearestNode(110, 110);
  console.log(`Nearest to (110,110): ${nearest?.id === "h1" ? "PASS" : "FAIL"}\n`);

  // --- 4. Testing Relationships ---
  console.log("--- 4. Testing Relationships ---");
  const rel = manager.getRelationship("h1", "img1");
  console.log(`Relationship h1 -> img1: ${rel[0]?.relation === "ABOVE" ? "PASS" : "FAIL"}\n`);

  // --- 5. Testing Traversal (BFS/DFS) ---
  console.log("--- 5. Testing Traversal ---");
  console.log("BFS starting from bg1:");
  manager.bfs("bg1", (node) => console.log(` -> Visited: ${node.id} (${node.role})`));

  console.log("\nDFS starting from bg1:");
  manager.dfs("bg1", (node) => console.log(` -> Visited: ${node.id} (${node.role})`));

  const neighborhood = manager.getNeighborhood("bg1", 1);
  console.log(`\nNeighborhood of bg1 (radius 1): ${neighborhood.map(n => n.id).join(", ")}\n`);

  // --- 6. Testing Removal ---
  console.log("--- 6. Testing Removal ---");
  manager.removeEdge("bg1", "h1");
  console.log(`Edge bg1 -> h1 removed. New bg1 neighbor count: ${manager.getNeighbors("bg1").length}`);

  manager.removeNode("img1");
  console.log(`Node img1 removed. Total nodes remaining: ${manager.getAllNodes().length}`);
  console.log(`Edges from bg1 after img1 removal: ${manager.getEdges("bg1").length}\n`);

  // --- 7. Final Clear ---
  console.log("--- 7. Final Clear ---");
  manager.clearGraph();
  console.log(`Graph cleared. Node count: ${manager.getAllNodes().length}\n`);

  console.log("✅ All tests completed!");
}

runTests().catch(console.error);
