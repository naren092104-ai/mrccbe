export function NotFoundPage() {
  return (
    <section className="min-h-[55vh] bg-[#F8F7F2] flex items-center">
      <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <p className="text-xs font-mono tracking-[0.18em] uppercase text-[#A88954] mb-3">
          404 · Page not found
        </p>
        <h1 className="font-serif font-semibold text-3xl sm:text-4xl text-[#252525]">
          This page isn’t available.
        </h1>
        <p className="mt-4 text-base text-[#77746D] leading-relaxed">
          The address may have changed or the page may no longer exist. Visit the MRC home page or contact the Materials Research Center in Coimbatore.
        </p>
        <a
          href="/"
          className="inline-flex mt-7 px-6 py-3 bg-[#252525] text-[#F8F7F2] text-sm font-medium hover:bg-[#A88954] transition-colors"
        >
          Go to homepage
        </a>
      </div>
    </section>
  );
}
