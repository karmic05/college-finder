"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Bookmark, BookmarkX } from "lucide-react";
import { allColleges } from "@/lib/colleges";
import { CollegeCard } from "@/components/college-card";
import { getShortlist, SHORTLIST_EVENT } from "@/lib/shortlist";
import type { College } from "@/lib/types";

export default function ShortlistPage() {
  const [slugs, setSlugs] = useState<string[] | null>(null);

  useEffect(() => {
    const sync = () => setSlugs(getShortlist());
    sync();
    window.addEventListener(SHORTLIST_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(SHORTLIST_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const colleges: College[] =
    slugs == null
      ? []
      : allColleges().filter((c) => slugs.includes(c.slug));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-center gap-2">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-rose-500">
          <Bookmark className="h-4 w-4 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">
            Your shortlist
          </h1>
          <p className="text-sm text-muted">
            {slugs == null
              ? "Loading..."
              : `${colleges.length} saved ${colleges.length === 1 ? "university" : "universities"}`}
          </p>
        </div>
      </div>

      {slugs !== null && colleges.length === 0 && (
        <div className="glass mt-8 flex flex-col items-center rounded-2xl px-6 py-16 text-center">
          <BookmarkX className="h-8 w-8 text-muted" />
          <p className="mt-3 text-base font-medium">No universities yet</p>
          <p className="mt-1 max-w-sm text-sm text-muted">
            Tap the bookmark on any university card to save it here for later.
          </p>
          <Link
            href="/colleges"
            className="mt-6 inline-flex items-center rounded-full bg-gradient-to-br from-violet-500 via-fuchsia-500 to-rose-500 px-5 py-2.5 text-sm font-medium text-white"
          >
            Start browsing
          </Link>
        </div>
      )}

      {colleges.length > 0 && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {colleges.map((c) => (
            <CollegeCard key={c.slug} college={c} />
          ))}
        </div>
      )}
    </div>
  );
}
