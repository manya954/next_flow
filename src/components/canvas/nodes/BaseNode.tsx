import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BaseNodeProps {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
  selected?: boolean;
}

export function BaseNode({ title, icon, children, className, selected }: BaseNodeProps) {
  return (
    <div
      className={cn(
        "flex flex-col w-[320px] rounded-2xl border bg-neutral-900/90 backdrop-blur-xl shadow-2xl transition-all duration-200 overflow-hidden",
        selected
          ? "border-blue-500/50 shadow-blue-500/20 ring-1 ring-blue-500/50"
          : "border-neutral-800 hover:border-neutral-700",
        className
      )}
    >
      <div className="flex items-center gap-2 px-4 py-3 border-b border-neutral-800 bg-neutral-900/50">
        {icon && <div className="text-neutral-400">{icon}</div>}
        <div className="text-sm font-medium tracking-wide text-neutral-200">{title}</div>
      </div>
      <div className="p-4 flex flex-col gap-3">{children}</div>
    </div>
  );
}
