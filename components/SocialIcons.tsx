import { site } from "@/lib/site";
import { FacebookIcon, InstagramIcon, TiktokIcon, WhatsAppIcon, YoutubeIcon } from "./icons";

const items = [
  { key: "facebook", label: "Facebook", Icon: FacebookIcon, className: "bg-[#3b5998]" },
  { key: "instagram", label: "Instagram", Icon: InstagramIcon, className: "bg-gradient-to-br from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]" },
  { key: "whatsapp", label: "WhatsApp channel", Icon: WhatsAppIcon, className: "bg-[#25d366]" },
  { key: "youtube", label: "YouTube", Icon: YoutubeIcon, className: "bg-[#cd201f]" },
  { key: "tiktok", label: "TikTok", Icon: TiktokIcon, className: "bg-black" },
] as const;

export default function SocialIcons() {
  return (
    <ul className="flex flex-wrap gap-3">
      {items
        .filter(({ key }) => site.social[key])
        .map(({ key, label, Icon, className }) => (
          <li key={key}>
            <a
              href={site.social[key]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className={`grid size-[30px] place-items-center rounded-full text-white transition hover:scale-110 ${className}`}
            >
              <Icon className="size-[15px]" />
            </a>
          </li>
        ))}
    </ul>
  );
}
