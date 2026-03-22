import { create } from "zustand";
import {
  Connection,
  Edge,
  EdgeChange,
  Node,
  NodeChange,
  addEdge,
  OnNodesChange,
  OnEdgesChange,
  OnConnect,
  applyNodeChanges,
  applyEdgeChanges,
} from "@xyflow/react";

type WorkflowState = {
  nodes: Node[];
  edges: Edge[];
  onNodesChange: OnNodesChange;
  onEdgesChange: OnEdgesChange;
  onConnect: OnConnect;
  setNodes: (nodes: Node[]) => void;
  setEdges: (edges: Edge[]) => void;
};

export const useWorkflowStore = create<WorkflowState>((set, get) => ({
  nodes: [
    {
      id: "text-1",
      type: "text",
      data: { text: "A futuristic cyberpunk city with neon lights and flying cars, high detailed, 8k" },
      position: { x: 100, y: 150 },
    },
    {
      id: "image-1",
      type: "image",
      data: {},
      position: { x: 100, y: 350 },
    },
    {
      id: "llm-1",
      type: "llm",
      data: { systemPrompt: "You are an expert prompt engineer. Enhance the provided base prompt into a more descriptive and creative version." },
      position: { x: 500, y: 200 },
    },
  ],
  edges: [
    { id: "e-text-llm", source: "text-1", target: "llm-1", animated: true },
    { id: "e-img-llm", source: "image-1", target: "llm-1", animated: true }
  ],
  onNodesChange: (changes: NodeChange[]) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
  },
  onEdgesChange: (changes: EdgeChange[]) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },
  onConnect: (connection: Connection) => {
    set({
      edges: addEdge(connection, get().edges),
    });
  },
  setNodes: (nodes: Node[]) => set({ nodes }),
  setEdges: (edges: Edge[]) => set({ edges }),
}));
