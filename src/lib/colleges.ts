import curatedRaw from "@/data/colleges.json";
import batch2Raw from "@/data/colleges-batch-2.json";
import type {
  BasicCollege,
  College,
  CuratedCollege,
  HipolabsUniversity,
} from "./types";
import { slugify } from "./utils";

const curated = [...(curatedRaw as CuratedCollege[]), ...(batch2Raw as CuratedCollege[])];

export function allColleges(): College[] {
  return curated.map((c) => ({ ...c, slug: slugify(c.name) }));
}

export function getCollegeBySlug(slug: string): College | undefined {
  return allColleges().find((c) => c.slug === slug);
}

export function getFeatured(limit = 6): College[] {
  return [...allColleges()]
    .sort((a, b) => a.world_rank - b.world_rank)
    .slice(0, limit);
}

export function getRegions() {
  const set = new Set(curated.map((c) => c.region));
  return Array.from(set).sort();
}

export function getCountries() {
  const set = new Set(curated.map((c) => c.country));
  return Array.from(set).sort();
}

type SearchParams = {
  q?: string;
  region?: string;
  country?: string;
  exam?: string;
  course?: string;
  sort?: "rank" | "fees-asc" | "fees-desc" | "name";
};

export function searchColleges(params: SearchParams): College[] {
  const q = params.q?.trim().toLowerCase();
  let results = allColleges();

  if (q) {
    results = results.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.country.toLowerCase().includes(q) ||
        (c.city && c.city.toLowerCase().includes(q)) ||
        c.courses.some((course) => course.toLowerCase().includes(q)),
    );
  }
  if (params.region) results = results.filter((c) => c.region === params.region);
  if (params.country) results = results.filter((c) => c.country === params.country);
  if (params.exam) {
    const exam = params.exam.toLowerCase();
    results = results.filter((c) =>
      c.exams.some((e) => e.toLowerCase().includes(exam)),
    );
  }
  if (params.course) {
    const course = params.course.toLowerCase();
    results = results.filter((c) =>
      c.courses.some((cc) => cc.toLowerCase().includes(course)),
    );
  }

  switch (params.sort) {
    case "fees-asc":
      results = [...results].sort(
        (a, b) => (a.tuition_usd ?? Infinity) - (b.tuition_usd ?? Infinity),
      );
      break;
    case "fees-desc":
      results = [...results].sort(
        (a, b) => (b.tuition_usd ?? -Infinity) - (a.tuition_usd ?? -Infinity),
      );
      break;
    case "name":
      results = [...results].sort((a, b) => a.name.localeCompare(b.name));
      break;
    default:
      results = [...results].sort((a, b) => a.world_rank - b.world_rank);
  }

  return results;
}

const HIPOLABS_URL = "https://universities.hipolabs.com/search";

export async function fetchHipolabs(params: {
  name?: string;
  country?: string;
}): Promise<HipolabsUniversity[]> {
  const qs = new URLSearchParams();
  if (params.name) qs.set("name", params.name);
  if (params.country) qs.set("country", params.country);
  const url = `${HIPOLABS_URL}?${qs.toString()}`;

  try {
    const res = await fetch(url, {
      next: { revalidate: 60 * 60 * 24 },
    });
    if (!res.ok) return [];
    return (await res.json()) as HipolabsUniversity[];
  } catch {
    return [];
  }
}

export async function discoverBasic(params: {
  q?: string;
  country?: string;
}): Promise<BasicCollege[]> {
  if (!params.q && !params.country) return [];
  const hipo = await fetchHipolabs({
    name: params.q,
    country: params.country,
  });
  if (hipo.length === 0) return [];

  const curatedNames = new Set(curated.map((c) => c.name.toLowerCase()));
  const seen = new Set<string>();

  return hipo
    .filter((h) => {
      const n = h.name.toLowerCase();
      if (curatedNames.has(n)) return false;
      if (seen.has(n)) return false;
      seen.add(n);
      return true;
    })
    .slice(0, 120)
    .map((h) => ({
      name: h.name,
      country: h.country,
      domain: h.domains?.[0] ?? "",
      website: h.web_pages?.[0] ?? `https://${h.domains?.[0] ?? ""}`,
    }));
}
