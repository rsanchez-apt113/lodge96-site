export default function PageHead({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section
      className="wrap"
      style={{
        paddingTop: "clamp(2.5rem, 6vw, 4.5rem)",
        paddingBottom: "2.5rem",
        borderBottom: "1px solid var(--rule)",
      }}
    >
      <span className="rubric rubric-red impress d1">{eyebrow}</span>
      <h1 className="display impress d2" style={{ marginTop: "1rem", fontSize: "clamp(2.4rem, 6vw, 4.2rem)" }}>
        {title}
      </h1>
      {children && (
        <div className="impress d3" style={{ marginTop: "1.5rem", maxWidth: "40rem" }}>
          {children}
        </div>
      )}
    </section>
  );
}
