import * as React from "react";
function cx(...cls: (string | undefined | false)[]) { return cls.filter(Boolean).join(" "); }
export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, ...props }, ref) => (
  <textarea ref={ref} className={cx("flex w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm", className)} {...props} />
));
Textarea.displayName = "Textarea";
