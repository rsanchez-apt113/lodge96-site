/** Site-wide settings. Everything a weekly run or a lodge officer might change lives here. */

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/$/, "");
/** While the site is a preview, search engines are told to stay away. */
export const IS_PREVIEW = Boolean(process.env.NEXT_PUBLIC_PREVIEW);

/** Prefix a path inside /public (or any raw href) with the base path. */
export function asset(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}

/** Absolute URL for feeds, sitemaps and share cards. */
export function absolute(path: string): string {
  return `${SITE_URL}${BASE_PATH}${path}`;
}

export const LODGE = {
  name: "Clark County Lodge No. 96",
  longName: "Clark County Lodge No. 96, Knights of Pythias",
  town: "Boulder City, Nevada",
  address: "1320 Wyoming Ave, Boulder City, NV 89005",
  meets: "the second Thursday of every month",
  meetTime: "Fellowship at 6:30, lodge at 7:00",
  secretary: {
    name: "Jerry Roth",
    phone: "702-565-1430",
    tel: "+17025651430",
    email: "rothjdr1945@aol.com",
  },
  /** Set this once the lodge confirms its Facebook Page address. */
  facebook: "",
};

export const LINKS = {
  supreme: "https://www.pythias.org/",
  supremeHistory: "https://pythias.org/supreme/history",
  nevada: "http://www.knightsofpythiasnevada.org/",
};
