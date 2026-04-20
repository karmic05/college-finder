import Link from "next/link";
import { ArrowRight, Sparkles, Globe2, TrendingUp, Banknote } from "lucide-react";
import { allColleges, getFeatured, getRegions } from "@/lib/colleges";
import { CollegeCard } from "@/components/college-card";

export default function Home() {
  const featured = getFeatured(6);
  const regions = getRegions();
  const all = allColleges();
  const countries = new Set(all.map((c) => c.country)).size;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      {/* Hero */}
      <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-br from-violet-500/30 via-fuchsia-500/20 to-transparent blur-3xl"
        />
        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
          <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs text-muted">
            <Sparkles className="h-3 w-3 text-violet-500" />
            {all.length}+ universities across {regions.length} regions
          </span>
          <h1 className="mt-6 text-balance text-5xl font-semibold leading-[1.05] tracking-tight text-gradient sm:text-6xl md:text-7xl">
            Apply to any college, anywhere in the world.
          </h1>
          <p className="mt-6 max-w-xl text-balance text-base text-muted sm:text-lg">
            Compare courses, fees, entrance exams, and rankings across {countries}{" "}
            countries. Shortlist the ones you love and apply in one click.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/colleges"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-violet-500 via-fuchsia-500 to-rose-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-violet-500/30 transition-transform hover:scale-[1.02]"
            >
              Browse universities
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/colleges?sort=rank"
              className="inline-flex items-center gap-2 rounded-full border border-border/80 px-5 py-2.5 text-sm text-foreground transition-colors hover:border-violet-400/50"
            >
              See rankings
            </Link>
          </div>
        </div>

        <div className="relative z-10 mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat
            icon={<Globe2 className="h-4 w-4 text-violet-500" />}
            label="Countries"
            value={countries.toString()}
          />
          <Stat
            icon={<TrendingUp className="h-4 w-4 text-emerald-600" />}
            label="Regions"
            value={regions.length.toString()}
          />
          <Stat
            icon={<Sparkles className="h-4 w-4 text-fuchsia-500" />}
            label="Universities"
            value={`${all.length}+`}
          />
          <Stat
            icon={<Banknote className="h-4 w-4 text-amber-500" />}
            label="From"
            value="Free"
          />
        </div>
      </section>

      {/* Featured */}
      <section className="pb-12">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Top-ranked this year
            </h2>
            <p className="mt-1 text-sm text-muted">
              The best of the best across every region.
            </p>
          </div>
          <Link
            href="/colleges?sort=rank"
            className="group hidden items-center gap-1.5 text-sm text-muted hover:text-foreground sm:inline-flex"
          >
            View all
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((c, i) => (
            <CollegeCard key={c.slug} college={c} priority={i < 6} />
          ))}
        </div>
      </section>

      {/* Regions */}
      <section className="py-12">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Explore by region
        </h2>
        <p className="mt-1 text-sm text-muted">
          Find universities near you — or halfway around the world.
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {regions.map((r) => {
            const count = all.filter((c) => c.region === r).length;
            return (
              <Link
                key={r}
                href={`/colleges?region=${encodeURIComponent(r)}`}
                className="glass glass-hover group relative flex items-center justify-between overflow-hidden rounded-2xl p-4"
              >
                <div
                  aria-hidden
                  className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-violet-500/40 to-fuchsia-500/20 blur-2xl"
                />
                <div className="relative">
                  <p className="text-sm font-medium">{r}</p>
                  <p className="text-xs text-muted">{count} universities</p>
                </div>
                <ArrowRight className="relative h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function Stat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="glass rounded-2xl p-4">
      <div className="flex items-center gap-2 text-xs text-muted">
        {icon}
        {label}
      </div>
      <div className="mt-1 text-2xl font-semibold tracking-tight">{value}</div>
    </div>
  );
}
