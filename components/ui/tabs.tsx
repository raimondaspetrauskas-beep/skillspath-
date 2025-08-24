import * as React from "react";
function cx(...cls: (string | undefined | false)[]) { return cls.filter(Boolean).join(" "); }
type TabsCtx = { value: string; setValue: (v: string) => void };
const Ctx = React.createContext<TabsCtx | null>(null);
export function Tabs({ defaultValue, className, children }: { defaultValue: string; className?: string; children: React.ReactNode }) {
  const [value, setValue] = React.useState(defaultValue);
  return <div className={className}><Ctx.Provider value={{ value, setValue }}>{children}</Ctx.Provider></div>;
}
export function TabsList({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) { return <div className={cx("inline-flex rounded-md border bg-white p-1 gap-1", className)} {...props} />; }
export function TabsTrigger({ value, children }: { value: string; children: React.ReactNode }) { const ctx = React.useContext(Ctx)!; const active = ctx.value === value; return <button onClick={() => ctx.setValue(value)} className={cx("px-3 py-1 rounded-md text-sm", active ? "bg-slate-900 text-white" : "hover:bg-slate-100")}>{children}</button>; }
export function TabsContent({ value, className, children }: { value: string; className?: string; children: React.ReactNode }) { const ctx = React.useContext(Ctx)!; if (ctx.value !== value) return null; return <div className={className}>{children}</div>; }
