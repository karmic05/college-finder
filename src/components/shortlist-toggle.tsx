"use client";

import { Bookmark } from "lucide-react";
import { useEffect, useState } from "react";
import { inShortlist, toggleShortlist, SHORTLIST_EVENT } from "@/lib/shortlist";
import { cn } from "@/lib/utils";

type Props = { slug: string; size?: "sm" | "md" };

export function ShortlistToggle({ slug, size = "md" }: Props) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(inShortlist(slug));
    const sync = () => setActive(inShortlist(slug));
    window.addEventListener(SHORTLIST_EVENT, sync);
    return () => window.removeEventListener(SHORTLIST_EVENT, sync);
  }, [slug]);

  return (
    <button
      type="button"
      aria-label={active ? "Remove from shortlist" : "Add to shortlist"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setActive(toggleShortlist(slug));
      }}
      className={cn(
        "ring-focus grid place-items-center rounded-full border border-border/70 bg-card/60 transition-colors",
        size === "sm" ? "h-7 w-7" : "h-9 w-9",
        active
          ? "border-violet-400/70 bg-violet-500/15 text-violet-600"
          : "text-muted hover:border-violet-400/50 hover:text-foreground",
      )}
    >
      <Bookmark
        className={cn(size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4")}
        fill={active ? "currentColor" : "none"}
      />
    </button>
  );
}
