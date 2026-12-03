
import { Quote, Star } from "lucide-react";
import { site } from "@/lib/site";

export default function Testimonials() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#B99A5B]">
            04 — Parent Testimonials
          </p>

          <h2 className="mx-auto max-w-2xl text-4xl font-semibold tracking-tight text-[#17283F] md:text-5xl">
            Progress worth celebrating.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-[#697386]">
            The greatest measure of our work is the confidence and progress
            our students bring home.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {site.testimonials.map((testimonial, index) => (
            <div
              key={`${testimonial.name}-${index}`}
              className="flex flex-col justify-between rounded-2xl border border-[#EAE7E0] bg-[#FAF9F6] p-8 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div>
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex gap-1 text-[#B99A5B]">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={16} fill="currentColor" />
                    ))}
                  </div>

                  <Quote size={30} className="text-[#D8CEB9]" />
                </div>

                <p className="text-lg leading-8 text-[#34445B]">
                  "{testimonial.quote}"
                </p>
              </div>

              <div className="mt-10 border-t border-[#E8E2D7] pt-6">
                <p className="font-semibold text-[#17283F]">
                  {testimonial.name}
                </p>

                <p className="mt-1 text-xs uppercase tracking-wider text-[#9A927F]">
                  BrightPath Community
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <p className="text-sm text-[#697386]">
            Every student's journey is different. We're proud to be part of it.
          </p>
        </div>

      </div>
    </section>
  );
}
