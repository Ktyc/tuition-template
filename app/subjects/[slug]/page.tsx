import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, Clock, Wallet, MessageCircle } from "lucide-react";
import TrackedLink from "@/components/TrackedLink";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return site.subjects.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const subject = site.subjects.find((s) => s.slug === slug);
  if (!subject) return {};
  return {
    title: `${subject.title} Tuition in ${site.area} | ${site.name}`,
    description: `${subject.desc} ${subject.level} classes in ${site.area}. Book a free trial.`,
  };
}

export default async function SubjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const subject = site.subjects.find((s) => s.slug === slug);
  if (!subject) notFound();

  const waLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    `Hi! I would like to know more about ${subject.title}.`
  )}`;

  return (
    <main className="bg-[#F7F5F0] py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <Link href="/subjects" className="text-sm text-[#697386] hover:text-[#17283F]">
          ← All programmes
        </Link>

        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-[#B99A5B]">
          {subject.level}
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#17283F] md:text-5xl">
          {subject.title} tuition in {site.area}
        </h1>
        <p className="mt-5 text-lg leading-8 text-[#697386]">{subject.desc}</p>

        <ul className="mt-10 space-y-4">
          {subject.highlights.map((h) => (
            <li key={h} className="flex items-start gap-3 text-[#34445B]">
              <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-[#B99A5B]" />
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-2xl border border-[#E5DED0] bg-white p-5">
            <Clock size={20} className="text-[#B99A5B]" />
            <div>
              <p className="text-xs uppercase tracking-wider text-[#9A927F]">Schedule</p>
              <p className="text-[#17283F]">{subject.schedule}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-[#E5DED0] bg-white p-5">
            <Wallet size={20} className="text-[#B99A5B]" />
            <div>
              <p className="text-xs uppercase tracking-wider text-[#9A927F]">Fees</p>
              <p className="text-[#17283F]">{subject.fee}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <Link
            href="/book-trial"
            className="rounded-full bg-[#17283F] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#263D5B]"
          >
            Book a free trial
          </Link>

          <TrackedLink
            href={waLink}
            event="whatsapp_click"
            label={`subject_${subject.slug}`}
            external
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#20BA5A]"
          >
            <MessageCircle size={18} />
            WhatsApp us
          </TrackedLink>
        </div>
      </div>
    </main>
  );
}