"use client";

import type { ReactNode } from "react";
import { generateEventId, trackMetaEvent } from "@/lib/tracking";

interface WhatsAppTrackLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

export function WhatsAppTrackLink({ href, className, children }: WhatsAppTrackLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => {
        trackMetaEvent(
          "Contact",
          { content_name: "WhatsApp B2B" },
          generateEventId("b2b_contact")
        );
      }}
    >
      {children}
    </a>
  );
}
