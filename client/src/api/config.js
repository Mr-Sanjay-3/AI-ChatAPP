const rawBase = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, "");

export const API_BASE = rawBase
  ? rawBase.endsWith("/api")
    ? rawBase
    : `${rawBase}/api`
  : "/api";

