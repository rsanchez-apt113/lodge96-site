import type { Metadata } from "next";
import Link from "next/link";
import Crest from "@/components/Crest";
import PageHead from "@/components/PageHead";
import Plate from "@/components/Plate";
import { LINKS } from "@/lib/site";

export const metadata: Metadata = {
  title: "History of the Order",
  description:
    "Damon and Pythias, Justus Rathbone and the founding of the Knights of Pythias in Washington in 1864, the three ranks, and the story of Pythians in Nevada and Clark County Lodge #96.",
};

const YEARS: [string, string][] = [
  ["1864", "Justus Rathbone and thirteen men institute Washington Lodge No. 1 in Washington, D.C., on February 19."],
  ["1864", "The Grand Lodge of the District of Columbia is organized on April 8."],
  ["1868", "The Supreme Lodge is organized on August 11 to govern the whole Order."],
  ["1870", "The Supreme Lodge incorporates under a new act of Congress for corporations in the District of Columbia."],
  ["1894", "Congress passes an act incorporating the Supreme Lodge by name, approved June 29."],
  ["1923", "Membership reaches roughly 908,000, close to its all-time peak."],
  ["1939", "A Pythian lodge opens in Boulder City, Nevada."],
  ["1996", "Clark County Lodge #96 is re-formed in Boulder City by Knights who had moved west."],
];

const RANKS = [
  {
    n: "I",
    name: "Page",
    virtue: "Friendship",
    color: "Blue",
    cls: "rank-page",
    body: "The first rank is given over to friendship, and to the idea at the heart of the Damon and Pythias story: that a man's word can be worth his life.",
  },
  {
    n: "II",
    name: "Esquire",
    virtue: "Charity",
    color: "Gold",
    cls: "rank-esquire",
    body: "The second rank turns to charity, in the old and wider sense of the word. It asks how a brotherhood should treat its members when they stumble.",
  },
  {
    n: "III",
    name: "Knight",
    virtue: "Benevolence",
    color: "Red",
    cls: "rank-knight",
    body: "The third rank makes the candidate a Knight. Its lesson is benevolence: good will toward others, put into practice and not just professed.",
  },
];

