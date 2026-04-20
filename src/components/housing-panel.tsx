"use client";

import { useEffect, useMemo, useState } from "react";
import { ExternalLink, Home, Wallet, Info } from "lucide-react";
import type { College } from "@/lib/types";
import {
  getHousingOptions,
  getLiveListings,
  housingSearchUrls,
  type LiveHousing,
} from "@/lib/housing";
import { cn, formatTuition } from "@/lib/utils";

type Props = { college: College; accent: string };

type Preset = { label: string; min: number; max: number };
const presets: Preset[] = [
  { label: "Any", min: 0, max: 10000 },
  { label: "≤ $500", min: 0, max: 500 },
  { label: "$500–1k", min: 500, max: 1000 },
  { label: "$1k–2k", min: 1000, max: 2000 },
  { label: "$2k+", min: 2000, max: 10000 },
];

const KEY = "atlas:budget";

export function HousingPanel({ college, accent }: Props) {
  const [budgetMin, setBudgetMin] = useState(0);
  const [budgetMax, setBudgetMax] = useState(10000);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const { min, max } = JSON.parse(raw);
        if (typeof min === "number" && typeof max === "number") {
          setBudgetMin(min);
          setBudgetMax(max);
          setTouched(true);
        }
      }
    } catch {}
  }, []);

  const persist = (min: number, max: number) => {
    setBudgetMin(min);
    setBudgetMax(max);
    setTouched(true);
    try {
      localStorage.setItem(KEY, JSON.stringify({ min, max }));
    } catch {}
  };

  const estimates = useMemo(() => getHousingOptions(college), [college]);
  const live: LiveHousing | null = useMemo(
    () => getLiveListings(college.city),
    [college.city],
  );
  const searchLinks = useMemo(
    () =>
      housingSearchUrls(college, {
        minBudget: touched ? budgetMin : undefined,
        maxBudget: touched ? budgetMax : undefined,
      }),
    [college, budgetMin, budgetMax, touched],
  );

  const fits = (min: number, max: number) =>
    !touched || (max >= budgetMin && min <= budgetMax);

  const activePreset = presets.find(
    (p) => p.min === budgetMin && p.max === budgetMax,
  );

  return (
    <section className="glass rounded-2xl p-5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 text-sm font-medium">
          <span
            className="grid h-7 w-7 place-items-center rounded-lg"
            style={{
              background: `color-mix(in srgb, ${accent} 12%, transparent)`,
              color: accent,
            }}
          >
            <Home className="h-4 w-4" />
          </span>
          Housing nearby
        </h3>
        {live && (
          <span
            className="rounded-full border border-border/70 px-2.5 py-0.5 text-[10.5px] font-medium"
            style={{ color: accent }}
          >
            Live · {live.source}
          </span>
        )}
      </div>

      {/* Budget chooser */}
      <div className="mt-4 rounded-xl border border-border/70 p-3" style={{ background: `color-mix(in srgb, ${accent} 3%, var(--surface))` }}>
        <div className="flex items-center gap-2 text-xs text-muted">
          <Wallet className="h-3.5 w-3.5" style={{ color: accent }} />
          <span className="font-medium text-foreground">Your monthly budget</span>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {presets.map((p) => {
            const active = activePreset?.label === p.label;
            return (
              <button
                key={p.label}
                type="button"
                onClick={() => persist(p.min, p.max)}
                className={cn(
                  "ring-focus rounded-full border px-3 py-1 text-[11.5px] font-medium transition-colors",
                  active
                    ? "border-transparent text-white"
                    : "border-border/80 bg-transparent text-muted hover:text-foreground",
                )}
                style={active ? { background: accent } : undefined}
              >
                {p.label}
              </button>
            );
          })}
        </div>
        <div className="mt-3 flex items-center gap-2 text-xs">
          <label className="flex items-center gap-1.5 text-muted">
            Min
            <input
              type="number"
              min={0}
              step={50}
              value={budgetMin}
              onChange={(e) => persist(Number(e.target.value) || 0, budgetMax)}
              className="ring-focus w-20 rounded-md border border-border/70 bg-transparent px-2 py-1 tabular-nums"
            />
          </label>
          <label className="flex items-center gap-1.5 text-muted">
            Max
            <input
              type="number"
              min={0}
              step={50}
              value={budgetMax}
              onChange={(e) => persist(budgetMin, Number(e.target.value) || 0)}
              className="ring-focus w-20 rounded-md border border-border/70 bg-transparent px-2 py-1 tabular-nums"
            />
          </label>
          <span className="text-muted">USD / month</span>
        </div>
      </div>

      {/* Real listings */}
      {live && live.listings.length > 0 && (
        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">
              Real listings in {college.city?.replace(/,.*/, "")}
            </h4>
            <a
              href={live.source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] text-muted hover:text-foreground"
            >
              All on {live.source}
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
          <div className="grid gap-2">
            {live.listings.map((l) => {
              const inBudget = l.price_usd >= budgetMin && l.price_usd <= budgetMax;
              return (
                <a
                  key={l.url}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "group flex items-center justify-between gap-3 rounded-xl border border-border/70 px-3 py-2.5 text-sm transition-all",
                    touched && !inBudget && "opacity-40 hover:opacity-80",
                  )}
                  style={{
                    background: inBudget
                      ? `color-mix(in srgb, ${accent} 4%, var(--surface))`
                      : "var(--surface)",
                  }}
                >
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-medium">{l.title}</div>
                    <div className="mt-0.5 text-xs text-muted">{l.type}</div>
                  </div>
                  <div className="flex items-center gap-2 text-right">
                    <div>
                      <div className="tabular-nums font-semibold" style={{ color: accent }}>
                        {formatTuition(l.price_usd)}
                      </div>
                      <div className="text-[10.5px] text-muted">/ month</div>
                    </div>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                </a>
              );
            })}
          </div>
          <p className="mt-2 flex items-start gap-1.5 text-[11px] text-muted">
            <Info className="mt-0.5 h-3 w-3 shrink-0" />
            Listings fetched recently from {live.source}. Availability rotates —
            tap through for today&apos;s status.
          </p>
        </div>
      )}

      {/* Estimate grid */}
      <div className="mt-5">
        <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
          Typical options
        </h4>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {estimates.map((h) => {
            const ok = fits(h.rent_usd_month.min, h.rent_usd_month.max);
            return (
              <div
                key={h.kind}
                className={cn(
                  "rounded-xl border border-border/70 p-3 transition-all",
                  touched && !ok && "opacity-40",
                )}
                style={{
                  background: ok
                    ? `color-mix(in srgb, ${accent} 3%, var(--surface))`
                    : "var(--surface)",
                }}
              >
                <div className="flex items-center justify-between text-sm font-medium">
                  <span>{h.kind}</span>
                  <span className="tabular-nums" style={{ color: accent }}>
                    ${h.rent_usd_month.min}–${h.rent_usd_month.max}
                    <span className="text-muted"> /mo</span>
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-muted">{h.blurb}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Deep-links */}
      <div className="mt-5 flex flex-wrap gap-2">
        {searchLinks.map((l) => (
          <a
            key={l.label}
            href={l.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-border/80 px-3 py-1.5 text-[11px] text-muted transition-colors hover:text-foreground"
          >
            {l.label}
            <ExternalLink className="h-3 w-3" />
          </a>
        ))}
      </div>

      <p className="mt-3 text-[11px] text-muted">
        Rent estimates reflect typical student budgets for this city.
        {touched && " Deep-links above include your budget filter."}
      </p>
    </section>
  );
}
