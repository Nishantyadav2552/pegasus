import { DesignExportPayload } from "src/types/design-export";

export interface GraphNode {
  id: string;
  type: string;
  role: string;
  position: { x: number; y: number };
  size: { width: number; height: number };
  layerIndex: number;
}

export interface GraphEdge {
  from: string;
  to: string;
  relation: string;
}

export interface GraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

/**
 * Sends exported Canva elements to the backend to generate a design graph.
 */
export const generateDesignGraph = async (payload: DesignExportPayload): Promise<GraphData> => {
  const url = new URL("/generate-graph", BACKEND_HOST);

  const response = await fetch(url.toString(), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ elements: payload.elements }),
  });

  if (!response.ok) {
    throw new Error("Failed to generate design graph");
  }

  return response.json();
};
