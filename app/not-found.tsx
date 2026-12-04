import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-cream py-28 text-center">
      <div className="container-site">
        <p className="font-display text-[64px] font-bold text-orange">404</p>
        <h1 className="mt-2 font-display text-[30px] font-bold text-brand">This page could not be found</h1>
        <p className="mt-3 text-[16px] text-ink">The page you are looking for may have moved. Try one of our courses instead.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-green">
            Back to Home
          </Link>
          <Link href="/#courses" className="btn-orange">
            Explore Courses
          </Link>
        </div>
      </div>
    </section>
  );
}
