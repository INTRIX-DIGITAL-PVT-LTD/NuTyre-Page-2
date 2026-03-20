export default function WhyWait() {
  return (
    <section className="py-20 bg-white" aria-labelledby="why-wait-heading">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2
          id="why-wait-heading"
          className="font-display text-3xl md:text-5xl font-black text-black mb-8 leading-tight uppercase tracking-tight"
        >
          Why wait? We’ll come to you.
        </h2>
        <div className="prose prose-lg max-w-none text-gray-800 space-y-8">
          <p className="leading-relaxed">
            There's no need to risk damaging your wheel by driving on a flat or
            waiting endlessly for roadside recovery. Just tell us where you are,
            and one of our mobile experts will be on the way—often on the very
            same day.
          </p>
          <p className="leading-relaxed">
            From quick puncture repairs to full tyre replacements, we handle it
            all on the spot. We stock a wide range of tyres from premium to
            budget so no matter your situation, you're never left stranded or
            out of options.
          </p>
          <p className="font-black text-black text-2xl border-l-8 border-yellow-500 pl-6 py-4 bg-yellow-50/50">
            This is where our{" "}
            <strong className="uppercase">emergency tyre repair</strong> service
            shines: mobile, flexible, and always ready to help.
          </p>
        </div>
      </div>
      <p className="sr-only">
        Emergency tyre repair service available across the UK with fast mobile
        tyre repair, puncture repair, and on-site tyre replacement.
      </p>
    </section>
  );
}
