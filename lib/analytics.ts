export function track(name: string, props?: Record<string, any>) {
  if (typeof window !== "undefined" && (window as any).plausible) {
    (window as any).plausible(name, props ? { props } : undefined);
  } else {
    // Fallback: log to console in dev
    if (process.env.NODE_ENV !== "production") {
      console.log("[analytics]", name, props || {});
    }
  }
}
