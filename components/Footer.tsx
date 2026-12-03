
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, Mail, Clock } from "lucide-react";
import { site } from "@/lib/site";


export default function Footer() {
  return (
    <footer className="bg-[#111F32] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          <div className="lg:col-span-2">
            <Link href="/" className="text-2xl font-semibold tracking-tight">
              {site.name}
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-[#AEB9C8]">
              {site.tagline} Helping students build confidence, develop
              strong foundations and achieve their learning goals.
            </p>

            <Link
              href="/book-trial"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#D7BD83] transition hover:text-white"
            >
              Start learning with us
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-[#D7BD83]">
              Quick Links
            </h3>

            <div className="flex flex-col gap-4 text-sm text-[#AEB9C8]">
              <Link href="/" className="transition hover:text-white">Home</Link>
              <Link href="/subjects" className="transition hover:text-white">Our Programmes</Link>
              <Link href="/tutors" className="transition hover:text-white">Our Tutors</Link>
              <Link href="/results" className="transition hover:text-white">Student Results</Link>
              <Link href="/contact" className="transition hover:text-white">Contact Us</Link>
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-[#D7BD83]">
              Get in Touch
              
            </h3>

            <div className="flex flex-col gap-5 text-sm text-[#AEB9C8]">

              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-[#D7BD83]" />
                <span>{site.address}</span>
              </div>

              <a href={`tel:${site.phone}`} className="flex items-center gap-3 transition hover:text-white">
                <Phone size={18} className="shrink-0 text-[#D7BD83]" />
                {site.phone}
              </a>

              <a href={`mailto:${site.email}`} className="flex items-center gap-3 transition hover:text-white">
                <Mail size={18} className="shrink-0 text-[#D7BD83]" />
                {site.email}
              </a>
              <div className="flex items-start gap-3">
                <Clock size={18} className="mt-0.5 shrink-0 text-[#D7BD83]" />
                <span>{site.hours}</span>
              </div>

            </div>
          </div>

        </div>

        <div className="mt-16 flex flex-col justify-between gap-5 border-t border-white/10 pt-8 text-xs text-[#8794A6] md:flex-row md:items-center">
          <p>© {site.year} {site.name}. All rights reserved.</p>

          <div className="flex gap-6">
            <Link href="/privacy" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/contact" className="transition hover:text-white">
              Contact
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
