
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CTABanner() {
  return (
    <section className="bg-white px-6 py-16 md:py-24">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#17283F] px-8 py-16 md:px-16 md:py-20">

        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#B99A5B]/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#D7BD83]/10 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2">
            <Sparkles size={15} className="text-[#D7BD83]" />
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E7D8B5]">
              Start Your Journey
            </span>
          </div>

          <h2 className="text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl">
            Every great journey begins with a first step.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-[#C5CED9]">
            Give your child the opportunity to learn, grow and discover
            what they're capable of. Let's take that first step together.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/book-trial"
              className="group inline-flex items-center gap-3 rounded-full bg-[#D7BD83] px-8 py-4 text-sm font-semibold text-[#17283F] transition hover:bg-[#E5D5AE]"
            >
              Book a Free Trial
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center rounded-full border border-white/30 px-8 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Contact Us
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
