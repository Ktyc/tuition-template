
import Link from "next/link";
import { ArrowUpRight, Calculator, FlaskConical, BookOpen } from "lucide-react";
import { site } from "@/lib/site";

const subjectIcons = [Calculator, FlaskConical, BookOpen];

export default function SubjectsGrid() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">

        {/* Section heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#B99A5B]">
              02 — Our Programmes
            </p>

            <h2 className="max-w-xl text-4xl font-semibold tracking-tight text-[#17283F] md:text-5xl">
              Learning that moves you forward.
            </h2>

            <p className="mt-5 max-w-lg text-base leading-7 text-[#697386]">
              Structured programmes designed to help students strengthen
              their understanding, develop confidence and achieve their goals.
            </p>
          </div>

          <Link
            href="/subjects"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#17283F] transition hover:text-[#B99A5B]"
          >
            View all programmes
            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>

        </div>

        {/* Subject cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {site.subjects.map((subject, index) => {
            const Icon = subjectIcons[index % subjectIcons.length];

            return (
              <Link
                key={subject.slug}
                href={`/subjects/${subject.slug}`}
                className="group relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-2xl border border-[#EAE7E0] bg-[#FAF9F6] p-8 transition duration-300 hover:-translate-y-2 hover:border-[#D6C7A5] hover:bg-[#F5F1E8] hover:shadow-xl"
              >

                {/* Top section */}
                <div>
                  <div className="mb-8 flex items-center justify-between">

                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#EEE8DA] text-[#9B7C42] transition group-hover:bg-[#17283F] group-hover:text-white">
                      <Icon size={26} strokeWidth={1.5} />
                    </div>

                    <ArrowUpRight
                      size={22}
                      className="text-[#A9A394] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#17283F]"
                    />

                  </div>

                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#B99A5B]">
                    {subject.level}
                  </p>

                  <h3 className="text-2xl font-semibold text-[#17283F]">
                    {subject.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#697386]">
                    {subject.desc}
                  </p>
                </div>

                {/* Bottom link */}
                <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-[#17283F]">
                  Explore programme
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </div>

              </Link>
            );
          })}

        </div>

        {/* Bottom note */}
        <div className="mt-12 rounded-2xl bg-[#17283F] px-8 py-10 md:flex md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D7BD83]">
              Find the right programme
            </p>

            <h3 className="mt-3 text-2xl font-semibold text-white">
              Not sure which class is right for your child?
            </h3>

            <p className="mt-2 text-sm text-[#C5CED9]">
              Speak with our team and let us help you find the right fit.
            </p>
          </div>

          <Link
            href="/book-trial"
            className="mt-6 inline-flex shrink-0 items-center gap-3 rounded-full bg-[#D7BD83] px-7 py-4 text-sm font-semibold text-[#17283F] transition hover:bg-[#E5D5AE] md:mt-0"
          >
            Get in Touch
            <ArrowUpRight size={17} />
          </Link>
        </div>

      </div>
    </section>
  );
}
