import * as React from "react";
export function Switch({ id, checked, onCheckedChange }: { id?: string; checked?: boolean; onCheckedChange?: (c?: boolean)=>void }) {
  return <input id={id} type="checkbox" role="switch" className="h-4 w-8" checked={!!checked} onChange={(e)=>onCheckedChange && onCheckedChange(e.target.checked)} />;
}
