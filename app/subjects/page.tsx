import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";

export const metadata = {
  title: `Tuition Programmes in ${site.area} | ${site.name}`,
  description: `Explore our tuition programmes for primary and secondary students in ${site.area}.`,
};

export default function Subjects() {
  return (
    <main className="bg-[#F7F5F0] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#B99A5B]">
          Our Programmes
        </p>
        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-[#17283F] md:text-5xl">
          Tuition programmes in {site.area}
        </h1>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {site.subjects.map((s) => (
            <Link
              key={s.slug}
              href={`/subjects/${s.slug}`}
              className="group rounded-2xl border border-[#E5DED0] bg-white p-8 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#B99A5B]">{s.level}</p>
              <h2 className="mt-3 text-2xl font-semibold text-[#17283F]">{s.title}</h2>
              <p className="mt-3 text-sm leading-7 text-[#697386]">{s.desc}</p>
              <p className="mt-6 flex items-center gap-1 text-sm font-semibold text-[#17283F]">
                View details <ArrowUpRight size={16} />
              </p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}