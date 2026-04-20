export type HipolabsUniversity = {
  name: string;
  country: string;
  alpha_two_code: string;
  "state-province": string | null;
  domains: string[];
  web_pages: string[];
};

export type CuratedCollege = {
  name: string;
  country: string;
  region: "North America" | "Europe" | "Asia" | "Oceania" | "South America" | "Africa" | "Middle East";
  city?: string;
  world_rank: number;
  regional_rank: number;
  tuition_usd: number | null;
  tuition_note?: string;
  courses: string[];
  exams: string[];
  application_url: string;
  website: string;
  accent: string;
  accent_hex?: string;
  blurb: string;
  deadlines?: {
    fall?: string;
    spring?: string;
    rolling?: boolean;
    note?: string;
  };
};

export type College = CuratedCollege & {
  slug: string;
};

export type BasicCollege = {
  name: string;
  country: string;
  domain: string;
  website: string;
};
