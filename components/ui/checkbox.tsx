import * as React from "react";
export function Checkbox({ id, checked, onCheckedChange }: { id?: string; checked?: boolean; onCheckedChange?: (c?: boolean)=>void }) {
  return <input id={id} type="checkbox" className="h-4 w-4" checked={!!checked} onChange={(e)=>onCheckedChange && onCheckedChange(e.target.checked)} />;
}
