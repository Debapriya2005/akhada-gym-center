"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Menu, Phone, X, Clock, MapPin } from "lucide-react";
import { site } from "@/content/site";
import { cn, telLink } from "@/lib/utils";
import { Logo } from "./Logo";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/Icon";
import { whatsappLink } from "@/lib/utils";

export function useTrialHref() {
  const pathname = usePathname();
  return pathname === "/" ? "#free-trial" : "/contact/#free-trial";
}

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href.replace(/\/$/, ""));
}

export function Header() {
  const pathname = usePathname();
  const trialHref = useTrialHref();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the drawer on navigation.
  const [prevPath, setPrevPath] = useState(pathname);
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setOpen(false);
  }

  // Lock page scroll while the drawer is open.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-brand-text"
      >
        Skip to content
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-line bg-bg/85 backdrop-blur-xl"
            : "border-b border-transparent bg-gradient-to-b from-black/60 to-transparent",
        )}
      >
        <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-4">
          <Logo />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {site.nav.map((l) => {
                const active = isActive(pathname, l.href);
                return (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative rounded-full px-3.5 py-2 text-sm font-semibold uppercase tracking-wide transition-colors",
                        active ? "text-brand" : "text-zinc-200 hover:text-white",
                      )}
                    >
                      {l.label}
                      {active && (
                        <m.span
                          layoutId="nav-underline"
                          className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-brand"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={telLink()}
              className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-zinc-200 hover:text-brand xl:inline-flex"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {site.contact.phoneDisplay}
            </a>
            <Link href={trialHref} className="btn btn-primary hidden !min-h-11 !px-5 !text-sm sm:inline-flex">
              {site.cta.primary}
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <m.div
              key="backdrop"
              className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <m.div
              key="drawer"
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="fixed inset-y-0 right-0 z-[70] flex w-[86%] max-w-sm flex-col overflow-y-auto bg-surface px-6 pb-8 pt-5 lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
            >
              <div className="flex items-center justify-between">
                <Logo />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  autoFocus
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile" className="mt-10">
                <ul className="space-y-1">
                  {site.nav.map((l, i) => {
                    const active = isActive(pathname, l.href);
                    return (
                      <m.li
                        key={l.href}
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.08 + i * 0.05 }}
                      >
                        <Link
                          href={l.href}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "display flex items-center justify-between border-b border-line py-3 text-4xl",
                            active ? "text-brand" : "text-white",
                          )}
                        >
                          {l.label}
                          <span className="text-base text-zinc-400">0{i + 1}</span>
                        </Link>
                      </m.li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mt-8 space-y-3 text-sm text-zinc-400">
                <p className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  {site.contact.addressLines.join(", ")}, {site.contact.locality}
                </p>
                <p className="flex gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  {site.hours[0].label}: {site.hours[0].slots.join(" · ")}
                </p>
              </div>

              <div className="mt-auto grid gap-3 pt-8">
                <Link href={trialHref} onClick={() => setOpen(false)} className="btn btn-primary w-full">
                  {site.cta.trialLong}
                </Link>
                <div className="grid grid-cols-3 gap-3">
                  <a href={telLink()} className="btn btn-ghost !px-0" aria-label={`Call ${site.contact.phoneDisplay}`}>
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </a>
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !px-0" aria-label="Chat on WhatsApp">
                    <WhatsAppIcon size={20} />
                  </a>
                  <a href={site.contact.socials.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !px-0" aria-label="Instagram">
                    <InstagramIcon size={20} />
                  </a>
                </div>
              </div>
            </m.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