export default function HistoryPage() {
  return (
    <main>
      <PageHead eyebrow="Since February 19, 1864" title="History of the Order" />

      <section className="wrap" style={{ paddingTop: "2.5rem" }}>
        <dl
          style={{
            display: "grid",
            gridTemplateColumns: "auto 1fr",
            gap: "0.6rem 1.25rem",
            margin: 0,
            padding: "1.25rem 0",
            borderTop: "3px double var(--rule)",
            borderBottom: "3px double var(--rule)",
            maxWidth: "46rem",
          }}
        >
          {YEARS.map(([y, text], i) => (
            <div key={i} style={{ display: "contents" }}>
              <dt style={{ fontFamily: "var(--font-display)", fontSize: "1.45rem", color: "var(--red)", fontVariantNumeric: "tabular-nums" }}>{y}</dt>
              <dd style={{ margin: 0, alignSelf: "center" }}>{text}</dd>
            </div>
          ))}
        </dl>

        <div className="prose" style={{ marginTop: "3rem" }}>
          <h2>A legend of friendship</h2>
          <Plate
            float="right"
            src="/img/pd/damon-and-pythias-1914.jpg"
            alt="Two actors in Greek costume clasp hands, one in a toga and one in armor"
            caption="Damon and Pythias as Hollywood saw them, in a still from the 1914 silent film."
            credit="Public domain, Wikimedia Commons"
            href="https://commons.wikimedia.org/wiki/Category:The_Story_of_Damon_and_Pythias"
          />
          <p className="dropcap">
            The Knights of Pythias take their name from a story told in the ancient world about two followers of
            Pythagoras in Syracuse. A man condemned to death by the tyrant Dionysius asks leave to go home and settle his
            affairs. His friend offers to stand in his place and die if he does not return. He returns at the last
            moment, and the tyrant, undone by it, asks to be admitted to their friendship.
          </p>
          <p>
            Every rank and every ceremony the Order has ever held is an elaboration of that one question: would you stand
            surety for another man with your life? In the oldest sources, Cicero among them, the friend is called
            Phintias. The name the Order carries is a later spelling of it.
          </p>

          <h2>Born in the last year of the Civil War</h2>
          <Plate
            float="left"
            src="/img/pd/rathbone.jpg"
            alt="Engraved portrait of Justus Henry Rathbone wearing a Pythian jewel"
            caption="Justus Henry Rathbone, founder and Past Supreme Chancellor of the Order."
            credit="Library of Congress"
            href="https://www.loc.gov/item/2003656896/"
          />
          <p>
            Justus Henry Rathbone was a musician, an amateur actor and a schoolteacher in Eagle Harbor, Michigan, when he
            wrote a ritual based on the story. He had found it in a play by the Irish dramatist John Banim, first staged
            in London in 1821. The war brought him east, first as a citizen nurse at an army hospital and then as a
            Treasury Department clerk in Washington.
          </p>
          <p>
            On February 19, 1864, Rathbone and thirteen men instituted Washington Lodge No. 1. He believed a divided
            country needed a brotherhood built on friendship, and the Order was meant from the start to bind North and
            South together again once the fighting stopped. Four days before the founding he had given the obligation to
            his first members on a pocket Bible his mother gave him. The Order still keeps it.
          </p>

          <h2 className="clear">A charter from Congress</h2>
          <Plate
            float="right"
            src="/img/pd/memorial-chart-1875.jpg"
            alt="An ornate engraved Knights of Pythias memorial chart with scenes from the ranks"
            caption="A memorial chart from the Supreme Lodge of the World, the certificate a new Knight received around 1875. Lithograph by T. Hunter of Philadelphia."
            credit="Library of Congress"
            href="https://www.loc.gov/item/2011645614/"
          />
          <p>
            The Grand Lodge of the District of Columbia was organized that April and the Supreme Lodge in 1868. In 1870
            the Supreme Lodge incorporated under a new act of Congress that let organizations in the District of Columbia
            incorporate by general law. In 1894 Congress went further and passed an act incorporating the Supreme Lodge
            of the Knights of Pythias by name.
          </p>
          <p>
            Pythian tradition holds that President Lincoln read the ritual and urged the founders to seek a charter from
            Congress. It is a story the Order has told for well over a century. No record of those words survives from
            Lincoln&rsquo;s own lifetime, so we tell it here as tradition.
          </p>

          <h2 className="clear">Growth</h2>
          <p>
            The Order spread fast after the war. The Grand Lodge of Ontario was instituted in 1872, and by 1923 the
            Knights of Pythias counted roughly 908,000 members. Lodges ran an Endowment Rank that sold life insurance to
            working families who had none, and a Uniform Rank that drilled and marched with sword and battle-axe on Army
            lines.
          </p>
          <p>
            Presidents William McKinley, Warren G. Harding and Franklin D. Roosevelt were Knights. So were Vice President
            Hubert Humphrey, Justices Hugo Black and Benjamin Cardozo, William Jennings Bryan and Louis Armstrong.
          </p>
          <Plate
            src="/img/pd/uniform-rank-richmond-1902.jpg"
            alt="A crowd of uniformed Knights gathered in a street before a parade"
            caption="Part of the Uniform Rank just before the parade at Richmond, May 20, 1902."
            credit="Public domain, Wikimedia Commons"
            href="https://commons.wikimedia.org/wiki/File:Richmond_Knights_of_Pythias,_May_20_1902.jpg"
          />
        </div>
      </section>

      <section className="castle" style={{ padding: "5rem 0", marginTop: "4rem" }}>
        <div className="wrap" style={{ position: "relative" }}>
          <div style={{ textAlign: "center", maxWidth: "42rem", margin: "0 auto" }}>
            <span className="rubric">The Castle Hall</span>
            <h2 style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", marginTop: "1rem", color: "var(--candle)" }}>Three ranks</h2>
            <p style={{ marginTop: "1.5rem", color: "var(--ink-soft)" }}>
              A Pythian is made in three ranks. Rathbone was a musician and an actor, and the ritual he wrote is theater,
              with staging, costume and speeches. Each rank carries a colour, and those three colours are where this
              site takes its own.
            </p>
            <p style={{ color: "var(--ink-faint)", fontSize: "1rem" }}>
              What happens inside a Castle Hall stays there. What follows is only what the Order has always said in
              public.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(15rem, 1fr))",
              marginTop: "3.5rem",
              borderTop: "1px solid var(--rule)",
            }}
          >
            {RANKS.map((rank, i) => (
              <div
                key={rank.name}
                className={rank.cls}
                style={{
                  padding: "2.25rem 1.75rem",
                  borderLeft: i === 0 ? "none" : "1px solid var(--rule)",
                  borderTop: "3px solid var(--accent)",
                  marginTop: "-1px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}>
                  <span style={{ fontFamily: "var(--font-display)", color: "var(--accent)", letterSpacing: "0.2em" }}>{rank.n}</span>
                  <span className="rubric" style={{ color: "var(--accent)", display: "inline" }}>{rank.color}</span>
                </div>
                <h3 style={{ fontSize: "2rem", marginTop: "0.75rem", color: "var(--ink)" }}>{rank.name}</h3>
                <div className="rubric" style={{ marginTop: "0.5rem" }}>{rank.virtue}</div>
                <p style={{ marginTop: "1.1rem", color: "var(--ink-soft)", fontSize: "1rem", marginBottom: 0 }}>{rank.body}</p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "3.5rem", color: "var(--candle)", opacity: 0.5 }}>
            <Crest size={140} mono className="engraving" />
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: "4rem" }}>
        <div className="prose">
          <h2>Pythians in Nevada</h2>
          <Plate
            float="right"
            src="/img/pd/virginia-city-hall.jpg"
            alt="The two-story Knights of Pythias hall in Virginia City with its iron balcony"
            caption="The Pythian hall in Virginia City, photographed for the Historic American Buildings Survey in 1937."
            credit="Library of Congress"
            href="https://www.loc.gov/item/nv0010/"
          />
          <p>
            Nevada once counted 45 Pythian lodges and more than 2,000 members, in Virginia City and Gold Hill, in Eureka,
            Tonopah and Goldfield, and in nearly every mining camp and railroad town that could raise a hall. Nevada Lodge
            No. 1 built its own hall in Virginia City in 1876, and it still stands. The camps faded and most of the halls
            were sold.
          </p>
          <p>
            The Las Vegas Review-Journal reported that the banner of Shoshone Lodge No. 31, from the ghost town of
            Rhyolite, passed into the keeping of our lodge.
          </p>

          <h2 className="clear">Clark County Lodge #96</h2>
          <Plate
            float="right"
            src="/img/site/members-lodge-photo-2.jpg"
            alt="The lodge's front window lettered Knights of Pythias, Clark County Lodge No. 96, with the F.C.B. emblem"
            caption="Our front window on Wyoming Avenue in Boulder City."
            credit="Clark County Lodge No. 96"
          />
          <p>
            Our lodge has two beginnings. The Knights of Pythias first opened a lodge in Boulder City in 1939,
            according to a 2026 profile of the lodge on bouldercity.com.
          </p>
          <p>
            In 1996 the lodge was re-formed, largely by retired Knights from Brooklyn, New York, who had settled in
            Boulder City, according to the Las Vegas Review-Journal. Our list of{" "}
            <Link href="/members/">Past Chancellor Commanders</Link> begins that year with Dan Deanin. We are still
            piecing together what happened in the years between, and we will add it here as we learn it.
          </p>
          <p>
            Today we are the only Pythian lodge in southern Nevada. We meet on the second Thursday of every month.
          </p>
          <p>
            <Link href="/members/">Meet the officers</Link> · <Link href="/join/">Ask about joining</Link>
          </p>

          <p style={{ fontSize: "0.9rem", color: "var(--ink-faint)", marginTop: "3rem" }}>
            Sources: <a href={LINKS.supremeHistory}>Supreme Lodge history</a>,{" "}
            <a href="https://en.wikipedia.org/wiki/Knights_of_Pythias">Wikipedia</a>,{" "}
            <a href="https://www.govinfo.gov/link/statute/28/96">the 1894 act in the Statutes at Large</a>,{" "}
            <a href="https://www.loc.gov/item/nv0010/">Library of Congress survey of the Virginia City hall</a> and the{" "}
            <a href="https://www.reviewjournal.com/news/pythians-trace-roots-to-states-earliest-days/">Las Vegas Review-Journal</a> and{" "}
            <a href="https://www.bouldercity.com/knights-of-pythias-offer-community-support/">bouldercity.com</a>.
          </p>
        </div>
      </section>
    </main>
  );
}
