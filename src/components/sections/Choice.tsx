export function Choice() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="font-display text-3xl md:text-5xl font-black text-black mb-8 uppercase tracking-tight">
          Puncture repair or full tyre fitting -{" "}
          <span className="text-yellow-500">The choice is yours.</span>
        </h2>
        <div className="prose prose-lg max-w-none text-gray-800 space-y-6">
          <p className="leading-relaxed">
            Sometimes a quick fix is all it takes. Other times, a replacement is
            the smarter choice. That's why our mobile vans carry both repair
            kits and fresh tyres, so you always have options.
          </p>
          <p className="leading-relaxed">
            And if you already know what you need, even better. You can book a
            full{" "}
            <a
              href="https://www.nutyre.co.uk/"
              className="underline decoration-yellow-500 decoration-2 underline-offset-4 text-black font-black hover:text-yellow-600 transition-colors"
            >
              mobile tyre fitting
            </a>{" "}
            straight away and skip the uncertainty.
          </p>
        </div>
      </div>
    </section>
  );
}
