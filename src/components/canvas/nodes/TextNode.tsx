import { Handle, Position, NodeProps } from "@xyflow/react";
import { BaseNode } from "./BaseNode";
import { Type } from "lucide-react";

export function TextNode({ data, selected }: NodeProps) {
  return (
    <BaseNode title="Text Prompt" icon={<Type size={16} />} selected={selected}>
      <Handle type="target" position={Position.Left} className="w-3 h-3 bg-neutral-600 border-2 border-neutral-900" />
      <div className="flex flex-col gap-2">
        <textarea
          className="w-full h-24 p-3 text-sm bg-neutral-950 border border-neutral-800 rounded-lg text-neutral-200 placeholder:text-neutral-600 focus:outline-none focus:ring-1 focus:ring-blue-500/50 focus:border-blue-500/50 resize-none transition-all"
          placeholder="Enter prompt text here..."
          defaultValue={data.text as string}
        />
      </div>
      <Handle type="source" position={Position.Right} className="w-3 h-3 bg-blue-500 border-2 border-neutral-900" />
    </BaseNode>
  );
}
