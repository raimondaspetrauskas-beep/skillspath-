import * as React from "react";
type Variant = "default" | "secondary" | "outline" | "ghost";
type Size = "default" | "sm";
function cx(...cls: (string | undefined | false)[]) { return cls.filter(Boolean).join(" "); }
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: Variant; size?: Size; }
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant="default", size="default", ...props }, ref) => {
  const base = "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 disabled:opacity-50 disabled:pointer-events-none";
  const variants: Record<Variant, string> = {
    default: "bg-slate-900 text-white hover:bg-slate-800",
    secondary: "bg-slate-100 text-slate-900 hover:bg-slate-200",
    outline: "border border-slate-200 hover:bg-slate-50",
    ghost: "hover:bg-slate-100",
  };
  const sizes: Record<Size, string> = { default: "h-10 px-4 py-2", sm: "h-8 px-3" };
  return <button ref={ref} className={cx(base, variants[variant], sizes[size], className)} {...props} />;
});
Button.displayName = "Button";
