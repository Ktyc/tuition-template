import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { site } from "@/lib/site";

export const metadata = {
  title: `Contact | ${site.name}`,
  description: `Visit or contact ${site.name}. ${site.hours}`,
};

export default function Contact() {
  const waLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    "Hi! I would like to find out more about your tuition programmes."
  )}`;

  const items = [
    { icon: MapPin, label: "Address", value: site.address, href: undefined },
    { icon: Phone, label: "Phone", value: site.phone, href: `tel:${site.phone}` },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: Clock, label: "Opening hours", value: site.hours, href: undefined },
  ];

  return (
    <main className="bg-[#F7F5F0] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#B99A5B]">
          Contact
        </p>
        <h1 className="max-w-xl text-4xl font-semibold tracking-tight text-[#17283F] md:text-5xl">
          Come say hello.
        </h1>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div className="space-y-5">
            {items.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-start gap-4 rounded-2xl border border-[#E5DED0] bg-white p-6">
                <Icon size={22} className="mt-0.5 shrink-0 text-[#B99A5B]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9A927F]">{label}</p>
                  {href ? (
                    <a href={href} className="mt-1 block text-[#17283F] hover:text-[#B99A5B]">{value}</a>
                  ) : (
                    <p className="mt-1 text-[#17283F]">{value}</p>
                  )}
                </div>
              </div>
            ))}

            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#20BA5A]"
            >
              <MessageCircle size={18} />
              Chat with us on WhatsApp
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E5DED0] bg-white">
            <iframe
              title={`Map showing ${site.name}`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`}
              className="h-[420px] w-full md:h-full md:min-h-[420px]"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </main>
  );
}