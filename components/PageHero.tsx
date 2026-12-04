import Link from "next/link";
import { House } from "lucide-react";

// Banner used on About and Contact pages.
export default function PageHero({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[url('/images/page-hero-bg.jpg')] bg-cover bg-center" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#001a0d]/95 via-[#001a0d]/60 to-transparent" aria-hidden="true" />
      <div className="container-site py-12 text-center text-white sm:py-14">
        <h1 className="font-display text-[34px] font-bold tracking-tight sm:text-[44px]">{title}</h1>
        <p className="mx-auto mt-5 max-w-3xl text-[16px] font-semibold">{subtitle}</p>
        <Link
          href="/"
          className="mt-14 inline-flex items-center gap-2 rounded-md bg-brand px-6 py-2.5 font-display text-[16px] font-semibold uppercase transition hover:bg-orange"
        >
          <House className="size-4" fill="currentColor" /> Back to Home
        </Link>
      </div>
    </section>
  );
}
