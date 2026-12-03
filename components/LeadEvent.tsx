"use client";

import { useEffect } from "react";
import { sendGAEvent } from "@next/third-parties/google";

export default function LeadEvent() {
  useEffect(() => {
    sendGAEvent("event", "generate_lead", { form: "trial_enquiry" });
  }, []);

  return null;
}