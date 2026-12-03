"use server";

import { redirect } from "next/navigation";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function submitEnquiry(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const level = String(formData.get("level") ?? "").trim();
  const subject = String(formData.get("subject") ?? "").trim();
  const consent = formData.get("consent");

  if (!name || !phone || !consent) {
    redirect("/book-trial");
  }

  const { error } = await resend.emails.send({
    from: "Website <onboarding@resend.dev>",
    to: process.env.LEAD_EMAIL!,
    subject: `New trial enquiry: ${name}`,
    text: `Name: ${name}\nPhone: ${phone}\nLevel: ${level}\nSubject: ${subject}`,
  });

  if (error) {
    console.error(error);
    redirect("/book-trial");
  }

  redirect("/thank-you");
}