import Link from "next/link";
import { BookOpen, Link as LinkIcon, Mail, MapPin, Phone } from "lucide-react";
import { courses, site } from "@/lib/site";
import Logo from "./Logo";
import SocialIcons from "./SocialIcons";

const usefulLinks = [
  { href: "/", label: "Home" },
  { href: "/about-us/", label: "About" },
  { href: "/contact/", label: "Contact" },
  { href: "/privacy-policy/", label: "Privacy Policy" },
  { href: "/terms-and-conditions/", label: "Terms & Conditions" },
];

function ColumnTitle({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <h2 className="mb-6 flex items-center gap-3 font-display text-[17px] font-extrabold tracking-wide text-orange uppercase">
      <span className="text-orange">{icon}</span>
      {children}
    </h2>
  );
}

const linkClass = "font-display text-[16px] font-medium text-brand transition hover:text-orange";

// Evaluated at build time (cached), so the year updates on each deploy.
async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await currentYear();
  return (
    <footer className="relative mt-auto">
      {/* Soft wave into a green gradient over a faint Islamic pattern, as on the live site. */}
      <div className="relative overflow-hidden bg-gradient-to-b from-cream via-[#bfe0cb] to-[#2c8b54] pt-24 pb-14">
        <div
          className="pointer-events-none absolute inset-0 bg-[url('/images/pattern.avif')] bg-[length:420px] opacity-[0.07] mix-blend-multiply"
          aria-hidden="true"
        />
        <svg
          className="absolute top-0 left-0 h-16 w-full text-cream"
          viewBox="0 0 1440 64"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path fill="currentColor" d="M0 0h1440v28c-240 26-480 10-720-6S240 6 0 34z" />
        </svg>

        <div className="container-site relative grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1fr_1fr]">
          <div>
            <Logo className="justify-center sm:justify-start sm:pl-5" />
            <p className="mt-10 text-justify text-[14px] leading-6 text-brand">
              Alhuda Tutors is the best institute offering online Quran classes for both kids and adults. Our expert
              Quran teachers make learning the Quran easy and enjoyable. Start with 5 days of free trial classes to
              see how we work.
            </p>
          </div>

          <div>
            <ColumnTitle icon={<BookOpen className="size-6" fill="currentColor" />}>Courses</ColumnTitle>
            <ul className="space-y-2.5">
              {courses.map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}/`} className={linkClass}>
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <ColumnTitle icon={<LinkIcon className="size-6" strokeWidth={2.5} />}>Useful links</ColumnTitle>
            <ul className="space-y-2.5">
              {usefulLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <ColumnTitle icon={<Phone className="size-6" fill="currentColor" />}>Contact Info.</ColumnTitle>
            <ul className="space-y-2.5">
              <li>
                <a href={`mailto:${site.email}`} className={`${linkClass} flex items-center gap-2.5`}>
                  <Mail className="size-4 shrink-0" />
                  {site.email}
                </a>
              </li>
              <li>
                <a href={site.phoneHref} className={`${linkClass} flex items-center gap-2.5`}>
                  <Phone className="size-4 shrink-0" fill="currentColor" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li className={`${linkClass} flex items-center gap-2.5`}>
                <MapPin className="size-4 shrink-0" fill="currentColor" stroke="white" />
                <span>{site.address}</span>
              </li>
            </ul>
            <div className="mt-6">
              <SocialIcons />
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#111] py-2.5 text-center font-display text-[14px] font-medium text-white">
        Copyright © {year} - Alhuda Tutors
      </div>
    </footer>
  );
}
