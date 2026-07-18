"use client";

import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/data";

export function WhatsAppButton() {
  return (
    <a
      href={siteConfig.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_-6px_rgba(37,211,102,0.6)] transition-transform duration-200 hover:scale-105 active:scale-95"
    >
      <MessageCircle className="h-6 w-6" fill="currentColor" />
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/40 group-hover:animate-none" />
    </a>
  );
}
