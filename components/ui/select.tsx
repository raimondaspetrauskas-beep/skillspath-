import * as React from "react";

export function Select({ value, onValueChange, children }: { value?: string; onValueChange?: (v: string) => void; children: React.ReactNode }) {
  const items: { value: string; label: string }[] = [];
  React.Children.forEach(children as any, (child: any) => {
    if (child?.type?.displayName === "SelectContent" || child?.type?.name === "SelectContent") {
      React.Children.forEach(child.props.children as any, (it: any) => {
        if (it?.type?.displayName === "SelectItem" || it?.type?.name === "SelectItem") {
          items.push({ value: String(it.props.value ?? ""), label: String(it.props.children ?? "") });
        }
      });
    }
  });
  return (
    <select
      value={value}
      onChange={(e) => onValueChange?.(e.target.value)}
      className="border rounded-md px-3 py-2 bg-white"
    >
      {items.map((i) => (
        <option key={i.value} value={i.value}>
          {i.label}
        </option>
      ))}
    </select>
  );
}

export function SelectTrigger({ className = "", children }: { className?: string; children?: React.ReactNode }) {
  return <div className={className} style={{ display: "none" }}>{children}</div>;
}
SelectTrigger.displayName = "SelectTrigger";

export function SelectContent({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
SelectContent.displayName = "SelectContent";

export function SelectItem({ children }: { value: string; children: React.ReactNode }) {
  return <>{children}</>;
}
SelectItem.displayName = "SelectItem";

export function SelectValue({ placeholder }: { placeholder?: string }) {
  return <span style={{ display: "none" }}>{placeholder}</span>;
}
