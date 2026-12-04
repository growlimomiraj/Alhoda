import Image from "next/image";
import Link from "next/link";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-3 ${className}`} aria-label="Alhuda Tutors home">
      <Image src="/images/logo.png" alt="" width={56} height={64} priority className="h-14 w-auto" />
      <span className="leading-none">
        <span className="block font-serif text-[26px] font-bold text-brand">Alhuda</span>
        <span className="mt-1 block text-[12px] font-semibold tracking-[0.3em] text-orange">TUTORS</span>
      </span>
    </Link>
  );
}
