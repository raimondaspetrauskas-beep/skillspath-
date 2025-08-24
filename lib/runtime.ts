export function required(name: string, value?: string) {
  if (!value) throw new Error(`Missing env: ${name}`);
  return value;
}
export function nowISO() { return new Date().toISOString(); }
