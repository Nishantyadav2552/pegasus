import React, { useMemo } from 'react';
import ForceGraph2D from 'react-force-graph-2d';

interface GraphNode {
  id: string;
  type: string;
  role: string;
  [key: string]: any;
}

interface GraphEdge {
  source: string;
  target: string;
  relation: string;
}

interface GraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

interface GraphVisualizerProps {
  data: GraphData;
  width?: number;
  height?: number;
}

/**
 * A force-directed graph visualizer for the Canva AI Graph.
 * Uses react-force-graph-2d to render nodes and relationships.
 */
export const GraphVisualizer: React.FC<GraphVisualizerProps> = ({ data, width = 600, height = 400 }) => {
  const forceData = useMemo(() => {
    return {
      nodes: data.nodes.map(n => ({
        id: n.id,
        name: `${n.role} (${n.type})`,
        role: n.role,
        val: n.type === 'text' ? 5 : 8 // Node size based on type
      })),
      links: data.edges.map(e => ({
        source: e.source,
        target: e.target,
        label: e.relation
      }))
    };
  }, [data]);

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'MAIN_HEADING': return '#ff4757';
      case 'SUBTITLE': return '#ffa502';
      case 'BODY_TEXT': return '#2f3542';
      case 'HERO_IMAGE': return '#1e90ff';
      case 'BACKGROUND': return '#70a1ff';
      case 'DECORATION': return '#2ed573';
      default: return '#a4b0be';
    }
  };

  return (
    <div style={{ border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden', background: '#f8f9fa' }}>
      <ForceGraph2D
        graphData={forceData}
        width={width}
        height={height}
        nodeLabel="name"
        nodeColor={node => getRoleColor((node as any).role)}
        linkLabel="label"
        linkDirectionalArrowLength={3}
        linkDirectionalArrowRelPos={1}
        linkCurvature={0.25}
        nodeCanvasObject={(node, ctx, globalScale) => {
          const label = (node as any).name;
          const fontSize = 12 / globalScale;
          ctx.font = `${fontSize}px Sans-Serif`;
          const textWidth = ctx.measureText(label).width;
          const bckgDimensions = [textWidth, fontSize].map(n => n + fontSize * 0.2); // some padding

          ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
          ctx.fillRect(node.x! - bckgDimensions[0] / 2, node.y! - bckgDimensions[1] / 2, bckgDimensions[0], bckgDimensions[1]);

          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = getRoleColor((node as any).role);
          ctx.fillText(label, node.x!, node.y!);
        }}
        nodePointerAreaPaint={(node, color, ctx) => {
          ctx.fillStyle = color;
          const label = (node as any).name;
          const fontSize = 12;
          ctx.font = `${fontSize}px Sans-Serif`;
          const textWidth = ctx.measureText(label).width;
          ctx.fillRect(node.x! - textWidth / 2, node.y! - fontSize / 2, textWidth, fontSize);
        }}
      />
    </div>
  );
};
