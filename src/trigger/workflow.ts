import { task } from "@trigger.dev/sdk/v3";

export const executeWorkflow = task({
  id: "execute-workflow",
  run: async (payload: { runId: string; nodes: any[]; edges: any[] }) => {
    const { runId, nodes, edges } = payload;
    const nodeResults: Record<string, any> = {};

    const executeNode = async (nodeId: string): Promise<any> => {
      // If already processed, return result immediately
      if (nodeResults[nodeId]) return nodeResults[nodeId];

      const node = nodes.find((n) => n.id === nodeId);
      if (!node) throw new Error(`Node ${nodeId} not found`);

      const incomingEdges = edges.filter((e) => e.target === nodeId);
      const dependencyPromises = incomingEdges.map((edge) => executeNode(edge.source));
      const inputs = await Promise.all(dependencyPromises);

      // Update NodeRun Status to RUNNING (database update step pending)
      let result;
      try {
        switch (node.type) {
          case "llm-gemini":
            result = { output: `Simulating Gemini API Run for ${nodeId}` };
            break;
          case "image-upload":
            result = { output: `Simulating Image Process for ${nodeId}` };
            break;
          default:
            result = { output: `Processed ${node.type}` };
        }
        
        nodeResults[nodeId] = result.output;
        // Update NodeRun Status -> COMPLETED (database update step pending)
        return result.output;
      } catch (error) {
        // Update NodeRun Status -> FAILED (database update step pending)
        throw error;
      }
    };

    // Find all terminal nodes (nodes with 0 out-degree) and run them
    const terminalNodes = nodes.filter((n) => !edges.some((e) => e.source === n.id));
    await Promise.all(terminalNodes.map((node) => executeNode(node.id)));

    return { success: true, results: nodeResults };
  },
});
