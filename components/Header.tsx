"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { courses, site } from "@/lib/site";
import Logo from "./Logo";

const courseLinks = courses.map((c) => ({ href: `/${c.slug}/`, label: c.name }));

const nav = [
  { href: "/", label: "Home" },
  { href: "/#courses", label: "Our Courses", children: courseLinks },
  { href: "/about-us/", label: "About Us" },
  { href: "/blog/", label: "Blog" },
  { href: "/contact/", label: "Contact Us" },
];

const norm = (p: string) => p.replace(/\/$/, "") || "/";

export default function Header() {
  const pathname = norm(usePathname());
  const [open, setOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);

  // Close the mobile menu after navigating (reset state when the path changes).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setCoursesOpen(false);
  }

  const isActive = (item: (typeof nav)[number]) =>
    item.children
      ? item.children.some((c) => norm(c.href) === pathname)
      : norm(item.href) === pathname || (item.href === "/blog/" && pathname.startsWith("/quran-learning-guides"));

  return (
    <header className="sticky top-0 z-40 bg-white shadow-[0_1px_0_rgba(0,0,0,0.06)]">
      <div className="container-site flex h-[87px] items-center justify-between gap-6">
        <Logo />

        <nav className="hidden lg:block" aria-label="Main">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.label} className="group relative">
                <Link
                  href={item.href}
                  className={`flex items-center gap-2 rounded px-5 py-3 font-display text-[16px] font-semibold tracking-tight uppercase transition ${
                    isActive(item) ? "bg-orange text-white" : "text-ink hover:text-orange"
                  }`}
                >
                  {item.label}
                  {item.children && <ChevronDown className="size-4" strokeWidth={3} />}
                </Link>
                {item.children && (
                  <ul className="invisible absolute top-full left-0 min-w-64 translate-y-2 rounded-b-lg border-t-2 border-orange bg-white py-2 opacity-0 shadow-xl transition group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link
                          href={c.href}
                          className={`block px-5 py-2.5 font-display text-[15px] font-medium transition hover:bg-brand-soft hover:text-brand ${
                            norm(c.href) === pathname ? "text-orange" : "text-ink"
                          }`}
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={site.trialHref}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-full bg-orange px-5 py-2.5 font-display text-[16px] font-bold tracking-wide text-white uppercase transition hover:bg-brand sm:inline-block"
        >
          Book Free Trial
        </a>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-md bg-orange text-white lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-line bg-white lg:hidden" aria-label="Mobile">
          <ul className="container-site py-3">
            {nav.map((item) => (
              <li key={item.label} className="border-b border-line/70 last:border-0">
                {item.children ? (
                  <>
                    <button
                      type="button"
                      className={`flex w-full items-center justify-between py-3 font-display font-semibold uppercase ${
                        isActive(item) ? "text-orange" : "text-ink"
                      }`}
                      aria-expanded={coursesOpen}
                      onClick={() => setCoursesOpen((v) => !v)}
                    >
                      {item.label}
                      <ChevronDown className={`size-5 transition ${coursesOpen ? "rotate-180" : ""}`} />
                    </button>
                    {coursesOpen && (
                      <ul className="pb-2 pl-4">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} className="block py-2 text-[15px] text-ink hover:text-brand">
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className={`block py-3 font-display font-semibold uppercase ${isActive(item) ? "text-orange" : "text-ink"}`}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
            <li className="pt-4 pb-2 sm:hidden">
              <a href={site.trialHref} target="_blank" rel="noopener noreferrer" className="btn-orange w-full">
                Book Free Trial
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
