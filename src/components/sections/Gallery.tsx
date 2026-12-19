"use client";

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { site } from "@/content/site";
import { img } from "@/lib/utils";
import { Img } from "@/components/ui/Img";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Gallery() {
  const { gallery, galleryIntro } = site;
  const [index, setIndex] = useState<number | null>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => {
    setIndex(null);
    lastTrigger.current?.focus();
  }, []);
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + gallery.length) % gallery.length)),
    [gallery.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, step]);

  const current = index !== null ? gallery[index] : null;

  return (
    <section aria-labelledby="gallery-title" className="py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading id="gallery-title" eyebrow={galleryIntro.eyebrow} title={galleryIntro.title} />
        <div className="columns-2 gap-3 sm:gap-4 lg:columns-4">
          {gallery.map((g, i) => (
            <m.button
              key={g.src}
              type="button"
              onClick={(e) => {
                lastTrigger.current = e.currentTarget;
                setIndex(i);
              }}
              aria-label={`${site.ui.openImage}: ${g.alt}`}
              className="group relative mb-3 block w-full overflow-hidden rounded-2xl sm:mb-4"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.06 }}
            >
              <Img
                src={g.src}
                alt={g.alt}
                width={480}
                ratio={g.tall ? 1.35 : 0.8}
                sizes="(min-width:1024px) 25vw, 50vw"
                className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-black/0 transition-colors duration-300 group-hover:bg-black/40">
                <Maximize2 className="h-7 w-7 scale-75 text-brand opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100" />
              </span>
            </m.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {current && index !== null && (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={current.alt}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/95 p-4 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <button type="button" onClick={close} autoFocus aria-label={site.ui.close} className="absolute right-4 top-4 z-10 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-brand hover:text-brand-text">
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label={site.ui.previous} className="absolute left-2 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-brand hover:text-brand-text sm:left-6">
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label={site.ui.next} className="absolute right-2 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-brand hover:text-brand-text sm:right-6">
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>
            <m.figure
              key={index}
              className="max-h-full max-w-5xl"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={img(current.src, 1600, undefined, 80)} alt={current.alt} className="max-h-[80vh] w-auto rounded-2xl object-contain" />
              <figcaption className="mt-3 text-center text-sm text-zinc-400">
                {current.alt} · {index + 1}/{gallery.length}
              </figcaption>
            </m.figure>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
