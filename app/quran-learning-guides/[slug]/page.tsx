import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { allPosts, formatDate, getPost, postHref } from "@/lib/content";

// All posts are prerendered; unknown slugs hit notFound() below.
export function generateStaticParams() {
  return allPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/quran-learning-guides/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: postHref(post) },
    openGraph: { type: "article", publishedTime: post.date, images: [{ url: post.image }] },
  };
}

export default async function PostPage({ params }: PageProps<"/quran-learning-guides/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  // allPosts is newest first: "previous" is the next-older post.
  const i = allPosts.indexOf(post);
  const older = allPosts[i + 1];
  const newer = allPosts[i - 1];

  return (
    <article className="container-site max-w-[900px] py-14">
      <p className="text-[14px] text-[#0274be]">{post.category}</p>
      <h1 className="mt-3 font-display text-[30px] leading-tight font-bold tracking-tight text-brand sm:text-[38px]">
        {post.title}
      </h1>
      <p className="mt-4 text-[14px] text-[#0274be]">
        By {post.author} / {formatDate(post.date)}
      </p>

      <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-xl">
        <Image src={post.image} alt="" fill priority sizes="(min-width:900px) 860px, 100vw" className="object-cover" />
      </div>

      {/* Post body is our own CMS content exported from the original WordPress site. */}
      <div className="prose-site mt-10" dangerouslySetInnerHTML={{ __html: post.html }} />

      <nav className="mt-14 grid gap-4 border-t border-line pt-6 sm:grid-cols-2" aria-label="More posts">
        {older ? (
          <Link href={postHref(older)} className="group">
            <span className="flex items-center gap-1 text-[13px] font-semibold text-muted uppercase">
              <ArrowLeft className="size-4" /> Previous
            </span>
            <span className="mt-1 block text-[15px] text-brand group-hover:underline">{older.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {newer && (
          <Link href={postHref(newer)} className="group sm:text-right">
            <span className="flex items-center gap-1 text-[13px] font-semibold text-muted uppercase sm:justify-end">
              Next <ArrowRight className="size-4" />
            </span>
            <span className="mt-1 block text-[15px] text-brand group-hover:underline">{newer.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
