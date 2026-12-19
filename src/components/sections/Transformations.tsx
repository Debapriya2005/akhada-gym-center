"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, TrendingDown, TrendingUp } from "lucide-react";
import { site, type Transformation } from "@/content/site";
import { cn } from "@/lib/utils";
import { Img } from "@/components/ui/Img";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TransformationCard({ t }: { t: Transformation }) {
  const diff = Math.abs(t.toKg - t.fromKg);
  const loss = t.type === "weight-loss";
  const Trend = loss ? TrendingDown : TrendingUp;
  return (
    <article className="group relative h-full overflow-hidden rounded-3xl border border-line bg-surface">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Img
          src={t.image}
          alt={`${t.name} training at the gym`}
          width={520}
          ratio={1.25}
          sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 85vw"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
        <span
          className={cn(
            "absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider",
            loss ? "bg-accent text-accent-text" : "bg-brand text-brand-text",
          )}
        >
          <Trend className="h-3.5 w-3.5" aria-hidden="true" />
          {site.transformationsIntro.filters[t.type]}
        </span>
        <div className="absolute inset-x-0 bottom-0 p-5">
          <p className="display text-7xl leading-none text-white">
            {loss ? "−" : "+"}
            {diff}
            <span className="ml-1 text-3xl text-brand">KG</span>
          </p>
          <p className="mt-1 text-sm font-semibold text-zinc-200">
            {site.ui.inMonths(t.months)}
          </p>
        </div>
      </div>
      <div className="p-5">
        {/* Before → after weight bar */}
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-zinc-400">
          <span>{site.ui.before}</span>
          <span>{site.ui.after}</span>
        </div>
        <div className="mt-1 flex items-center gap-3">
          <span className="display text-3xl text-zinc-400">{t.fromKg}kg</span>
          <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-zinc-600 to-brand" />
          <ArrowRight className="h-4 w-4 text-brand" aria-hidden="true" />
          <span className="display text-3xl text-white">{t.toKg}kg</span>
        </div>
        <p className="mt-4 text-sm italic leading-relaxed text-zinc-300">&ldquo;{t.quote}&rdquo;</p>
        <p className="mt-3 text-sm font-bold text-white">
          {t.name}, <span className="font-normal text-zinc-400">{t.age}</span>
        </p>
      </div>
    </article>
  );
}

/** Home page: swipeable carousel (scroll-snap) with arrow controls. */
export function TransformationsCarousel() {
  const intro = site.transformationsIntro;
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 300) + 20), behavior: "smooth" });
  };

  return (
    <section aria-labelledby="transformations-title" className="overflow-hidden py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading id="transformations-title" eyebrow={intro.eyebrow} title={intro.title} text={intro.text} className="!mb-0" />
          <div className="flex gap-3">
            <button type="button" onClick={() => scroll(-1)} aria-label={site.ui.prevStory} className="grid h-12 w-12 place-items-center rounded-full border border-white/15 text-white transition-colors hover:border-brand hover:text-brand">
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => scroll(1)} aria-label={site.ui.nextStory} className="grid h-12 w-12 place-items-center rounded-full bg-brand text-brand-text transition-transform hover:scale-105">
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={track}
        className="no-scrollbar mt-10 flex snap-x snap-proximity gap-5 overflow-x-auto scroll-smooth px-[max(1rem,calc((100vw-1240px)/2+2rem))] scroll-px-[max(1rem,calc((100vw-1240px)/2+2rem))] pb-4"
        tabIndex={0}
        aria-label="Transformation stories"
      >
        {site.transformations.slice(0, 6).map((t, i) => (
          <m.div
            key={t.name}
            data-card
            className="w-[82%] shrink-0 snap-start xs:w-[300px] sm:w-[340px]"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.06 }}
          >
            <TransformationCard t={t} />
          </m.div>
        ))}
      </div>

      <div className="container-x mt-8">
        <Link href="/transformations/" className="btn btn-ghost">
          {site.ui.seeAllStories} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

type Filter = "all" | Transformation["type"];

/** Transformations page: filterable grid. */
export function TransformationsGrid() {
  const [filter, setFilter] = useState<Filter>("all");
  const labels = site.transformationsIntro.filters;
  const list = site.transformations.filter((t) => filter === "all" || t.type === filter);

  return (
    <section aria-label="All transformations" className="py-16 sm:py-24">
      <div className="container-x">
        <div role="group" aria-label="Filter stories" className="no-scrollbar mb-10 flex gap-2 overflow-x-auto">
          {(Object.keys(labels) as Filter[]).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
              className={cn(
                "relative shrink-0 rounded-full px-5 py-2.5 text-sm font-bold uppercase tracking-wider transition-colors",
                filter === key ? "text-brand-text" : "border border-line text-zinc-300 hover:text-white",
              )}
            >
              {filter === key && (
                <m.span layoutId="tf-filter" className="absolute inset-0 -z-0 rounded-full bg-brand" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
              )}
              <span className="relative">
                {labels[key]} ({key === "all" ? site.transformations.length : site.transformations.filter((t) => t.type === key).length})
              </span>
            </button>
          ))}
        </div>

        <m.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((t) => (
              <m.div
                key={t.name}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35 }}
              >
                <TransformationCard t={t} />
              </m.div>
            ))}
          </AnimatePresence>
        </m.div>
      </div>
    </section>
  );
}
