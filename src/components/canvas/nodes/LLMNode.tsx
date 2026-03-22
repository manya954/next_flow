import { Handle, Position, NodeProps } from "@xyflow/react";
import { BaseNode } from "./BaseNode";
import { Sparkles } from "lucide-react";

export function LLMNode({ data, selected }: NodeProps) {
  return (
    <BaseNode title="Gemini 1.5 Pro" icon={<Sparkles size={16} className="text-yellow-500" />} selected={selected}>
      <Handle type="target" position={Position.Left} className="w-3 h-3 bg-indigo-500 border-2 border-neutral-900" />
      <div className="flex flex-col gap-2">
        <div className="text-xs font-medium text-neutral-400">System Prompt</div>
        <textarea
          className="w-full h-16 p-2 text-xs bg-neutral-950 border border-neutral-800 rounded-lg text-neutral-200 placeholder:text-neutral-600 focus:outline-none focus:ring-1 focus:ring-yellow-500/50 resize-none"
          placeholder="You are a helpful assistant..."
          defaultValue={data.systemPrompt as string}
        />
        <div className="text-xs font-medium text-neutral-400 mt-2">Input</div>
        <div className="w-full h-10 p-2 text-xs bg-neutral-950/50 border border-neutral-800/50 rounded-lg text-neutral-600 flex items-center italic">
          Waits for node input
        </div>
      </div>
      <Handle type="source" position={Position.Right} className="w-3 h-3 bg-yellow-400 border-2 border-neutral-900" />
    </BaseNode>
  );
}
