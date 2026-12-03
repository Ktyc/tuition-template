import { site } from "@/lib/site";

export default function StatsStrip() {
  return (
    <section className="border-y border-[#E5DED0] bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 md:grid-cols-4">
        {site.stats.map((stat) => (
          <div key={stat.label} className="text-center md:text-left">
            <p className="text-4xl font-semibold tracking-tight text-[#17283F] md:text-5xl">
              {stat.value}
            </p>
            <p className="mt-2 text-sm leading-6 text-[#697386]">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}