import Link from "next/link";
import LeadEvent from "@/components/LeadEvent";

export default function ThankYou() {
  return (
    <main className="bg-[#F7F5F0] py-32">
        <LeadEvent />
      <div className="mx-auto max-w-lg px-6 text-center">
        <h1 className="text-4xl font-semibold text-[#17283F]">Thank you!</h1>
        <p className="mt-4 text-[#697386]">
          We&apos;ve received your request and will contact you within one
          working day.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-full bg-[#17283F] px-7 py-4 text-sm font-semibold text-white"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}