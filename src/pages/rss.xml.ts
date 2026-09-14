import { getCollection } from "astro:content";
import rss from "@astrojs/rss";
import { SITE } from "@/config";
import { PROFILE } from "@/data/portfolio";
import { getPath } from "@/utils/getPath";
import getSortedPosts from "@/utils/getSortedPosts";

export async function GET() {
  const posts = await getCollection("blog");
  const sortedPosts = getSortedPosts(posts);
  const origin = SITE.website.replace(/\/$/, "");

  return rss({
    title: SITE.title,
    description: SITE.desc,
    site: SITE.website,
    // Required by the RSS spec for self-identification; several readers want it.
    xmlns: { atom: "http://www.w3.org/2005/Atom" },
    customData: [
      `<language>${SITE.lang ?? "en"}</language>`,
      `<lastBuildDate>${new Date().toUTCString()}</lastBuildDate>`,
      `<atom:link href="${origin}/rss.xml" rel="self" type="application/rss+xml"/>`,
    ].join(""),
    items: sortedPosts.map(({ data, id, filePath }) => ({
      // Absolute, and without the trailing slash @astrojs/rss would otherwise add —
      // feed links must match canonical (trailingSlash: "never") or every click redirects.
      link: `${origin}${getPath(id, filePath)}`,
      title: data.title,
      description: data.description,
      pubDate: new Date(data.modDatetime ?? data.pubDatetime),
      // RSS 2.0 defines <author> as an email address; a bare name fails
      // feed validators. "email (Name)" is the spec's own example form.
      author: `${PROFILE.email} (${data.author})`,
      categories: data.tags,
    })),
  });
}
