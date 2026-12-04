import { site } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

export default function WhatsAppFloat() {
  return (
    <a
      href={site.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed right-4 bottom-6 z-50 grid size-[60px] place-items-center rounded-full bg-[#25d366] text-white shadow-lg transition hover:scale-110 sm:size-[75px] lg:top-1/2 lg:bottom-auto lg:-translate-y-1/2"
    >
      <WhatsAppIcon className="size-8 sm:size-10" />
    </a>
  );
}
