import { ExternalLink, Globe } from "lucide-react";
import { CollegeCard } from "@/components/college-card";
import { FilterBar } from "@/components/filter-bar";
import {
  discoverBasic,
  getCountries,
  getRegions,
  searchColleges,
} from "@/lib/colleges";

type Props = {
  searchParams: Promise<{
    q?: string;
    region?: string;
    country?: string;
    exam?: string;
    course?: string;
    sort?: string;
  }>;
};

export default async function CollegesPage({ searchParams }: Props) {
  const sp = await searchParams;
  const curated = searchColleges({
    q: sp.q,
    region: sp.region,
    country: sp.country,
    exam: sp.exam,
    course: sp.course,
    sort: sp.sort as "rank" | "fees-asc" | "fees-desc" | "name" | undefined,
  });

  const basic = await discoverBasic({ q: sp.q, country: sp.country });

  const regions = getRegions();
  const countries = getCountries();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-6">
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          Universities
        </h1>
        <p className="mt-2 text-sm text-muted">
          {curated.length} curated result{curated.length === 1 ? "" : "s"}
          {basic.length > 0 ? ` + ${basic.length} from Hipolabs` : ""}
          {sp.region ? ` in ${sp.region}` : ""}
          {sp.country ? ` in ${sp.country}` : ""}
          {sp.q ? ` for "${sp.q}"` : ""}.
        </p>
      </div>

      <FilterBar regions={regions} countries={countries} />

      {curated.length === 0 && basic.length === 0 ? (
        <div className="glass mt-8 rounded-2xl p-10 text-center">
          <p className="text-sm text-muted">
            No universities match those filters. Try clearing a few.
          </p>
        </div>
      ) : (
        <>
          {curated.length > 0 && (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {curated.map((c, i) => (
                <CollegeCard key={c.slug} college={c} priority={i < 9} />
              ))}
            </div>
          )}

          {basic.length > 0 && (
            <section className="mt-14">
              <div className="mb-4 flex items-end justify-between">
                <div>
                  <h2 className="font-display text-2xl font-semibold tracking-tight">
                    More universities
                  </h2>
                  <p className="mt-1 text-xs text-muted">
                    Accredited institutions from the Hipolabs database. Basic
                    info only — visit the website for fees and admissions.
                  </p>
                </div>
                <span className="hidden rounded-full border border-border/70 bg-card px-2.5 py-1 text-[11px] text-muted sm:inline-flex">
                  {basic.length} results
                </span>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {basic.map((b) => (
                  <a
                    key={b.name + b.domain}
                    href={b.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass glass-hover group flex items-center justify-between gap-3 rounded-xl p-3 text-sm"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 truncate font-medium">
                        <Globe className="h-3.5 w-3.5 shrink-0 text-muted" />
                        <span className="truncate">{b.name}</span>
                      </div>
                      <div className="mt-0.5 text-xs text-muted truncate">
                        {b.country}
                        {b.domain ? ` · ${b.domain}` : ""}
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
