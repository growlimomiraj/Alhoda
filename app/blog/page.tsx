import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { allPosts, formatDate, postHref } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog",
  description: "Quran learning guides and tips from the Alhuda Tutors team.",
  alternates: { canonical: "/blog/" },
};

export default function BlogPage() {
  return (
    <section className="bg-[#f6f7f8] py-10">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:grid-cols-2 lg:grid-cols-3">
        {allPosts.map((p) => (
          <article key={p.slug} className="flex flex-col bg-white shadow-[0_1px_8px_rgba(0,0,0,0.06)]">
            <Link href={postHref(p)} className="relative block aspect-[440/247] overflow-hidden">
              <Image src={p.image} alt="" fill sizes="(min-width:1024px) 440px, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-300 hover:scale-105" />
            </Link>
            <div className="flex flex-1 flex-col px-6 pt-8 pb-7">
              <p className="text-[14px] text-[#0274be]">{p.category}</p>
              <h2 className="mt-4 text-[20px] leading-snug font-medium text-ink">
                <Link href={postHref(p)} className="transition hover:text-brand">
                  {p.title}
                </Link>
              </h2>
              <p className="mt-5 text-[13px] text-[#0274be]">
                {p.author} / {formatDate(p.date)}
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-[#3a3a3a]">{p.excerpt} […]</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
