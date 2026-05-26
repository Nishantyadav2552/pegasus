import express from "express";
import { buildGraph } from "../graph/buildGraph";
import { toMermaid } from "../graph/visualizer";
import { graphManager } from "../graph/instance";
import type { ExportedElement } from "../../src/types/design-export";

export const createGraphRouter = () => {
  const router = express.Router();

  router.post("/generate-graph", (req, res) => {
    console.log(`[Router] Received /generate-graph request at ${new Date().toISOString()}`);
    try {
      const { elements } = req.body as { elements: ExportedElement[] };
      console.log(`[Router] Elements received: ${elements?.length || 0}`);

      if (!elements || !Array.isArray(elements)) {
        res.status(400).json({ error: "Missing or invalid elements array" });
        return;
      }

      const graph = buildGraph(elements);
      const mermaid = toMermaid(graph);

      // Populate global manager for MCP tools
      console.log(`[Router] Updating global GraphManager...`);
      graphManager.clearGraph();
      graph.nodes.forEach(node => graphManager.addNode(node));
      graph.edges.forEach(edge => graphManager.addEdge(edge));
      
      // Save to disk for cross-process sync (Express <-> MCP)
      console.log(`[Router] Triggering GraphManager.save()...`);
      graphManager.save();
      console.log(`[Router] GraphManager.save() completed.`);

      res.json({
        ...graph,
        visualization: {
          mermaid: mermaid.trim(),
        },
      });
    } catch (error) {
      console.error("Error generating graph:", error);
      res.status(500).json({ error: "Internal server error during graph generation" });
    }
  });

  return router;
};
