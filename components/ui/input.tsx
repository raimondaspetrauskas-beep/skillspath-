import * as React from "react";
function cx(...cls: (string | undefined | false)[]) { return cls.filter(Boolean).join(" "); }
export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, ...props }, ref) => (
  <input ref={ref} className={cx("flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm", className)} {...props} />
));
Input.displayName = "Input";
