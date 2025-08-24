import * as React from "react";

export function Badge({ children, className = "", variant }: { children: React.ReactNode; className?: string; variant?: "secondary" | "default" }) {
  const v = variant === "secondary" ? "bg-slate-100 text-slate-900 border" : "bg-slate-900 text-white";
  return <span className={`inline-flex items-center px-2.5 py-1 text-xs rounded-md ${v} ${className}`}>{children}</span>;
}
