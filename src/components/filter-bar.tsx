"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, useTransition } from "react";

type Props = {
  regions: string[];
  countries: string[];
};

export function FilterBar({ regions, countries }: Props) {
  const router = useRouter();
  const params = useSearchParams();
  const [, startTransition] = useTransition();

  const [q, setQ] = useState(params.get("q") ?? "");
  const [region, setRegion] = useState(params.get("region") ?? "");
  const [country, setCountry] = useState(params.get("country") ?? "");
  const [exam, setExam] = useState(params.get("exam") ?? "");
  const [sort, setSort] = useState(params.get("sort") ?? "rank");

  useEffect(() => {
    const handle = setTimeout(() => {
      const next = new URLSearchParams();
      if (q) next.set("q", q);
      if (region) next.set("region", region);
      if (country) next.set("country", country);
      if (exam) next.set("exam", exam);
      if (sort && sort !== "rank") next.set("sort", sort);
      startTransition(() => {
        router.replace(`/colleges${next.size ? "?" + next.toString() : ""}`, {
          scroll: false,
        });
      });
    }, 200);
    return () => clearTimeout(handle);
  }, [q, region, country, exam, sort, router]);

  return (
    <div className="glass sticky top-20 z-30 rounded-2xl p-3">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by university, course, country..."
            className="ring-focus w-full rounded-xl border border-border/70 bg-background/50 py-2.5 pl-9 pr-3 text-sm placeholder:text-muted"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <SelectPill
            value={region}
            onChange={setRegion}
            placeholder="All regions"
            options={regions}
          />
          <SelectPill
            value={country}
            onChange={(v) => {
              setCountry(v);
              if (v) setRegion("");
            }}
            placeholder="All countries"
            options={countries}
          />
          <SelectPill
            value={exam}
            onChange={setExam}
            placeholder="Any exam"
            options={["SAT", "ACT", "IELTS", "TOEFL", "GRE", "GMAT", "A-levels", "IB", "JEE", "Gaokao"]}
          />
          <div className="flex items-center gap-1.5 rounded-xl border border-border/70 bg-background/50 px-2 py-1.5 text-xs">
            <SlidersHorizontal className="h-3.5 w-3.5 text-muted" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="ring-focus bg-transparent text-xs focus:outline-none"
            >
              <option value="rank" className="bg-background">
                Top ranked
              </option>
              <option value="fees-asc" className="bg-background">
                Fees: low to high
              </option>
              <option value="fees-desc" className="bg-background">
                Fees: high to low
              </option>
              <option value="name" className="bg-background">
                A–Z
              </option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

function SelectPill({
  value,
  onChange,
  placeholder,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  options: string[];
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="ring-focus rounded-xl border border-border/70 bg-background/50 px-3 py-2 text-xs text-foreground focus:outline-none"
    >
      <option value="" className="bg-background">
        {placeholder}
      </option>
      {options.map((o) => (
        <option key={o} value={o} className="bg-background">
          {o}
        </option>
      ))}
    </select>
  );
}
