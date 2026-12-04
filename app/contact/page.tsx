import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import TrialForm from "@/components/TrialForm";
import SocialIcons from "@/components/SocialIcons";
import { WhatsAppIcon } from "@/components/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Alhuda Tutors to book a free trial Quran class. Email, phone and WhatsApp.",
  alternates: { canonical: "/contact/" },
};

const contacts = [
  { Icon: Mail, text: site.email, href: `mailto:${site.email}`, label: "Email" },
  { Icon: Phone, text: site.phoneDisplay, href: site.phoneHref, label: "Phone" },
  { Icon: WhatsAppIcon, text: site.phoneDisplay, href: site.whatsappHref, label: "WhatsApp" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Alhuda Tutors"
        subtitle="A trusted online platform dedicated to teaching the Quran with clarity, care, and authentic guidance since 2015."
      />

      <section className="py-10">
        <div className="container-site grid items-start gap-12 lg:grid-cols-2">
          <TrialForm variant="gold" source="contact" />

          <div className="space-y-5">
            {contacts.map(({ Icon, text, href, label }) => (
              <a
                key={label}
                href={href}
                target={label === "WhatsApp" ? "_blank" : undefined}
                rel={label === "WhatsApp" ? "noopener noreferrer" : undefined}
                aria-label={`${label}: ${text}`}
                className="flex items-center gap-4 rounded-xl border-[3px] border-brand px-12 py-6 text-[16px] text-ink transition hover:bg-brand-soft"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-orange text-white">
                  <Icon className="size-5" />
                </span>
                {text}
              </a>
            ))}
            <h2 className="pt-2 font-display text-[24px] font-semibold tracking-tight text-brand">Follow Us on Social Media</h2>
            <SocialIcons />
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <iframe
          title={`Map of ${site.mapQuery}`}
          src={`https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&t=m&z=10&output=embed&iwloc=near`}
          loading="lazy"
          className="h-[300px] w-full border-0"
        />
      </section>
    </>
  );
}
