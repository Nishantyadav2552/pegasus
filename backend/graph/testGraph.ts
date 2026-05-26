import { GraphManager } from "./GraphManager";

const manager = new GraphManager();

manager.addNode({
  id: "heading",
  type: "text",
  role: "MAIN_HEADING",
  position: { x: 100, y: 100 },
  size: { width: 300, height: 100 },
  layerIndex: 1,
  rotation: 0,
  opacity: 1,
  metadata: {},
  rawData: {} as any
});

manager.addNode({
  id: "subtitle",
  type: "text",
  role: "SUBTITLE",
  position: { x: 100, y: 250 },
  size: { width: 300, height: 50 },
  layerIndex: 2,
  rotation: 0,
  opacity: 1,
  metadata: {},
  rawData: {} as any
});

manager.addEdge({
  source: "heading",
  target: "subtitle",
  relation: "ABOVE",
  weight: 1
});

console.log(manager.getNode("heading"));

console.log(
  manager.getNeighbors("heading")
);
