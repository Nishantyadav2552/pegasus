import type { GraphNode, GraphEdge, BoundingBox } from "./types";

const ALIGNMENT_THRESHOLD = 5;
const PROXIMITY_THRESHOLD = 50;

export function createEdges(nodes: GraphNode[]): GraphEdge[] {
  const edges: GraphEdge[] = [];

  for (let i = 0; i < nodes.length; i++) {
    for (let j = 0; j < nodes.length; j++) {
      if (i === j) continue;

      const nodeA = nodes[i]!;
      const nodeB = nodes[j]!;
      const bbA = getBoundingBox(nodeA);
      const bbB = getBoundingBox(nodeB);

      if (checkOverlap(bbA, bbB)) {
        edges.push({ source: nodeA.id, target: nodeB.id, relation: "OVERLAPS" });
      }

      if (bbA.bottom <= bbB.top + ALIGNMENT_THRESHOLD) {
        edges.push({ source: nodeA.id, target: nodeB.id, relation: "ABOVE" });
      }
      if (bbA.top >= bbB.bottom - ALIGNMENT_THRESHOLD) {
        edges.push({ source: nodeA.id, target: nodeB.id, relation: "BELOW" });
      }
      if (bbA.right <= bbB.left + ALIGNMENT_THRESHOLD) {
        edges.push({ source: nodeA.id, target: nodeB.id, relation: "LEFT_OF" });
      }
      if (bbA.left >= bbB.right - ALIGNMENT_THRESHOLD) {
        edges.push({ source: nodeA.id, target: nodeB.id, relation: "RIGHT_OF" });
      }

      if (
        Math.abs(bbA.centerX - bbB.centerX) < ALIGNMENT_THRESHOLD ||
        Math.abs(bbA.left - bbB.left) < ALIGNMENT_THRESHOLD ||
        Math.abs(bbA.right - bbB.right) < ALIGNMENT_THRESHOLD
      ) {
        edges.push({ source: nodeA.id, target: nodeB.id, relation: "ALIGNED_X" });
      }
      if (
        Math.abs(bbA.centerY - bbB.centerY) < ALIGNMENT_THRESHOLD ||
        Math.abs(bbA.top - bbB.top) < ALIGNMENT_THRESHOLD ||
        Math.abs(bbA.bottom - bbB.bottom) < ALIGNMENT_THRESHOLD
      ) {
        edges.push({ source: nodeA.id, target: nodeB.id, relation: "ALIGNED_Y" });
      }

      if (nodeA.layerIndex === nodeB.layerIndex) {
        const dist = getDistance(bbA, bbB);
        if (dist < PROXIMITY_THRESHOLD) {
          edges.push({ source: nodeA.id, target: nodeB.id, relation: "SAME_LAYER_NEAR" });
        }
      }
    }
  }

  return edges;
}

function getBoundingBox(node: GraphNode): BoundingBox {
  const left = node.position.x;
  const top = node.position.y;
  const right = left + node.size.width;
  const bottom = top + node.size.height;
  return {
    left,
    top,
    right,
    bottom,
    centerX: left + node.size.width / 2,
    centerY: top + node.size.height / 2,
  };
}

function checkOverlap(a: BoundingBox, b: BoundingBox): boolean {
  return !(a.right < b.left || a.left > b.right || a.bottom < b.top || a.top > b.bottom);
}

function getDistance(a: BoundingBox, b: BoundingBox): number {
  const dx = Math.max(0, b.left - a.right, a.left - b.right);
  const dy = Math.max(0, b.top - a.bottom, a.top - b.bottom);
  return Math.sqrt(dx * dx + dy * dy);
}
