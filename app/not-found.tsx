import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap" style={{ paddingTop: "5rem", minHeight: "50vh" }}>
      <span className="rubric rubric-red">Not found</span>
      <h1 style={{ fontSize: "2.6rem", marginTop: "0.75rem" }}>That page is not here.</h1>
      <p style={{ marginTop: "1rem" }}>
        It may have moved when the site was rebuilt. Try the <Link href="/blog/">blog</Link> or go{" "}
        <Link href="/">home</Link>.
      </p>
    </main>
  );
}
