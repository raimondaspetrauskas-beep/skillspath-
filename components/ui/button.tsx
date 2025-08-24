import * as React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
};

export const Button = React.forwardRef<HTMLButtonElement, Props>(function Button(
  { className = "", variant = "default", size = "md", ...props }, ref
) {
  const v =
    variant === "secondary" ? "bg-slate-100 hover:bg-slate-200 text-slate-900 border"
    : variant === "outline" ? "bg-transparent border hover:bg-slate-50"
    : variant === "ghost" ? "bg-transparent hover:bg-slate-50"
    : "bg-slate-900 text-white hover:bg-slate-800";
  const s = size === "sm" ? "px-3 py-1.5 text-sm" : size === "lg" ? "px-5 py-3" : "px-4 py-2";
  return <button ref={ref} className={`inline-flex items-center justify-center rounded-md ${v} ${s} ${className}`} {...props} />;
});
