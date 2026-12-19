"use client";

import Link from "next/link";
import { Phone, Zap } from "lucide-react";
import { m } from "framer-motion";
import { site } from "@/content/site";
import { telLink, whatsappLink } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/ui/Icon";
import { useTrialHref } from "./Header";

/** Always-on WhatsApp bubble. Sits above the mobile CTA bar on phones. */
export function FloatingWhatsApp() {
  return (
    <m.a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 18 }}
      className="group fixed bottom-[88px] right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-6px_rgba(37,211,102,0.65)] md:bottom-6 md:right-6 md:h-16 md:w-16"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30 motion-reduce:hidden" aria-hidden="true" />
      <WhatsAppIcon size={30} className="relative" />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-xs font-bold text-zinc-900 opacity-0 shadow-lg transition-opacity group-hover:opacity-100 md:block">
        {site.cta.whatsapp}
      </span>
    </m.a>
  );
}

/** Sticky bottom bar (phones only): Call + Free Trial. */
export function MobileCTABar() {
  const trialHref = useTrialHref();
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/90 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl md:hidden">
      <div className="grid grid-cols-2 gap-3">
        <a href={telLink()} className="btn btn-ghost !min-h-12 w-full">
          <Phone className="h-4 w-4" aria-hidden="true" />
          {site.cta.call}
        </a>
        <Link href={trialHref} className="btn btn-primary !min-h-12 w-full">
          <Zap className="h-4 w-4" aria-hidden="true" />
          {site.cta.primary}
        </Link>
      </div>
    </div>
  );
}
