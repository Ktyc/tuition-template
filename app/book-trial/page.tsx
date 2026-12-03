import { submitEnquiry } from "./actions";

export default function BookTrial() {
  return (
    <main className="bg-[#F7F5F0] py-20">
      <div className="mx-auto max-w-lg px-6">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#B99A5B]">
          Free Trial Class
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-[#17283F]">
          Book a free trial
        </h1>
        <p className="mt-4 text-[#697386]">
          Tell us a little about your child and we&apos;ll WhatsApp or call you
          within one working day.
        </p>

        <form
          action={submitEnquiry}
          className="mt-8 space-y-4 rounded-2xl border border-[#E5DED0] bg-white p-8"
        >
          <input name="name" placeholder="Parent's name" required className="w-full rounded-lg border border-gray-300 p-3" />
          <input name="phone" type="tel" placeholder="Mobile number" required className="w-full rounded-lg border border-gray-300 p-3" />
          <input name="level" placeholder="Child's level (e.g. Primary 6)" className="w-full rounded-lg border border-gray-300 p-3" />
          <input name="subject" placeholder="Subject (e.g. Math)" className="w-full rounded-lg border border-gray-300 p-3" />

          <label className="flex gap-3 text-sm text-[#697386]">
            <input type="checkbox" name="consent" required className="mt-1" />
            I agree to be contacted about tuition, as described in the privacy policy.
          </label>

          <button className="w-full rounded-full bg-[#17283F] p-4 text-sm font-semibold text-white transition hover:bg-[#263D5B]">
            Request my free trial
          </button>
        </form>
      </div>
    </main>
  );
}