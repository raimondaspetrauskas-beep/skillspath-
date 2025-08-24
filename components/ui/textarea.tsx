import * as React from "react";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(function Textarea(
  { className = "", ...props }, ref
) {
  return <textarea ref={ref} className={`w-full border rounded-md px-3 py-2 bg-white ${className}`} {...props} />;
});
