import { getCollection } from "astro:content";
import readingTime from "reading-time";

export function calculateReadingTime(content: string): string {
  return `${calculateReadingMinutes(content)} min read`;
}

/** Numeric minutes, for schema.org's ISO 8601 `timeRequired` (e.g. PT3M). */
export function calculateReadingMinutes(content: string): number {
  return Math.ceil(readingTime(content).minutes);
}

export async function getReadingTime(postId: string): Promise<string> {
  const posts = await getCollection("blog");
  const post = posts.find((p) => p.id === postId);

  if (!post || !post.body) {
    return "5 min read"; // fallback
  }

  return calculateReadingTime(post.body);
}
