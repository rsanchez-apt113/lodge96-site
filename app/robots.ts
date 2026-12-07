import type { MetadataRoute } from "next";
import { IS_PREVIEW, absolute } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (IS_PREVIEW) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: "/review/" }, sitemap: absolute("/sitemap.xml") };
}
