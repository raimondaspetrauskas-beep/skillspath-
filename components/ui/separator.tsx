import * as React from "react";

export function Separator({ className = "" }: { className?: string }) {
  return <hr className={`border-slate-200 ${className}`} />;
}
