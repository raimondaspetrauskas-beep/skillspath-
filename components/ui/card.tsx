import * as React from "react";
function cx(...cls: (string | undefined | false)[]) { return cls.filter(Boolean).join(" "); }
export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) { return <div className={cx("rounded-2xl border bg-white", className)} {...props} />; }
export function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) { return <div className={cx("p-6", className)} {...props} />; }
