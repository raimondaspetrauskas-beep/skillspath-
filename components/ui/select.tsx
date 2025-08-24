import * as React from "react";
function cx(...cls: (string | undefined | false)[]) { return cls.filter(Boolean).join(" "); }
type CtxT = { value?: string; onValueChange?: (v: string) => void; open: boolean; setOpen: (o: boolean) => void; setLabel: (l: string) => void; label?: string; };
const Ctx = React.createContext<CtxT | null>(null);
export function Select({ value, onValueChange, children }: { value?: string; onValueChange?: (v: string)=>void; children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  const [label, setLabel] = React.useState<string | undefined>(undefined);
  return <Ctx.Provider value={{ value, onValueChange, open, setOpen, setLabel, label }}>{children}</Ctx.Provider>;
}
export function SelectTrigger({ className, children }: React.HTMLAttributes<HTMLDivElement>) { const ctx = React.useContext(Ctx)!; return <div className={cx("border rounded-md px-3 py-2 bg-white cursor-pointer", className)} onClick={()=>ctx.setOpen(!ctx.open)}>{children}</div>; }
export function SelectValue({ placeholder }: { placeholder?: string }) { const ctx = React.useContext(Ctx)!; return <span>{ctx.label ?? ctx.value ?? placeholder ?? "Select"}</span>; }
export function SelectContent({ children }: { children: React.ReactNode }) { const ctx = React.useContext(Ctx)!; if (!ctx.open) return null; return <div className="mt-2 border rounded-md bg-white shadow">{children}</div>; }
export function SelectItem({ value, children }: { value: string; children: React.ReactNode }) { const ctx = React.useContext(Ctx)!; return <div className="px-3 py-2 hover:bg-slate-100 cursor-pointer" onClick={()=>{ ctx.onValueChange && ctx.onValueChange(value); ctx.setLabel(String(children)); ctx.setOpen(false); }}>{children}</div>; }
