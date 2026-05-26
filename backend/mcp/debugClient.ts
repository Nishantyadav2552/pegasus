import { graphManager } from "../graph/instance";
import { tools } from "./toolRegistry";

/**
 * A simple debug script to test MCP tools without needing a full MCP client.
 * This directly calls the tool handlers using the shared graph instance.
 */
async function debugMcpTools() {
  console.log("🧪 Starting MCP Tool Debugger...\n");

  // 1. Populate the graph with some test data
  graphManager.addNode({
    id: "h1",
    type: "text",
    role: "MAIN_HEADING",
    position: { x: 100, y: 100 },
    size: { width: 400, height: 80 },
    layerIndex: 1,
    rotation: 0,
    opacity: 1,
    rawData: { text: { content: "Hello Pegasus" } } as any
  });

  graphManager.addNode({
    id: "img1",
    type: "image",
    role: "HERO_IMAGE",
    position: { x: 100, y: 200 },
    size: { width: 400, height: 300 },
    layerIndex: 2,
    rotation: 0,
    opacity: 1,
    rawData: {} as any
  });

  graphManager.addEdge({ source: "h1", target: "img1", relation: "ABOVE" });

  console.log("✅ Graph populated with 2 nodes and 1 edge.\n");

  // 2. Test 'find_main_headings'
  console.log("--- Testing: find_main_headings ---");
  const headingTool = tools.find(t => t.name === "find_main_headings");
  const headingResult = await (headingTool?.handler as any)({});
  console.log(JSON.stringify(headingResult, null, 2), "\n");

  // 3. Test 'get_neighbors'
  console.log("--- Testing: get_neighbors (for h1) ---");
  const neighborTool = tools.find(t => t.name === "get_neighbors");
  const neighborResult = await (neighborTool?.handler as any)({ nodeId: "h1" });
  console.log(JSON.stringify(neighborResult, null, 2), "\n");

  // 4. Test 'get_section_hierarchy'
  console.log("--- Testing: get_section_hierarchy ---");
  const hierarchyTool = tools.find(t => t.name === "get_section_hierarchy");
  const hierarchyResult = await (hierarchyTool?.handler as any)({});
  console.log(JSON.stringify(hierarchyResult, null, 2), "\n");

  console.log("🏁 Debugging complete!");
}

debugMcpTools().catch(console.error);
