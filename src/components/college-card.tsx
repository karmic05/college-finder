import Link from "next/link";
import { Award, MapPin, Banknote } from "lucide-react";
import type { College } from "@/lib/types";
import { formatTuition, cn } from "@/lib/utils";
import { ShortlistToggle } from "./shortlist-toggle";

export function CollegeCard({ college, priority = false }: { college: College; priority?: boolean }) {
  return (
    <Link
      href={`/colleges/${college.slug}`}
      className={cn(
        "group glass glass-hover relative flex flex-col overflow-hidden rounded-2xl p-5",
        priority && "animate-fade-up",
      )}
    >
      {/* accent blob */}
      <div
        aria-hidden
        className={cn(
          "absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br opacity-25 blur-3xl transition-opacity group-hover:opacity-45",
          college.accent,
        )}
      />

      <div className="relative flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-muted">
          <MapPin className="h-3 w-3" />
          <span>{college.city ?? college.country}</span>
          <span className="text-border">/</span>
          <span>{college.country}</span>
        </div>
        <ShortlistToggle slug={college.slug} size="sm" />
      </div>

      <h3 className="relative mt-3 text-lg font-semibold leading-tight text-foreground">
        {college.name}
      </h3>

      <p className="relative mt-2 line-clamp-2 text-sm text-muted">
        {college.blurb}
      </p>

      <div className="relative mt-4 flex flex-wrap gap-1.5">
        {college.courses.slice(0, 3).map((c) => (
          <span
            key={c}
            className="chip rounded-full px-2 py-0.5 text-[10.5px]"
          >
            {c}
          </span>
        ))}
        {college.courses.length > 3 && (
          <span className="rounded-full px-1 py-0.5 text-[10.5px] text-muted">
            +{college.courses.length - 3}
          </span>
        )}
      </div>

      <div className="relative mt-5 flex items-end justify-between border-t border-border/70 pt-4 text-xs">
        <div className="flex items-center gap-1.5 text-muted">
          <Award className="h-3.5 w-3.5 text-violet-500" />
          <span className="font-medium text-foreground">#{college.world_rank}</span>
          <span>world</span>
          <span className="text-border">·</span>
          <span className="font-medium text-foreground">#{college.regional_rank}</span>
          <span>{college.region.split(" ")[0]}</span>
        </div>
        <div className="flex items-center gap-1 text-foreground">
          <Banknote className="h-3.5 w-3.5 text-emerald-600" />
          <span className="font-semibold">{formatTuition(college.tuition_usd)}</span>
          <span className="text-muted">/ yr</span>
        </div>
      </div>
    </Link>
  );
}
