import { asset } from "@/lib/site";

/** A historical picture with a caption and a credit line, styled like a plate in an old book. */
export default function Plate({
  src,
  alt,
  caption,
  credit,
  href,
  width = "100%",
  float,
}: {
  src: string;
  alt: string;
  caption: string;
  credit: string;
  /** link to the source record */
  href?: string;
  width?: string;
  /** float beside the text on wide screens */
  float?: "left" | "right";
}) {
  return (
    <figure className={`plate${float ? ` plate-${float}` : ""}`} style={{ maxWidth: width }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset(src)} alt={alt} loading="lazy" />
      <figcaption>
        {caption}{" "}
        <span className="plate-credit">
          {href ? (
            <a href={href} target="_blank" rel="noopener noreferrer">{credit}</a>
          ) : (
            credit
          )}
        </span>
      </figcaption>
    </figure>
  );
}
