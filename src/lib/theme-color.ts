const tailwind: Record<string, string> = {
  "rose-400": "#fb7185", "rose-500": "#f43f5e", "rose-600": "#e11d48", "rose-700": "#be123c",
  "pink-400": "#f472b6", "pink-500": "#ec4899", "pink-600": "#db2777",
  "fuchsia-500": "#d946ef", "fuchsia-600": "#c026d3",
  "purple-500": "#a855f7", "purple-600": "#9333ea", "purple-700": "#7e22ce",
  "violet-500": "#8b5cf6", "violet-600": "#7c3aed", "violet-700": "#6d28d9", "violet-800": "#5b21b6",
  "indigo-500": "#6366f1", "indigo-600": "#4f46e5", "indigo-700": "#4338ca",
  "blue-400": "#60a5fa", "blue-500": "#3b82f6", "blue-600": "#2563eb", "blue-700": "#1d4ed8", "blue-800": "#1e40af",
  "sky-400": "#38bdf8", "sky-500": "#0ea5e9", "sky-600": "#0284c7",
  "cyan-400": "#22d3ee", "cyan-500": "#06b6d4", "cyan-600": "#0891b2",
  "teal-400": "#2dd4bf", "teal-500": "#14b8a6",
  "emerald-400": "#34d399", "emerald-500": "#10b981", "emerald-600": "#059669",
  "green-500": "#22c55e",
  "lime-400": "#a3e635",
  "yellow-300": "#fde047", "yellow-400": "#facc15", "yellow-500": "#eab308",
  "amber-300": "#fcd34d", "amber-400": "#fbbf24", "amber-500": "#f59e0b",
  "orange-400": "#fb923c", "orange-500": "#f97316",
  "red-500": "#ef4444", "red-600": "#dc2626", "red-700": "#b91c1c",
  "slate-700": "#334155", "slate-800": "#1e293b",
  "white": "#ffffff",
};

export function accentHexFromClasses(accent: string): string {
  const tokens = accent.split(/\s+/);
  const via = tokens.find((t) => t.startsWith("via-"))?.slice(4);
  const from = tokens.find((t) => t.startsWith("from-"))?.slice(5);
  const to = tokens.find((t) => t.startsWith("to-"))?.slice(3);
  return tailwind[via ?? ""] ?? tailwind[from ?? ""] ?? tailwind[to ?? ""] ?? "#8b5cf6";
}
