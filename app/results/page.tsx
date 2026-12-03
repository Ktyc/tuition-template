import { ArrowRight } from "lucide-react";
import Testimonials from "@/components/Testimonials";
import CTABanner from "@/components/CTABanner";
import { site } from "@/lib/site";

export const metadata = {
  title: `Student Results | ${site.name}`,
  description: `See how students at ${site.name} improved their grades.`,
};

export default function Results() {
  return (
    <>
      <main className="bg-[#F7F5F0] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#B99A5B]">
            Results
          </p>
          <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-[#17283F] md:text-5xl">
            Real progress, in real numbers.
          </h1>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {site.results.map((r) => (
              <div
                key={r.subject}
                className="rounded-2xl border border-[#E5DED0] bg-white p-8"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#B99A5B]">
                  {r.subject}
                </p>
                <div className="mt-6 flex items-center gap-4 text-3xl font-semibold text-[#17283F]">
                  <span className="text-[#9A927F]">{r.before}</span>
                  <ArrowRight size={24} className="text-[#B99A5B]" />
                  <span>{r.after}</span>
                </div>
                <p className="mt-4 text-sm text-[#697386]">in {r.period}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Testimonials />
      <CTABanner />
    </>
  );
}