export const pad2 = (n: number) => String(n).padStart(2, "0");
export const isPlaceholder = (s?: string | null) => !!s && /\[\[.+?\]\]/.test(s);
