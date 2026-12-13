export function NotFoundPage() {
  return (
    <section className="min-h-[55vh] bg-[#031024] text-white flex items-center">
      <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <p className="text-xs font-mono tracking-[0.16em] uppercase text-[#38BDF8] mb-3">
          404 · Page not found
        </p>
        <h1 className="font-serif font-bold text-3xl sm:text-4xl text-white">
          This page isn’t available.
        </h1>
        <p className="mt-4 text-base text-[#CBD5E1] leading-relaxed">
          The address may have changed or the page may no longer exist. Visit the MRC home page or contact the Materials Research Center in Coimbatore.
        </p>
        <a
          href="/"
          className="inline-flex mt-7 px-5 py-3 bg-white text-[#031024] text-sm font-medium hover:bg-[#EAF6FF] transition-colors"
        >
          Go to homepage
        </a>
      </div>
    </section>
  );
}
