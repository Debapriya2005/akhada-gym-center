"use client";

import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, BadgeCheck, ChevronDown, Clock, MapPin, Star } from "lucide-react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { openStatus } from "@/lib/hours";

const ease = [0.22, 1, 0.36, 1] as const;

// Live open/closed status, re-checked every minute. The server snapshot is null,
// so the static HTML stays deterministic and the status fills in after hydration.
const subscribeMinute = (cb: () => void) => {
  const id = setInterval(cb, 60_000);
  return () => clearInterval(id);
};
const statusKey = () => JSON.stringify(openStatus());
const serverKey = () => null;

function useOpenStatus() {
  const key = useSyncExternalStore(subscribeMinute, statusKey, serverKey);
  return key ? (JSON.parse(key) as ReturnType<typeof openStatus>) : null;
}

function FactStrip() {
  const status = useOpenStatus();
  const { hero, ui, contact } = site;

  return (
    <m.ul
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.9, ease }}
      className="grid grid-cols-2 overflow-hidden rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md lg:grid-cols-4"
    >
      {hero.facts.map((f, i) => {
        const base = cn(
          "flex items-center gap-3 px-4 py-3.5 sm:px-6 sm:py-5",
          i % 2 === 1 && "border-l border-white/10",
          i >= 2 && "border-t border-white/10 lg:border-t-0",
          i === 2 && "lg:border-l",
        );
        // Icons are hidden on phones so the facts get the full width and never truncate.
        const iconBox = "hidden h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-brand sm:grid";

        if (f.kind === "status") {
          return (
            <li key={i} className={base}>
              <span className={iconBox}>
                <Clock className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="flex items-center gap-2 font-semibold text-white">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-2 w-2 shrink-0 rounded-full",
                      status === null ? "bg-zinc-500" : status.open ? "bg-emerald-400 shadow-[0_0_10px] shadow-emerald-400" : "bg-accent",
                    )}
                  />
                  {status === null ? ui.hoursToday : status.open ? ui.openNow : ui.closedNow}
                </span>
                <span className="block text-xs text-zinc-400 sm:truncate sm:text-sm">
                  {status?.text ?? site.hours[0].slots.join(" · ")}
                </span>
              </span>
            </li>
          );
        }

        const Icon = f.kind === "rating" ? Star : f.kind === "coaches" ? BadgeCheck : MapPin;
        const body = (
          <>
            <span className={iconBox}>
              <Icon className={cn("h-5 w-5", f.kind === "rating" && "fill-current")} aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="flex items-center gap-1.5 font-semibold text-white">
                {f.kind === "rating" && <Star className="h-3.5 w-3.5 fill-brand text-brand sm:hidden" aria-hidden="true" />}
                {f.value}
              </span>
              <span className="block text-xs text-zinc-400 sm:truncate sm:text-sm">{f.label}</span>
            </span>
          </>
        );

        return (
          <li key={i} className={base}>
            {f.kind === "location" ? (
              <a
                href={contact.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-w-0 items-center gap-3 transition-opacity hover:opacity-80"
              >
                {body}
                <span className="sr-only">({ui.getDirectionsShort})</span>
              </a>
            ) : (
              body
            )}
          </li>
        );
      })}
    </m.ul>
  );
}

export function Hero() {
  const { hero, cta } = site;
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  // Honour "reduce motion": keep the poster frame instead of playing video.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (reduce) v.pause();
    else v.play().catch(() => {});
  }, [reduce]);

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden pb-24 pt-[calc(var(--header-h)+2rem)] md:pb-10"
    >
      {/* Background video (poster <img> paints instantly underneath it) */}
      <m.div style={reduce ? undefined : { y }} className="absolute inset-0 -z-20 scale-105">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={hero.poster} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        <video
          ref={videoRef}
          className="relative h-full w-full object-cover"
          src={hero.video}
          poster={hero.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
      </m.div>

      {/* Cinematic grade: warm tint + strong left/bottom falloff for legible type */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-bg via-bg/80 to-bg/10 lg:via-bg/60" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-bg via-transparent to-bg/60" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_15%_60%,color-mix(in_srgb,var(--brand)_14%,transparent),transparent)]"
      />

      <div className="container-x flex flex-1 flex-col">
        <div className="flex flex-1 items-center py-8 sm:py-12">
          <div className="max-w-3xl">
            <m.p
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/30 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-zinc-200 backdrop-blur sm:text-xs"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
            >
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
              {hero.eyebrow}
            </m.p>

            <h1 id="hero-title" className="display mt-6 text-[clamp(3.6rem,min(17.5vw,13svh),8rem)] leading-[0.88] text-white">
              {hero.headline.map((line, i) => (
                // CSS (not JS) entrance: the headline paints on the very first frame,
                // so it counts as the page's Largest Contentful Paint without waiting for hydration.
                <span
                  key={line}
                  className={cn("hero-line block", i === hero.highlightLine && "text-brand")}
                  style={{ animationDelay: `${0.05 + i * 0.1}s` }}
                >
                  {line}
                </span>
              ))}
            </h1>

            <m.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.45, ease }}
              className="mt-7 h-px w-24 origin-left bg-brand"
              aria-hidden="true"
            />

            <m.p
              className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5, ease }}
            >
              {hero.subline}
            </m.p>

            <m.div
              className="mt-8 flex flex-col gap-3 sm:flex-row"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.65, ease }}
            >
              <Link href="#free-trial" className="btn btn-primary group">
                {cta.trialLong}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link href="/plans/" className="btn btn-ghost">
                {cta.viewPlans}
              </Link>
            </m.div>
          </div>
        </div>

        <FactStrip />
      </div>

      <a
        href="#offer"
        aria-label={site.ui.scrollDown}
        className="absolute bottom-2 left-1/2 hidden -translate-x-1/2 text-zinc-500 transition-colors hover:text-brand lg:block"
      >
        <ChevronDown className="h-5 w-5 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
