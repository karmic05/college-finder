const KEY = "atlas:shortlist";
export const SHORTLIST_EVENT = "atlas:shortlist-changed";

export function getShortlist(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function save(slugs: string[]) {
  window.localStorage.setItem(KEY, JSON.stringify(slugs));
  window.dispatchEvent(new CustomEvent(SHORTLIST_EVENT));
}

export function toggleShortlist(slug: string) {
  const current = getShortlist();
  const next = current.includes(slug)
    ? current.filter((s) => s !== slug)
    : [...current, slug];
  save(next);
  return next.includes(slug);
}

export function inShortlist(slug: string) {
  return getShortlist().includes(slug);
}
