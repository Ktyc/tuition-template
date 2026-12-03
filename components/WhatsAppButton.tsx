import { MessageCircle } from "lucide-react";
import TrackedLink from "@/components/TrackedLink";
import { site } from "@/lib/site";

export default function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hi! I would like to find out more about your tuition programmes."
  );

  return (
    <TrackedLink
      href={`https://wa.me/${site.whatsapp}?text=${message}`}
      event="whatsapp_click"
      label="floating_button"
      external
      ariaLabel="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-[#20BA5A] hover:shadow-2xl"
    >
      <MessageCircle size={27} strokeWidth={2} />
    </TrackedLink>
  );
}