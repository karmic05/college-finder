"use client";

import { Sun, Moon, Type } from "lucide-react";
import { useTheme, type Theme } from "./theme-provider";
import { cn } from "@/lib/utils";

const options: { id: Theme; label: string; icon: React.ReactNode }[] = [
  { id: "light", label: "Light", icon: <Sun className="h-3.5 w-3.5" /> },
  { id: "dark", label: "Dark", icon: <Moon className="h-3.5 w-3.5" /> },
  { id: "dyslexic", label: "Readable", icon: <Type className="h-3.5 w-3.5" /> },
];

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      className="glass relative flex items-center gap-0.5 rounded-full p-0.5"
    >
      {options.map((o) => {
        const active = theme === o.id;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={`${o.label} theme`}
            onClick={() => setTheme(o.id)}
            className={cn(
              "ring-focus relative inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
              active
                ? "bg-gradient-to-br from-violet-500 via-fuchsia-500 to-rose-500 text-white shadow-sm"
                : "text-muted hover:text-foreground",
            )}
          >
            {o.icon}
            <span className="hidden sm:inline">{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}
