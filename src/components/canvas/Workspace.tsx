"use client";

import { useCallback, useMemo, useRef } from "react";
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  BackgroundVariant,
  Panel,
  ReactFlowProvider,
  useReactFlow,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useWorkflowStore } from "@/store/workflowStore";
import { TextNode } from "./nodes/TextNode";
import { ImageNode } from "./nodes/ImageNode";
import { LLMNode } from "./nodes/LLMNode";
import { Sidebar } from "./Sidebar";
import { HistoryPanel } from "./HistoryPanel";

function Flow() {
  const { nodes, edges, onNodesChange, onEdgesChange, onConnect, setNodes } = useWorkflowStore();
  const { screenToFlowPosition } = useReactFlow();
  const reactFlowWrapper = useRef<HTMLDivElement>(null);

  const nodeTypes = useMemo(() => ({
    text: TextNode,
    image: ImageNode,
    llm: LLMNode,
  }), []);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const type = event.dataTransfer.getData("application/reactflow");
      if (!type) return;

      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode = {
        id: `${type}-${Date.now()}`,
        type,
        position,
        data: { },
      };

      setNodes([...nodes, newNode]);
    },
    [nodes, setNodes, screenToFlowPosition]
  );

  return (
    <div className="w-full h-full relative" ref={reactFlowWrapper}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        fitView
        className="bg-neutral-950"
        colorMode="dark"
        proOptions={{ hideAttribution: true }}
      >
        <Background variant={BackgroundVariant.Dots} gap={24} size={2} color="#333" />
        <Controls 
          className="bg-neutral-900 border-neutral-800 fill-white" 
          showInteractive={false} 
        />
        <MiniMap 
          nodeStrokeColor="#555"
          nodeColor="#222"
          maskColor="rgba(0, 0, 0, 0.7)"
          className="bg-neutral-900 border border-neutral-800 rounded-lg overflow-hidden shadow-xl"
        />
        <Panel position="top-left" className="m-6 ml-24">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 shadow-lg shadow-purple-500/20" />
            <div className="text-xl font-bold tracking-tight text-white/90">NextFlow</div>
          </div>
        </Panel>
      </ReactFlow>
      
      <Sidebar />
      <HistoryPanel />
    </div>
  );
}

export default function Workspace() {
  return (
    <ReactFlowProvider>
      <Flow />
    </ReactFlowProvider>
  );
}
