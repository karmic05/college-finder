"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Bookmark } from "lucide-react";
import { getShortlist, SHORTLIST_EVENT } from "@/lib/shortlist";

export function ShortlistButton() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const update = () => setCount(getShortlist().length);
    update();
    window.addEventListener(SHORTLIST_EVENT, update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener(SHORTLIST_EVENT, update);
      window.removeEventListener("storage", update);
    };
  }, []);

  return (
    <Link
      href="/shortlist"
      className="group relative inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-violet-400/50"
    >
      <Bookmark className="h-3.5 w-3.5 text-violet-500" />
      <span>Shortlist</span>
      {count > 0 && (
        <span className="ml-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 px-1.5 text-[10px] font-semibold text-white">
          {count}
        </span>
      )}
    </Link>
  );
}
