/** Highlight [[placeholder]] text during local development and review builds only (never in the public build). */
export const SHOW_CONTENT_FLAGS = import.meta.env.DEV || import.meta.env.PUBLIC_SHOW_CONTENT_FLAGS === "1";
