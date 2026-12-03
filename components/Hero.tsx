
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F7F5F0]">

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">

        {/* Left: Hero text */}
        <div className="relative z-10">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D9D1C1] bg-white px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-[#B99A5B]" />
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#766342]">
              Excellence in Education
            </span>
          </div>

          <h1 className="max-w-xl text-5xl font-semibold leading-[1.12] tracking-tight text-[#17283F] md:text-6xl lg:text-7xl">
            Building brighter futures,
            <span className="font-serif italic font-normal text-[#B99A5B]">
              {" "}one lesson at a time.
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-lg leading-8 text-[#697386]">
            {site.tagline} Discover a learning environment where every student
            is encouraged to grow, improve and reach their full potential.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">

            <Link
              href="/book-trial"
              className="group inline-flex items-center gap-3 rounded-full bg-[#17283F] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#263D5B]"
            >
              Book a Trial Class
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/subjects"
              className="inline-flex items-center gap-2 rounded-full border border-[#CFC8BA] px-7 py-4 text-sm font-semibold text-[#17283F] transition hover:bg-white"
            >
              <BookOpen size={17} />
              Explore Programmes
            </Link>

          </div>

          {/* Supporting points */}
          <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4">

            <div className="flex items-center gap-2 text-sm text-[#596577]">
              <CheckCircle2 size={17} className="text-[#B99A5B]" />
              Small-group learning
            </div>

            <div className="flex items-center gap-2 text-sm text-[#596577]">
              <CheckCircle2 size={17} className="text-[#B99A5B]" />
              Dedicated educators
            </div>

          </div>
        </div>

        {/* Right: Hero image */}
        <div className="relative">

          <div className="absolute -right-5 -top-5 h-40 w-40 rounded-full bg-[#E8DFCC] blur-3xl opacity-70" />

          <div className="relative overflow-hidden rounded-2xl shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&q=85"
              alt="Students learning together in a classroom"
              className="h-[420px] w-full object-cover md:h-[560px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#17283F]/40 via-transparent to-transparent" />
          </div>

          {/* Floating information card */}
          <div className="absolute -bottom-7 -left-5 max-w-[270px] rounded-xl border border-[#E8E2D7] bg-white p-5 shadow-xl md:-left-10">

            <p className="text-xs font-semibold uppercase tracking-widest text-[#B99A5B]">
              The {site.name} Approach
            </p>

            <h3 className="mt-2 text-xl font-semibold text-[#17283F]">
              Every student has potential.
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#697386]">
              We create an environment that encourages curiosity, confidence
              and meaningful progress.
            </p>

          </div>

        </div>
      </div>

      {/* Bottom decorative strip */}
      <div className="border-t border-[#E5E0D6] bg-[#F1EEE7]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B816F]">
            A better approach to learning
          </p>

          <p className="text-sm font-medium text-[#17283F]">
            Learn with purpose. Grow with confidence.
          </p>
        </div>
      </div>

    </section>
  );
}
