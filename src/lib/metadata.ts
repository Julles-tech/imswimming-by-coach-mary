import type { Metadata } from "next";
import { siteConfig } from "./site-config";

export function buildMetadata({
  title,
  description,
  path = "/",
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const url = `${siteConfig.url}${path}`;
  // Root layout's `title.template` already appends " | {shortName}" to the
  // <title> tag for every page, so `title` here must stay un-suffixed or it
  // doubles up (e.g. "About | IMswimming | IMswimming"). OpenGraph/Twitter
  // titles aren't run through that template, so they get the suffix here.
  const socialTitle = path === "/" ? title : `${title} | ${siteConfig.shortName}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
    },
  };
}
