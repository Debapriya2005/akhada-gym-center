"use client";

import Link from "next/link";
import { m } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { site } from "@/content/site";
import { Img } from "@/components/ui/Img";

const ease = [0.22, 1, 0.36, 1] as const;

/** Compact hero for inner pages. */
export function PageHero({
  eyebrow,
  title,
  text,
  image,
}: {
  eyebrow: string;
  title: string;
  text: string;
  image: string;
}) {
  return (
    <section className="grain relative isolate flex min-h-[62svh] items-end overflow-hidden pb-16 pt-32 sm:min-h-[66svh] sm:pb-24">
      <Img src={image} alt="" width={1600} sizes="100vw" priority className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-bg via-bg/75 to-bg/40" />
      <div aria-hidden="true" className="absolute -left-32 bottom-0 -z-10 h-80 w-80 rounded-full bg-brand/20 blur-[110px]" />
      <div className="container-x">
        <m.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-6 flex items-center gap-1.5 text-sm text-zinc-400"
        >
          <Link href="/" className="hover:text-brand">{site.nav[0].label}</Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span aria-current="page" className="text-white">{title}</span>
        </m.nav>
        <m.p className="eyebrow mb-4" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
          {eyebrow}
        </m.p>
        <h1 className="hero-line display text-balance text-[clamp(3.5rem,14vw,8.5rem)] text-white" style={{ animationDelay: "0.1s" }}>
          {title}
        </h1>
        <m.p
          className="mt-5 max-w-xl text-lg text-zinc-300"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease }}
        >
          {text}
        </m.p>
      </div>
    </section>
  );
}
