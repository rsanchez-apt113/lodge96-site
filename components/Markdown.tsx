import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { asset } from "@/lib/site";

/** Renders post markdown. Site-relative links and images get the base path. */
export default function Markdown({ children }: { children: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        a: ({ href = "", children, ...rest }) => {
          const external = /^https?:/.test(href);
          return (
            <a
              href={asset(href)}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              {...rest}
            >
              {children}
            </a>
          );
        },
        img: ({ src = "", alt = "", ...rest }) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={typeof src === "string" ? asset(src) : ""} alt={alt} loading="lazy" {...rest} />
        ),
      }}
    >
      {children}
    </ReactMarkdown>
  );
}
