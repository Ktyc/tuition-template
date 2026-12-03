import { site } from "@/lib/site";

export const metadata = {
  title: `Privacy Policy | ${site.name}`,
};

const sections = [
  {
    title: "What we collect",
    body: "When you request a trial class, we collect your name, mobile number, your child's level, and the subject you are interested in.",
  },
  {
    title: "Why we collect it",
    body: "We use this information only to contact you about tuition classes, such as arranging a trial lesson and answering your questions.",
  },
  {
    title: "Consent",
    body: "By ticking the consent box on our form, you agree that we may contact you by phone, WhatsApp, or email for these purposes. You may withdraw your consent at any time.",
  },
  {
    title: "Who sees your information",
    body: "Your details are sent to our team by email. We do not sell your information. We use trusted service providers to run our website and send email, and they only process data on our behalf.",
  },
  {
    title: "How long we keep it",
    body: "We keep enquiry details only as long as needed to follow up with you, and delete them when they are no longer needed.",
  },
  {
    title: "Your rights",
    body: `You may ask to see, correct, or delete the information we hold about you, or withdraw your consent, by contacting us at ${site.email}. We will respond within a reasonable time.`,
  },
];

export default function Privacy() {
  return (
    <main className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <h1 className="text-4xl font-semibold tracking-tight text-[#17283F]">Privacy Policy</h1>
        <p className="mt-4 text-[#697386]">
          This policy explains how {site.name} handles personal data collected through this website.
        </p>

        <div className="mt-10 space-y-8">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="text-xl font-semibold text-[#17283F]">{s.title}</h2>
              <p className="mt-2 leading-7 text-[#697386]">{s.body}</p>
            </section>
          ))}
        </div>

        <p className="mt-12 text-sm text-[#9A927F]">
          Contact us at {site.email} about any privacy questions.
        </p>
      </div>
    </main>
  );
}