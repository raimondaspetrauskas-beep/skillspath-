import * as React from "react";
function cx(...cls: (string | undefined | false)[]) { return cls.filter(Boolean).join(" "); }
type Variant = "default" | "secondary";
export function Badge({ className, variant="default", ...props }: React.HTMLAttributes<HTMLSpanElement> & { variant?: Variant }) {
  const variants: Record<Variant, string> = {
    default: "border-slate-200 bg-white text-slate-900",
    secondary: "border-transparent bg-slate-100 text-slate-900",
  };
  return <span className={cx("inline-flex items-center rounded-md border px-2 py-1 text-xs", variants[variant], className)} {...props} />;
}
