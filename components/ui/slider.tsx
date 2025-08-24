import * as React from "react";
export function Slider({ value, onValueChange, min=0, max=100, step=1, className }: { value: number[]; onValueChange: (v: number[]) => void; min?: number; max?: number; step?: number; className?: string; }) {
  const v = value?.[0] ?? 0;
  return (<input type="range" className={className} min={min} max={max} step={step} value={v} onChange={(e)=>onValueChange([Number(e.target.value)])} />);
}
