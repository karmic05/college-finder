import type { College } from "./types";

const byCountry: Record<
  string,
  { fall: string; spring?: string; note: string }
> = {
  "United States": {
    fall: "Jan 1 – 15 (Common App regular decision)",
    spring: "Oct 1 (some programs)",
    note: "Early Decision / Early Action typically Nov 1.",
  },
  "Canada": {
    fall: "Jan – Feb",
    spring: "Sep – Oct",
    note: "Deadlines vary by province; many rolling.",
  },
  "United Kingdom": {
    fall: "Jan 29 (UCAS equal consideration)",
    note: "Oxford, Cambridge, medicine, dentistry, veterinary: Oct 15.",
  },
  "Germany": {
    fall: "Jul 15",
    spring: "Jan 15",
    note: "Uni-assist processing required for non-EU — apply 4–6 weeks earlier.",
  },
  "France": {
    fall: "Jan – Mar (Parcoursup / individual)",
    note: "Campus France procedure required for ~40 countries.",
  },
  "Switzerland": {
    fall: "Apr 30",
    note: "Some programs close in late February.",
  },
  "Italy": {
    fall: "Apr – Jun",
    spring: "Sep – Nov",
    note: "Pre-enrollment via Universitaly for non-EU.",
  },
  "Netherlands": {
    fall: "Jan 15 (numerus fixus) or May 1",
    note: "Studielink submissions — numerus fixus courses close in January.",
  },
  "Belgium": {
    fall: "Apr – May",
    note: "English-taught programs often have earlier deadlines.",
  },
  "Sweden": {
    fall: "Jan 15",
    spring: "Aug 15",
    note: "Universityadmissions.se handles most applications.",
  },
  "Denmark": {
    fall: "Jan 15 (Quota 2) / Mar 15 (Quota 1)",
    note: "Optagelse.dk is the main portal.",
  },
  "Ireland": {
    fall: "Feb 1 (CAO)",
    note: "Late applications accepted until May with higher fee.",
  },
  "Spain": {
    fall: "Jun – Jul",
    note: "Non-EU students typically apply Apr – Jun via UNEDasiss.",
  },
  "Singapore": {
    fall: "Feb – Mar",
    note: "NUS / NTU international rounds open Oct – Mar.",
  },
  "China": {
    fall: "Mar – Jun",
    spring: "Oct – Dec",
    note: "International applications separate from Gaokao.",
  },
  "Hong Kong": {
    fall: "Nov – Jan",
    note: "Most universities use Non-JUPAS portals for internationals.",
  },
  "Japan": {
    fall: "Dec – Feb",
    spring: "Aug – Oct",
    note: "Many English-taught programs: separate schedule.",
  },
  "South Korea": {
    fall: "May – Jun",
    spring: "Oct – Nov",
    note: "International admissions open earlier than domestic.",
  },
  "India": {
    fall: "Apr – Jun (post JEE / CUET)",
    note: "IIMs use CAT; apply Aug – Sep for next year's PGP.",
  },
  "Australia": {
    fall: "Oct – Nov",
    spring: "Apr – May",
    note: "Two major intakes: February (Semester 1) and July (Semester 2).",
  },
  "New Zealand": {
    fall: "Dec 1",
    spring: "May – Jun",
    note: "Feb and Jul intakes; apply ~3 months prior.",
  },
  "Brazil": {
    fall: "Oct – Dec (FUVEST)",
    note: "Single entrance exam per state.",
  },
  "Argentina": {
    fall: "Oct – Feb",
    note: "Most programs open application year-round.",
  },
  "Chile": {
    fall: "Nov – Jan (PAES)",
    note: "International admissions separate from PAES.",
  },
  "South Africa": {
    fall: "Aug – Sep",
    note: "Main intake in January/February.",
  },
  "Lebanon": {
    fall: "Jan – Mar",
    note: "AUB rolling admissions after early January.",
  },
  "Saudi Arabia": {
    fall: "Jan 15",
    note: "KAUST fall cycle; graduate-only applications.",
  },
  "Israel": {
    fall: "Mar – May",
    spring: "Oct – Nov",
    note: "International School of Medicine has earlier December deadline.",
  },
};

export function getDeadlines(college: College) {
  if (college.deadlines) return college.deadlines;
  const country = byCountry[college.country];
  if (!country) {
    return {
      fall: "Varies — check university site",
      note: "Deadlines depend on program and applicant type.",
    };
  }
  return {
    fall: country.fall,
    spring: country.spring,
    note: country.note,
  };
}
