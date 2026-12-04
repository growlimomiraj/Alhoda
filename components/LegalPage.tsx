import { getLegal, type LegalKey } from "@/lib/content";

// Renders the Privacy Policy / Terms content exported from the original site.
export default function LegalPage({ page }: { page: LegalKey }) {
  const { title, updated, blocks } = getLegal(page);
  return (
    <section className="py-16">
      <div className="container-site max-w-[1000px]">
        <h1 className="font-display text-[34px] font-bold tracking-tight text-brand sm:text-[40px]">{title}</h1>
        <p className="mt-2 text-[14px] font-semibold text-orange">{updated}</p>
        <div className="prose-site mt-6">
          {blocks.map((b, i) =>
            b.type === "heading" ? (
              <h2 key={i}>{b.text}</h2>
            ) : (
              <div key={i} dangerouslySetInnerHTML={{ __html: b.html ?? "" }} />
            ),
          )}
        </div>
      </div>
    </section>
  );
}
