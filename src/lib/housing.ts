import type { College } from "./types";
import listingsData from "@/data/housing-listings.json";

type CityTier = "ultra" | "high" | "upper-mid" | "mid" | "low";

const cityTiers: Record<string, CityTier> = {
  "New York, NY": "ultra",
  "London": "ultra",
  "Hong Kong": "ultra",
  "San Francisco": "ultra",
  "Stanford, CA": "ultra",
  "Cambridge, MA": "ultra",
  "Los Angeles, CA": "high",
  "Singapore": "high",
  "Paris": "high",
  "Tokyo": "high",
  "Sydney": "high",
  "Zurich": "ultra",
  "Lausanne": "high",
  "Toronto, ON": "high",
  "Vancouver, BC": "high",
  "Copenhagen": "high",
  "Stockholm": "high",
  "Amsterdam": "high",
  "Dublin": "high",
  "Seoul": "upper-mid",
  "Melbourne": "upper-mid",
  "Princeton, NJ": "upper-mid",
  "Pittsburgh, PA": "mid",
  "Baltimore, MD": "mid",
  "Ann Arbor, MI": "mid",
  "New Haven, CT": "upper-mid",
  "Durham, NC": "mid",
  "Evanston, IL": "upper-mid",
  "Chicago, IL": "upper-mid",
  "Montreal, QC": "mid",
  "Pasadena, CA": "upper-mid",
  "Philadelphia, PA": "upper-mid",
  "Berkeley, CA": "ultra",
  "Ithaca, NY": "mid",
  "Oxford": "high",
  "Cambridge": "high",
  "Edinburgh": "upper-mid",
  "Munich": "high",
  "Heidelberg": "mid",
  "Milan": "upper-mid",
  "Delft": "upper-mid",
  "Leuven": "mid",
  "Beijing": "mid",
  "Shanghai": "upper-mid",
  "Kyoto": "mid",
  "Daejeon": "low",
  "Bengaluru": "low",
  "Mumbai": "mid",
  "Delhi": "low",
  "Chennai": "low",
  "Ahmedabad": "low",
  "Canberra": "mid",
  "Auckland": "upper-mid",
  "São Paulo": "mid",
  "Buenos Aires": "mid",
  "Santiago": "mid",
  "Cape Town": "mid",
  "Stellenbosch": "mid",
  "Beirut": "mid",
  "Thuwal": "low",
  "Haifa": "mid",
  "Tel Aviv": "high",
  "Jouy-en-Josas": "upper-mid",
  "Fontainebleau": "mid",
};

const tierRanges: Record<CityTier, { min: number; max: number }> = {
  ultra: { min: 1400, max: 3200 },
  high: { min: 900, max: 2000 },
  "upper-mid": { min: 700, max: 1400 },
  mid: { min: 450, max: 900 },
  low: { min: 180, max: 500 },
};

export type HousingOption = {
  kind: "Campus dorm" | "Shared apartment" | "Studio" | "Homestay";
  rent_usd_month: { min: number; max: number };
  blurb: string;
};

export type RealListing = {
  title: string;
  price_usd: number;
  type: string;
  url: string;
};

export type LiveHousing = {
  source: "HousingAnywhere" | "Spotahome";
  source_url: string;
  listings: RealListing[];
};

