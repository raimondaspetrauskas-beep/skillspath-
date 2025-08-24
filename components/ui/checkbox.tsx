import * as React from "react";

export function Checkbox({ checked, onCheckedChange, id }: { checked?: boolean; onCheckedChange?: (c: boolean) => void; id?: string }) {
  return <input id={id} type="checkbox" checked={!!checked} onChange={(e) => onCheckedChange?.(e.target.checked)} className="h-4 w-4" />;
}
