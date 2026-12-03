"use client";

import { sendGAEvent } from "@next/third-parties/google";

type Props = {
  href: string;
  event: string;
  label?: string;
  className?: string;
  external?: boolean;
  children: React.ReactNode;
  ariaLabel?: string;
};

export default function TrackedLink({
  href,
  event,
  label,
  className,
  external,
  children,
  ariaLabel,
}: Props) {
  return (
    <a
      href={href}
      className={className}
      aria-label={ariaLabel}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onClick={() => sendGAEvent("event", event, { location: label ?? "unknown" })}
    >
      {children}
    </a>
  );
}