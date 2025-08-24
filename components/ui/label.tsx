import * as React from "react";
export function Label({ htmlFor, className, children }: { htmlFor?: string; className?: string; children?: React.ReactNode }) {
  return <label htmlFor={htmlFor} className={["text-sm", className].filter(Boolean).join(" ")}>{children}</label>;
}
