/**
 * The Pythian library.
 *
 * Every text here is public domain (published before 1931) and has been
 * verified to exist as a free scan. Nobody in the Order has ever gathered
 * these in one place. That is the whole point of the section.
 */

export type Text = {
  slug: string;
  title: string;
  author: string;
  year: number;
  url: string;
  kind: "History" | "Ritual & Monitor" | "Regalia" | "Drill" | "Law";
  star?: boolean;
  /** Position in the weekly book pipeline, if the book is being published chapter by chapter */
  pipeline?: number;
  /** Short note on where the serialisation stands */
  status?: string;
  blurb: string;
  why: string;
};

/** Cover or title-page scan saved from the Internet Archive, named by the scan's identifier. */
export function coverOf(t: { url: string }): string | undefined {
  const id = t.url.split("/details/")[1]?.split(/[/?#]/)[0];
  return id ? `/img/books/${id}.jpg` : undefined;
}

export const LIBRARY: Text[] = [
  {
    slug: "webb-1910",
    title:
      "A History of the Knights of Pythias and Its Branches and Auxiliary",
    author: "Hugh Goold Webb",
    year: 1910,
    url: "https://archive.org/details/historyofknights00webb",
    kind: "History",
    star: true,
    pipeline: 1,
    blurb:
      "The Order's own esoteric history, and the most serious book ever written about it. Webb opens not with 1864 but with the Mysteries of Eleusis, the Mysteries of Isis, the Cabiri, the rise of chivalry, and Pythagoras — then argues the Pythian ritual down out of all of it.",
    why: "If you read one book, read this. It is where the Order explains itself to itself. Note that Webb, to his enormous credit, titles one of his own sections “Order Not Ancient” — he refuses the antiquity claim that other fraternities have never been able to give up.",
  },
  {
    slug: "carnahan-1888",
    title: "Pythian Knighthood: Its History and Literature",
    author: "James R. Carnahan",
    year: 1888,
    url: "https://archive.org/details/pythianknighthoo00carn",
    kind: "History",
    pipeline: 2,
    blurb:
      "Carnahan commanded the Uniform Rank, and he writes like a general. The standard nineteenth-century history, closer to the founding than Webb and less interested in philosophy.",
    why: "The best account of the Order while it was still growing — written by a man who had watched it happen.",
  },
  {
    slug: "van-valkenburg-1877",
    title: "The Knights of Pythias Complete Manual and Text-Book",
    author: "John Van Valkenburg",
    year: 1877,
    url: "https://archive.org/details/knightsofpythia00vanv",
    kind: "Ritual & Monitor",
    pipeline: 4,
    blurb:
      "The working handbook of a lodge in the 1870s: the offices, the order of business, the law, the forms, and the reasoning behind them.",
    why: "This is what a Chancellor Commander of the period actually kept on his desk. It is the most direct answer available to “what did the lodge do on a Thursday night in 1877?”",
  },
  {
    slug: "harris-1901",
    title: "Talks on Pythianism",
    author: "Stapleton L. Harris",
    year: 1901,
    url: "https://archive.org/details/talksonpythianis00harr",
    kind: "History",
    blurb:
      "Short addresses on the meaning of the Order, delivered to lodges at the turn of the century.",
    why: "Reads like the good half of a lodge education program. Useful if you are trying to say something to your own members and want to hear how it was done well.",
  },
  {
    slug: "weeks-1872",
    title: "History of the Knights of Pythias",
    author: "Joseph D. Weeks",
    year: 1872,
    url: "https://archive.org/details/WeeksJDHistoryOfTheKnightsOfPythias1872",
    kind: "History",
    blurb:
      "The earliest history of the Order, written eight years after its founding, while most of the founders were alive to object.",
    why: "Primary source. Everything later written about the founding is downstream of this.",
  },
  {
    slug: "henderson-ames-1894",
    title:
      "Paraphernalia and Supplies, in Strict Accordance with Ritualistic Requirements",
    author: "Henderson-Ames Company",
    year: 1894,
    url: "https://archive.org/details/paraphernaliasup00hend",
    kind: "Regalia",
    star: true,
    blurb:
      "A regalia catalog — and, accidentally, one of the best visual records of the Order that exists. Page after page of engraved plates: helms, swords, battle-axes, altars, the furniture of a Castle Hall, priced to the dollar.",
    why: "You cannot understand what a lodge room looked like from a history book. You can from a sales catalog. The engravings in this volume are the source of the artwork on this site.",
  },
  {
    slug: "cincinnati-regalia-1895",
    title:
      "Illustrated Catalogue No. 10 of K. of P. Lodge Supplies, Paraphernalia, Costumes, etc.",
    author: "Cincinnati Regalia Company",
    year: 1895,
    url: "https://archive.org/details/illustratedcatal00cinc",
    kind: "Regalia",
    blurb:
      "The companion volume from the rival supplier, keyed explicitly to the revised ritual. Costumes, staging, and properties.",
    why: "Read alongside Henderson-Ames, this tells you what the Order was buying, which tells you what it was doing.",
  },
  {
    slug: "carnahan-tactics-1883",
    title:
      "Tactics and Manual for the Uniform Rank: School of the Knight, Division and Battalion; Sword and Axe Manual",
    author: "Brig.-Gen. James R. Carnahan",
    year: 1883,
    url: "https://archive.org/details/tacticsmanualfro00carn",
    kind: "Drill",
    blurb:
      "The drill book of the Uniform Rank — the Order's military branch, which at its height put roughly forty thousand men in uniform across nearly a thousand companies, organized on U.S. Army lines by Civil War veterans.",
    why: "Contains the School of the Axe and Spear. The battle-axe, not the sword, is the distinctively Pythian arm, and this is why. The Uniform Rank died in the 1950s with the veterans who built it.",
  },
  {
    slug: "corner-stones-1918",
    title: "Ceremonies of Laying Corner-Stones and Dedicating Castle Halls",
    author:
      "Supreme Lodge, Knights of Pythias of North and South America, Europe, Asia and Africa",
    year: 1918,
    url: "https://archive.org/details/knightsofpythias00knig",
    kind: "Ritual & Monitor",
    blurb:
      "The ceremonies a lodge of the period used to lay a cornerstone and dedicate a new Castle Hall, from the Pythian order that grew among Black Americans after 1880.",
    why: "A rare look at how a Castle Hall was formally opened, in words written to be spoken aloud on the day.",
  },
  {
    slug: "first-digest-1877",
    title: "First Digest of the Laws of the Supreme Lodge",
    author: "Supreme Lodge, Knights of Pythias",
    year: 1877,
    url: "https://archive.org/details/firstdigestoflaw00knig",
    kind: "Law",
    blurb: "The constitutional law of the Order as it stood in 1877.",
    why: "Dry, and indispensable if you want to know how the Order actually governed itself.",
  },
];

export const KINDS = [
  "History",
  "Ritual & Monitor",
  "Regalia",
  "Drill",
  "Law",
] as const;

/** Other Pythian books, not yet in the library above. */
export const QUEUE = [
  { order: 3, title: "Pythian History", author: "Kennedy", year: "1904", note: "A history of the Order by one of its Past Supreme Representatives, written forty years after the founding." },
  { order: 5, title: "Damon and Pythias", author: "John Banim", year: "1821", note: "The Irish playwright's tragedy, first staged at Covent Garden in London. Rathbone saw in it the friendship he built the Order around." },
  { order: 6, title: "History and Manual of the Colored Knights of Pythias", author: "Williams, Green and Jones", year: "1917", note: "A history and manual of the Knights of Pythias of North America, South America, Europe, Asia, Africa and Australia, written by three of its officers." },
  { order: 7, title: "A History of the Order of Knights of Pythias in Indiana", author: "Bowers", year: "Early 1900s", note: "The story of the Order in Indiana,, the home state of James R. Carnahan." },
];

/** A very short note on each book and the person or firm behind it, from its title page and known history. */
export const ABOUT: Record<string, string> = {
  "webb-1910": "Capt. Hugh Goold Webb was a Past Chancellor and Past Grand Representative from California and a member of the Uniform Rank. The Uniform Rank's own cooperative association published the book in Anaheim in 1910.",
  "carnahan-1888": "James R. Carnahan was a former Adjutant-General of Indiana, a Past Grand Chancellor and the general commanding the Uniform Rank. His 1888 history also prints the full text of the play Damon and Pythias.",
  "van-valkenburg-1877": "John Van Valkenburg was a Past Grand Chancellor and Supreme Representative. His manual, published in Philadelphia in 1877, gathers the Order's history, the lessons of each rank and forms for laying cornerstones and dedicating halls.",
  "harris-1901": "The Rev. S. L. Harris published these talks in Atlanta in 1901, with an introduction by Hamilton Douglas, Georgia's Supreme Representative. It reads the Order's lessons as a minister would.",
  "weeks-1872": "Joseph Dame Weeks wrote this only eight years after the Order was founded, which makes it one of the earliest histories of the Knights.",
  "henderson-ames-1894": "The Henderson-Ames Company of Kalamazoo, Michigan, made regalia for fraternal orders. Catalogue No. 42 shows what a lodge of 1894 bought to stage its ritual.",
  "cincinnati-regalia-1895": "The Cincinnati Regalia Company made lodge supplies, costumes and paraphernalia. Its secretary, Howard Douglass, was a Past Supreme Chancellor of the Order.",
  "carnahan-tactics-1883": "James R. Carnahan, later commander of the Uniform Rank, wrote this drill manual with Hamilton in 1883, when the Uniform Rank was a marching force of its own.",
  "corner-stones-1918": "Printed in St. Louis in 1918, these are the words a lodge spoke aloud when it laid a cornerstone or opened a new Castle Hall.",
  "first-digest-1877": "Published in Chicago in 1877, this first digest gathered the laws and rulings of the Supreme Lodge of the World in one volume.",
};
