import { Type, Image as ImageIcon, Sparkles, Video, Crop, Scissors } from "lucide-react";

export function Sidebar() {
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  const nodes = [
    { type: "text", icon: <Type size={20} />, label: "Text" },
    { type: "image", icon: <ImageIcon size={20} />, label: "Image" },
    { type: "video", icon: <Video size={20} />, label: "Video" },
    { type: "llm", icon: <Sparkles size={20} className="text-yellow-500" />, label: "LLM" },
    { type: "crop", icon: <Crop size={20} />, label: "Crop" },
    { type: "extract", icon: <Scissors size={20} />, label: "Extract" },
  ];

  return (
    <aside className="absolute left-6 top-1/2 -translate-y-1/2 z-10 flex flex-col gap-4 p-3 bg-neutral-900/90 backdrop-blur-xl border border-neutral-800 rounded-2xl shadow-2xl">
      {nodes.map((n) => (
        <div
          key={n.type}
          className="p-3 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-xl cursor-grab active:cursor-grabbing transition-colors group relative"
          onDragStart={(e) => onDragStart(e, n.type)}
          draggable
        >
          {n.icon}
          <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 px-2 py-1 bg-neutral-800 text-white text-xs font-medium rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap">
            {n.label}
          </div>
        </div>
      ))}
    </aside>
  );
}
