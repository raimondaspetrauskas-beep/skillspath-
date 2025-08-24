import * as React from "react";

type CtxValue = { value: string; setValue: (v: string) => void };
const Ctx = React.createContext<CtxValue | null>(null);

export function Tabs({
  defaultValue,
  className,
  onValueChange,
  children,
}: {
  defaultValue: string;
  className?: string;
  onValueChange?: (v: string) => void;
  children: React.ReactNode;
}) {
  const [value, setValue] = React.useState(defaultValue);
  const set = (v: string) => {
    setValue(v);
    onValueChange?.(v);
  };
  return (
    <div className={className}>
      <Ctx.Provider value={{ value, setValue: set }}>{children}</Ctx.Provider>
    </div>
  );
}

export function TabsList({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={"inline-flex gap-2 rounded-xl border bg-white/60 p-1 " + (className || "")}>{children}</div>;
}

export function TabsTrigger({ value, children }: { value: string; children: React.ReactNode }) {
  const ctx = React.useContext(Ctx)!;
  const active = ctx.value === value;
  return (
    <button
      onClick={() => ctx.setValue(value)}
      className={"px-3 py-1.5 text-sm rounded-xl " + (active ? "bg-slate-900 text-white" : "bg-transparent text-slate-700 hover:bg-white")}
    >
      {children}
    </button>
  );
}

export function TabsContent({ value, children, className }: { value: string; children: React.ReactNode; className?: string }) {
  const ctx = React.useContext(Ctx)!;
  if (ctx.value !== value) return null;
  return <div className={className}>{children}</div>;
}
