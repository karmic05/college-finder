import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  BookOpen,
  Banknote,
  CalendarDays,
  ExternalLink,
  FileCheck,
  Globe,
  MapPin,
  Sparkles,
} from "lucide-react";
import {
  allColleges,
  fetchHipolabs,
  getCollegeBySlug,
  searchColleges,
} from "@/lib/colleges";
import { cn, formatTuition } from "@/lib/utils";
import { CollegeCard } from "@/components/college-card";
import { ShortlistToggle } from "@/components/shortlist-toggle";
import { HousingPanel } from "@/components/housing-panel";
import { accentHexFromClasses } from "@/lib/theme-color";
import { getDeadlines } from "@/lib/deadlines";

export function generateStaticParams() {
  return allColleges().map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const college = getCollegeBySlug(slug);
  if (!college) return {};
  return {
    title: `${college.name} — Atlas`,
    description: college.blurb,
  };
}

export default async function CollegeDetail({ params }: Props) {
  const { slug } = await params;
  const college = getCollegeBySlug(slug);
  if (!college) notFound();

  const hipo = await fetchHipolabs({ name: college.name, country: college.country });
  const match = hipo.find(
    (h) => h.name.toLowerCase() === college.name.toLowerCase(),
  ) ?? hipo[0];

  const domain = match?.domains?.[0] ?? new URL(college.website).hostname.replace(/^www\./, "");
  const webPages = match?.web_pages ?? [college.website];
  const accent = accentHexFromClasses(college.accent);
  const deadlines = getDeadlines(college);

  const similar = searchColleges({ region: college.region })
    .filter((c) => c.slug !== college.slug)
    .slice(0, 3);

  return (
    <div
      className="college-themed mx-auto max-w-6xl px-4 py-10 sm:px-6"
      style={{ ["--college-accent" as string]: accent }}
    >
      <Link
        href="/colleges"
        className="group inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
        Back to universities
      </Link>

      {/* Hero */}
      <section className="relative mt-6 overflow-hidden rounded-3xl">
        <div
          aria-hidden
          className={cn(
            "absolute inset-0 bg-gradient-to-br opacity-90",
            college.accent,
          )}
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/45"
        />
        <div className="relative z-10 flex flex-col gap-6 p-7 sm:p-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-white/85">
              <MapPin className="h-3.5 w-3.5" />
              {college.city ?? college.country}
              <span className="text-white/50">/</span>
              {college.country}
              <span className="text-white/50">/</span>
              {college.region}
            </div>
            <h1 className="font-display mt-4 text-4xl font-semibold leading-[1.02] tracking-tight text-white sm:text-6xl">
              {college.name}
            </h1>
            <p className="mt-4 max-w-xl text-sm text-white/90 sm:text-base">
              {college.blurb}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <ShortlistToggle slug={college.slug} />
            <a
              href={college.application_url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold shadow-xl transition-transform hover:scale-[1.02]"
              style={{
                background: "#0a0a14",
                color: "#ffffff",
                boxShadow: `0 20px 40px -10px ${accent}80`,
              }}
            >
              Apply now
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Fact strip */}
      <section className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Fact
          icon={<Award className="h-4 w-4" style={{ color: accent }} />}
          label="World rank"
          value={`#${college.world_rank}`}
          sub={`#${college.regional_rank} in ${college.region}`}
        />
        <Fact
          icon={<Banknote className="h-4 w-4" style={{ color: accent }} />}
          label="Tuition / year"
          value={formatTuition(college.tuition_usd)}
          sub={college.tuition_note ?? "USD, international tier"}
        />
        <Fact
          icon={<CalendarDays className="h-4 w-4" style={{ color: accent }} />}
          label="Fall deadline"
          value={deadlines.fall ?? "Varies"}
          sub={deadlines.spring ? `Spring: ${deadlines.spring}` : undefined}
        />
        <Fact
          icon={<BookOpen className="h-4 w-4" style={{ color: accent }} />}
          label="Programs"
          value={`${college.courses.length}+`}
          sub="Across departments"
        />
      </section>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Panel
            title="Courses offered"
            icon={<BookOpen className="h-4 w-4" />}
            accent={accent}
          >
            <div className="flex flex-wrap gap-2">
              {college.courses.map((c) => (
                <span key={c} className="chip rounded-full px-3 py-1 text-xs">
                  {c}
                </span>
              ))}
            </div>
          </Panel>

          <Panel
            title="Entrance exams"
            icon={<FileCheck className="h-4 w-4" />}
            accent={accent}
          >
            <ul className="grid gap-2 sm:grid-cols-2">
              {college.exams.map((e) => (
                <li
                  key={e}
                  className="flex items-center gap-2 rounded-xl border border-border/70 px-3 py-2 text-sm"
                  style={{ background: "color-mix(in srgb, " + accent + " 4%, var(--surface))" }}
                >
                  <Sparkles className="h-3.5 w-3.5" style={{ color: accent }} />
                  {e}
                </li>
              ))}
            </ul>
          </Panel>

          <Panel
            title="Application timeline"
            icon={<CalendarDays className="h-4 w-4" />}
            accent={accent}
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <Timeline label="Fall intake" value={deadlines.fall} accent={accent} primary />
              {deadlines.spring && (
                <Timeline label="Spring intake" value={deadlines.spring} accent={accent} />
              )}
            </div>
            {deadlines.note && (
              <p className="mt-3 text-xs text-muted">{deadlines.note}</p>
            )}
          </Panel>

          <HousingPanel college={college} accent={accent} />

          <Panel
            title="How to apply"
            icon={<ArrowUpRight className="h-4 w-4" />}
            accent={accent}
          >
            <p className="text-sm text-muted">
              Applications are submitted directly on the university&apos;s
              official portal.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href={college.application_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white shadow-md"
                style={{ background: accent }}
              >
                Open application
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              {webPages.slice(0, 3).map((w) => (
                <a
                  key={w}
                  href={w}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border/80 px-4 py-2 text-xs text-muted hover:text-foreground"
                >
                  <Globe className="h-3.5 w-3.5" />
                  {new URL(w).hostname.replace(/^www\./, "")}
                </a>
              ))}
            </div>
          </Panel>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          <Panel title="At a glance" icon={<Sparkles className="h-4 w-4" />} accent={accent}>
            <dl className="grid grid-cols-2 gap-3 text-xs">
              <DT>Region</DT>
              <DD>{college.region}</DD>
              <DT>Country</DT>
              <DD>{college.country}</DD>
              {college.city && (
                <>
                  <DT>City</DT>
                  <DD>{college.city}</DD>
                </>
              )}
              <DT>Website</DT>
              <DD>
                <a
                  href={college.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                  style={{ color: accent }}
                >
                  {domain}
                </a>
              </DD>
              <DT>Apply URL</DT>
              <DD>
                <a
                  href={college.application_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                  style={{ color: accent }}
                >
                  Open portal ↗
                </a>
              </DD>
            </dl>
            <p className="mt-4 border-t border-border/70 pt-3 text-[11px] text-muted">
              Institution metadata verified via Hipolabs
              {match ? " ✓" : " (fallback)"}.
            </p>
          </Panel>

          <Panel title="Data sources" icon={<Globe className="h-4 w-4" />} accent={accent}>
            <ul className="space-y-1.5 text-xs text-muted">
              <li>• Hipolabs Universities API — accredited institutions list</li>
              <li>• QS & THE rankings — public ranking summaries</li>
              <li>• Institutional websites — fees & entrance exams</li>
              <li>• Housing estimates — city cost-of-living tiers</li>
            </ul>
          </Panel>
        </aside>
      </div>

      {/* Similar */}
      {similar.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-3xl font-semibold tracking-tight">
            Also in {college.region}
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((c) => (
              <CollegeCard key={c.slug} college={c} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function Fact({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="glass rounded-2xl p-4">
      <div className="flex items-center gap-2 text-xs text-muted">
        {icon}
        {label}
      </div>
      <div className="mt-1 text-lg font-semibold sm:text-xl">{value}</div>
      {sub && <div className="mt-0.5 text-[11px] text-muted">{sub}</div>}
    </div>
  );
}

function Panel({
  title,
  icon,
  children,
  accent,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  accent?: string;
}) {
  return (
    <section className="glass rounded-2xl p-5">
      <h3 className="mb-4 flex items-center gap-2 text-sm font-medium">
        <span
          className="grid h-7 w-7 place-items-center rounded-lg"
          style={{
            background: `color-mix(in srgb, ${accent ?? "#8b5cf6"} 12%, transparent)`,
            color: accent ?? "#8b5cf6",
          }}
        >
          {icon}
        </span>
        {title}
      </h3>
      {children}
    </section>
  );
}

function Timeline({
  label,
  value,
  accent,
  primary,
}: {
  label: string;
  value: string | undefined;
  accent: string;
  primary?: boolean;
}) {
  return (
    <div
      className="relative overflow-hidden rounded-xl border border-border/70 p-3"
      style={
        primary
          ? { background: `color-mix(in srgb, ${accent} 8%, var(--surface))` }
          : { background: "var(--surface)" }
      }
    >
      <div className="text-[11px] uppercase tracking-wider text-muted">{label}</div>
      <div className="mt-1 text-sm font-medium">{value ?? "—"}</div>
    </div>
  );
}

function DT({ children }: { children: React.ReactNode }) {
  return <dt className="text-muted">{children}</dt>;
}
function DD({ children }: { children: React.ReactNode }) {
  return <dd className="text-right">{children}</dd>;
}
