import posts from "@/content/posts.json";
import legal from "@/content/legal.json";

export type Post = (typeof posts)[number];

// Posts are stored newest first (as exported from WordPress).
export const allPosts: Post[] = [...posts].sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug: string) => allPosts.find((p) => p.slug === slug);

export const postHref = (p: Pick<Post, "slug">) => `/quran-learning-guides/${p.slug}/`;

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export type LegalKey = keyof typeof legal;
export const getLegal = (key: LegalKey) => legal[key];
