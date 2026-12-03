import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { site } from "@/lib/site";

export const metadata = {
  title: `Our Tutors | ${site.name}`,
  description: `Meet the experienced tutors at ${site.name} in ${site.area}.`,
};

export default function Tutors() {
  return (
    <main className="bg-[#F7F5F0] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#B99A5B]">
          Our Team
        </p>
        <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-[#17283F] md:text-5xl">
          Meet the tutors behind the results.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-8 text-[#697386]">
          Every tutor is chosen for subject mastery and the ability to explain
          ideas clearly to students.
        </p>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {site.tutors.map((tutor) => (
            <div
              key={tutor.name}
              className="rounded-2xl border border-[#E5DED0] bg-white p-8"
            >
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#17283F] text-2xl font-semibold text-[#D7BD83]">
                {tutor.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)}
              </div>
              <p className="mt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#B99A5B]">
                <GraduationCap size={16} />
                {tutor.role}
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-[#17283F]">{tutor.name}</h2>
              <p className="mt-3 text-sm leading-7 text-[#697386]">{tutor.bio}</p>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <Link
            href="/book-trial"
            className="inline-block rounded-full bg-[#17283F] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#263D5B]"
          >
            Book a free trial
          </Link>
        </div>
      </div>
    </main>
  );
}