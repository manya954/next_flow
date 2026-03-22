import { Handle, Position, NodeProps, useReactFlow } from "@xyflow/react";
import { BaseNode } from "./BaseNode";
import { Image as ImageIcon, UploadCloud } from "lucide-react";
import { useRef, ChangeEvent } from "react";

export function ImageNode({ id, data, selected }: NodeProps) {
  const { updateNodeData } = useReactFlow();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      updateNodeData(id, { url, file });
    }
  };

  return (
    <BaseNode title="Image Asset" icon={<ImageIcon size={16} />} selected={selected}>
      <Handle type="target" position={Position.Left} className="w-3 h-3 bg-neutral-600 border-2 border-neutral-900" />
      <div className="flex flex-col gap-2 relative">
        <input 
          type="file" 
          accept="image/*" 
          className="hidden" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
        />
        {data.url ? (
          <div className="relative group/image rounded-lg overflow-hidden border border-neutral-800 h-32 w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={data.url as string} alt="Node Image" className="w-full h-full object-cover transition-transform duration-300 group-hover/image:scale-105" />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/image:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
              <button 
                className="px-3 py-1.5 bg-neutral-900 border border-neutral-700 rounded-md text-xs font-medium text-white hover:bg-neutral-800 transition-colors"
                onClick={() => fileInputRef.current?.click()}
              >
                Change Image
              </button>
            </div>
          </div>
        ) : (
          <div 
            className="w-full h-32 flex flex-col gap-2 items-center justify-center rounded-lg border-2 border-dashed border-neutral-700 bg-neutral-950/50 hover:bg-neutral-900 hover:border-neutral-600 transition-colors cursor-pointer group"
            onClick={() => fileInputRef.current?.click()}
          >
            <UploadCloud size={20} className="text-neutral-500 group-hover:text-blue-400 transition-colors" />
            <div className="text-xs text-neutral-500 font-medium group-hover:text-neutral-400 transition-colors">Click to upload</div>
          </div>
        )}
      </div>
      <Handle type="source" position={Position.Right} className="w-3 h-3 bg-purple-500 border-2 border-neutral-900" />
    </BaseNode>
  );
}
