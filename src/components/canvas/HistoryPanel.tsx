import { Play, RotateCcw, Activity } from "lucide-react";

export function HistoryPanel() {
  return (
    <aside className="absolute right-6 top-24 bottom-6 w-80 z-10 flex flex-col bg-neutral-900/90 backdrop-blur-xl border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden">
      <div className="p-4 border-b border-neutral-800 flex items-center justify-between bg-neutral-900/50">
        <div className="flex items-center gap-2 text-white font-medium">
          <Activity size={18} className="text-blue-500" />
          <span>Execution History</span>
        </div>
        <div className="flex gap-2">
          <button className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-lg transition-colors">
            <RotateCcw size={16} />
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors shadow-lg shadow-blue-500/20">
            <Play size={14} /> Run
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
        {/* Mock history items */}
        <div className="p-3 bg-neutral-950 border border-neutral-800 rounded-xl flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-neutral-400">2 mins ago</span>
            <span className="px-2 py-0.5 bg-green-500/10 text-green-400 rounded-full font-medium">Success</span>
          </div>
          <div className="text-sm text-neutral-200">Generated Cyberpunk City</div>
        </div>
        <div className="p-3 bg-neutral-950 border border-neutral-800 rounded-xl flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-neutral-400">1 hour ago</span>
            <span className="px-2 py-0.5 bg-red-500/10 text-red-400 rounded-full font-medium">Failed</span>
          </div>
          <div className="text-sm text-neutral-200">Analysis: Input Missing</div>
        </div>
      </div>
    </aside>
  );
}
