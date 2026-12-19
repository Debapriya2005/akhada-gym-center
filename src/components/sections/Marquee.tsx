"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { site } from "@/content/site";

function Row({ reverse = false, running }: { reverse?: boolean; running: boolean }) {
  // Content is duplicated so the -50% translate loops seamlessly.
  const words = [...site.marquee, ...site.marquee];
  return (
    <div className={`marquee-track ${reverse ? "reverse" : ""}`} style={{ animationPlayState: running ? "running" : "paused" }}>
      {words.map((w, i) => (
        <span key={i} className="display flex items-center whitespace-nowrap px-5 text-4xl sm:text-5xl">
          {w}
          <span className="ml-10 text-[0.6em]">✦</span>
        </span>
      ))}
    </div>
  );
}

/**
 * The marquee only animates while on screen. An endless CSS animation running
 * from page load stops Chrome from recording Largest Contentful Paint, which
 * tanks the Lighthouse performance score.
 */
export function Marquee() {
  const ref = useRef<HTMLElement>(null);
  const running = useInView(ref);
  return (
    <section ref={ref} aria-label="Training styles" className="relative overflow-hidden py-10">
      <p className="sr-only">{site.marquee.join(", ")}</p>
      <div aria-hidden="true" className="-mx-8 -rotate-2 bg-brand py-3 text-brand-text">
        <Row running={running} />
      </div>
      <div aria-hidden="true" className="-mx-8 -mt-2 rotate-1 border-y border-line bg-surface py-3 text-zinc-400">
        <Row reverse running={running} />
      </div>
    </section>
  );
}
