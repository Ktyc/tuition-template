
import { ArrowUpRight, Award, GraduationCap } from "lucide-react";
import Link from "next/link";
import { site } from "@/lib/site";

export default function TutorsSection() {
  return (
    <section className="bg-[#F7F5F0] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid gap-12 md:grid-cols-2 md:items-end">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#B99A5B]">
              03 — Meet Our Educators
            </p>

            <h2 className="max-w-xl text-4xl font-semibold tracking-tight text-[#17283F] md:text-5xl">
              Great teachers make a lasting difference.
            </h2>
          </div>

          <p className="max-w-lg text-base leading-8 text-[#697386]">
            Behind every confident student is an educator who believes in
            their potential. Our tutors are committed to making learning
            meaningful, engaging and rewarding.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {site.tutors.map((tutor, index) => (
            <div
              key={tutor.name}
              className="group overflow-hidden rounded-2xl border border-[#E8E2D7] bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative flex h-64 items-center justify-center overflow-hidden bg-[#EAE5DA]">
                <div className="absolute inset-0 bg-gradient-to-br from-[#DCD2BD] to-[#F3F0E9]" />

                <div className="relative flex h-32 w-32 items-center justify-center rounded-full border-4 border-white bg-[#17283F] text-4xl font-semibold text-[#D7BD83] shadow-xl">
                  {tutor.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")
                    .replace(".", "")
                    .slice(0, 2)}
                </div>

                <div className="absolute bottom-5 right-5 rounded-full bg-white p-3 text-[#B99A5B] shadow-md">
                  <GraduationCap size={22} />
                </div>
              </div>

              <div className="p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#B99A5B]">
                  {tutor.role}
                </p>

                <h3 className="mt-3 text-2xl font-semibold text-[#17283F]">
                  {tutor.name}
                </h3>

                <p className="mt-4 min-h-14 text-sm leading-7 text-[#697386]">
                  {tutor.bio}
                </p>

                <div className="mt-7 flex items-center justify-between border-t border-[#EEEAE2] pt-5">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#7C817F]">
                    <Award size={16} className="text-[#B99A5B]" />
                    Dedicated Educator
                  </div>

                  <span className="text-[#B99A5B] transition-transform group-hover:translate-x-1">
                    <ArrowUpRight size={20} />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col justify-between gap-5 rounded-2xl border border-[#E5DED0] bg-[#F1EEE7] p-8 md:flex-row md:items-center">
          <div>
            <h3 className="text-xl font-semibold text-[#17283F]">
              Looking for the right learning environment?
            </h3>
            <p className="mt-2 text-sm text-[#697386]">
              Let us help your child take the next step.
            </p>
          </div>

          <Link
            href="/book-trial"
            className="inline-flex items-center gap-3 rounded-full bg-[#17283F] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#263D5B]"
          >
            Meet Our Team
            <ArrowUpRight size={17} />
          </Link>
        </div>

      </div>
    </section>
  );
}
