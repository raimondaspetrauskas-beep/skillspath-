import * as React from "react";

export function Switch({ checked, onCheckedChange, id }: { checked?: boolean; onCheckedChange?: (c: boolean) => void; id?: string }) {
  return (
    <label className="inline-flex items-center cursor-pointer">
      <input id={id} type="checkbox" className="sr-only" checked={!!checked} onChange={(e) => onCheckedChange?.(e.target.checked)} />
      <span className={`w-10 h-6 flex items-center bg-slate-300 rounded-full p-1 transition-all ${checked ? "bg-slate-900" : ""}`}>
        <span className={`bg-white w-4 h-4 rounded-full transform transition-all ${checked ? "translate-x-4" : ""}`} />
      </span>
    </label>
  );
}