/** Map a college's city to the listings key. */
const cityAlias: Record<string, string> = {
  "Cambridge, MA": "Boston",
  "Stanford, CA": "Boston",
  "New York, NY": "New York",
  "Princeton, NJ": "New York",
  "New Haven, CT": "New York",
  "Medford, MA": "Boston",
  "Providence, RI": "Boston",
  "Hanover, NH": "Boston",
  "Ithaca, NY": "New York",
  "Evanston, IL": "New York",
  "Chicago, IL": "New York",
  "Pasadena, CA": "Boston",
  "Philadelphia, PA": "New York",
  "Berkeley, CA": "Boston",
  "Baltimore, MD": "New York",
  "Pittsburgh, PA": "New York",
  "Ann Arbor, MI": "New York",
  "Durham, NC": "New York",
  "Notre Dame, IN": "New York",
  "West Lafayette, IN": "New York",
  "Columbus, OH": "New York",
  "Madison, WI": "New York",
  "Minneapolis, MN": "New York",
  "Charlottesville, VA": "New York",
  "Nashville, TN": "New York",
  "Houston, TX": "New York",
  "St. Louis, MO": "New York",
  "Atlanta, GA": "New York",
  "Urbana, IL": "New York",
  "Chapel Hill, NC": "New York",
  "University Park, PA": "New York",
  "Gainesville, FL": "New York",
  "San Diego, CA": "Boston",
  "Davis, CA": "Boston",
  "Santa Barbara, CA": "Boston",
  "Seattle, WA": "Boston",
  "Austin, TX": "New York",
  "Washington, D.C.": "New York",
  "Los Angeles, CA": "Boston",
  "Cambridge": "Oxford",
  "Delft": "Rotterdam",
  "Leiden": "Rotterdam",
  "Eindhoven": "Rotterdam",
  "Utrecht": "Amsterdam",
  "Groningen": "Rotterdam",
  "Wageningen": "Rotterdam",
  "Heidelberg": "Munich",
  "Aachen": "Munich",
  "Freiburg": "Munich",
  "Bonn": "Munich",
  "Frankfurt": "Munich",
  "Tübingen": "Munich",
  "Geneva": "Stockholm",
  "Basel": "Stockholm",
  "Lausanne": "Stockholm",
  "Fontainebleau": "Paris",
  "Jouy-en-Josas": "Paris",
  "Palaiseau": "Paris",
  "Bologna": "Milan",
  "Padua": "Milan",
  "Rome": "Milan",
  "Coventry": "London",
  "Manchester": "London",
  "Bristol": "London",
  "Glasgow": "Edinburgh",
  "Birmingham": "London",
  "Durham": "London",
  "Leeds": "London",
  "Espoo": "Stockholm",
  "Helsinki": "Stockholm",
  "Uppsala": "Stockholm",
  "Lund": "Copenhagen",
  "Aarhus": "Copenhagen",
  "Oslo": "Copenhagen",
};

export function getLiveListings(city: string | undefined): LiveHousing | null {
  if (!city) return null;
  const key = cityAlias[city] ?? city;
  const data = (listingsData as {
    cities: Record<string, LiveHousing>;
  }).cities[key];
  return data ?? null;
}

export function getHousingOptions(college: College): HousingOption[] {
  const tier = cityTiers[college.city ?? ""] ?? "mid";
  const base = tierRanges[tier];
  const scale = (a: number, b: number) => ({
    min: Math.round(base.min * a),
    max: Math.round(base.max * b),
  });

  return [
    {
      kind: "Campus dorm",
      rent_usd_month: scale(0.55, 0.7),
      blurb: "On-campus residence, usually bundled with meal plan and utilities.",
    },
    {
      kind: "Shared apartment",
      rent_usd_month: scale(0.85, 1.0),
      blurb: "Split a 2–3 bedroom with classmates — the most popular option.",
    },
    {
      kind: "Studio",
      rent_usd_month: scale(1.1, 1.45),
      blurb: "Solo studio or 1-bed within cycling distance of campus.",
    },
    {
      kind: "Homestay",
      rent_usd_month: scale(0.65, 0.9),
      blurb: "Live with a local host family — often includes meals.",
    },
  ];
}

type LinkOpts = { minBudget?: number; maxBudget?: number };

export function housingSearchUrls(college: College, opts: LinkOpts = {}) {
  const city = college.city ?? college.country;
  const cityEncoded = encodeURIComponent(city);
  const uni = encodeURIComponent(college.name);
  const hipolabsCity = cityAlias[city] ?? city;
  const haCity = encodeURIComponent(hipolabsCity.replace(/,.*$/, "").trim());
  const priceQ =
    opts.minBudget != null || opts.maxBudget != null
      ? `?priceMin=${opts.minBudget ?? 0}&priceMax=${opts.maxBudget ?? 10000}`
      : "";

  return [
    {
      label: "HousingAnywhere",
      url: `https://housinganywhere.com/s/${haCity}${priceQ}`,
    },
    {
      label: "Spotahome",
      url: `https://www.spotahome.com/s/${haCity.toLowerCase()}${
        opts.minBudget != null || opts.maxBudget != null
          ? `?min-budget=${opts.minBudget ?? 0}&max-budget=${opts.maxBudget ?? 10000}`
          : ""
      }`,
    },
    {
      label: "Uniplaces",
      url: `https://www.uniplaces.com/accommodation/${haCity.toLowerCase()}`,
    },
    {
      label: "University housing office",
      url: `${college.website.replace(/\/$/, "")}/housing`,
    },
    {
      label: `Google: housing near ${college.name}`,
      url: `https://www.google.com/search?q=${uni}+student+housing`,
    },
  ];
}
