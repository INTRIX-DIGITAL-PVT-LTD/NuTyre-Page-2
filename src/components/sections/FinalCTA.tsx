import { Button } from "@/components/ui/Button";
import { CheckCircle2 } from "lucide-react";

export default function FinalCTA() {
  return (
    <section
      id="booking"
      className="py-24 bg-yellow-500 text-black text-center scroll-mt-20"
    >
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="font-display text-4xl md:text-7xl font-black mb-8 uppercase tracking-tighter">
          Don’t Let a{" "}
          <span className="bg-black text-yellow-500 px-2">Flat</span> Stop You
        </h2>
        <p className="text-xl md:text-2xl mb-12 text-black font-bold max-w-2xl mx-auto leading-tight">
          Flat tyres don’t keep office hours, and neither do we. Whether it’s an
          early morning breakdown or a late-night surprise, NuTyre is ready to
          help you get moving again.
        </p>
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-12 text-lg font-black uppercase tracking-tight">
          <span className="flex items-center gap-2">
            <CheckCircle2 size={24} strokeWidth={3} /> Quick mobile response
          </span>
          <span className="flex items-center gap-2">
            <CheckCircle2 size={24} strokeWidth={3} /> Same-day slots available
          </span>
          <span className="flex items-center gap-2">
            <CheckCircle2 size={24} strokeWidth={3} /> UK-wide coverage
          </span>
        </div>
        <Button className="bg-black text-yellow-500 hover:bg-zinc-900 py-8 px-10 text-xl md:text-2xl border-none shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none font-black uppercase tracking-tighter rounded-none">
          Check Availability & Book Your Repair Now
        </Button>
      </div>
    </section>
  );
}
