import type { ExportedElement } from "../../src/types/design-export";
import type { GraphNode } from "./types";

export function createNodes(elements: ExportedElement[]): GraphNode[] {
  return elements.map((el) => {
    let type: GraphNode["type"] = "other";
    if (el.type === "text") type = "text";
    else if (el.type === "image") type = "image";
    else if (el.type === "shape" || el.type === "rect") type = "shape";

    return {
      id: el.id,
      type,
      role: "UNKNOWN",
      position: { x: el.position.x, y: el.position.y },
      size: { width: el.width, height: el.height },
      layerIndex: el.layerIndex,
      rotation: el.rotation,
      opacity: el.opacity,
      rawData: el,
    };
  });
}
