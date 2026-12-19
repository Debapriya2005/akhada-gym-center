"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Clock, User, Venus } from "lucide-react";
import { site, type ClassSlot, type Day } from "@/content/site";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

const DAYS = Object.keys(site.timetable) as Day[];
const JS_DAY_TO_KEY: Day[] = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const noopSubscribe = () => () => {};

function SlotRow({ slot }: { slot: ClassSlot }) {
  return (
    <li className="group flex items-center gap-4 rounded-2xl border border-line bg-bg/60 px-4 py-4 transition-colors hover:border-brand/50 sm:px-6">
      <span className="display w-20 shrink-0 text-2xl text-brand sm:w-24 sm:text-3xl">{slot.time}</span>
      <span className="min-w-0 flex-1">
        <span className="block font-bold text-white sm:text-lg">{slot.className}</span>
        <span className="mt-0.5 flex items-center gap-1.5 text-sm text-zinc-400">
          <User className="h-3.5 w-3.5" aria-hidden="true" />
          {slot.trainer}
        </span>
      </span>
      {slot.ladies && (
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-accent/15 px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-accent">
          <Venus className="h-3 w-3" aria-hidden="true" />
          <span className="hidden xs:inline">{site.timetableIntro.ladiesTag}</span>
        </span>
      )}
    </li>
  );
}

/** Tabbed day-by-day timetable (home page). */
export function TimetableTabs() {
  const intro = site.timetableIntro;
  // Open on today's tab. The server snapshot keeps static HTML deterministic.
  const today = useSyncExternalStore(
    noopSubscribe,
    () => JS_DAY_TO_KEY[new Date().getDay()],
    () => DAYS[0],
  );
  const [picked, setDay] = useState<Day | null>(null);
  const day = picked ?? today;
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (i + (e.key === "ArrowRight" ? 1 : -1) + DAYS.length) % DAYS.length;
    setDay(DAYS[next]);
    tabs.current[next]?.focus();
  };

  return (
    <section aria-labelledby="timetable-title" className="py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading id="timetable-title" eyebrow={intro.eyebrow} title={intro.title} text={intro.text} />
        <div className="grid gap-8 lg:grid-cols-[1fr_320px] [&>*]:min-w-0">
          <div>
            <div role="tablist" aria-label="Days of the week" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
              {DAYS.map((d, i) => (
                <button
                  key={d}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  id={`tab-${d}`}
                  aria-selected={day === d}
                  aria-controls={`panel-${d}`}
                  tabIndex={day === d ? 0 : -1}
                  onClick={() => setDay(d)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={cn(
                    "relative min-w-[3.75rem] shrink-0 rounded-xl px-4 py-3 text-sm font-extrabold uppercase tracking-wider transition-colors sm:flex-1",
                    day === d ? "text-brand-text" : "bg-surface text-zinc-400 hover:text-white",
                  )}
                >
                  {day === d && (
                    <m.span layoutId="day-pill" className="absolute inset-0 rounded-xl bg-brand" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                  )}
                  <span className="relative">{d}</span>
                </button>
              ))}
            </div>

            <div className="mt-6 min-h-[26rem]">
              <AnimatePresence mode="wait">
                <m.div
                  key={day}
                  role="tabpanel"
                  id={`panel-${day}`}
                  aria-labelledby={`tab-${day}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                >
                  <ul className="space-y-3">
                    {site.timetable[day].map((s) => (
                      <SlotRow key={s.time + s.className} slot={s} />
                    ))}
                  </ul>
                </m.div>
              </AnimatePresence>
            </div>
          </div>

          <HoursCard />
        </div>
      </div>
    </section>
  );
}

function HoursCard() {
  return (
    <aside className="card h-fit space-y-6 p-6">
      <div>
        <p className="display flex items-center gap-2 text-2xl text-white">
          <Clock className="h-5 w-5 text-brand" aria-hidden="true" />
          {site.footer.hoursTitle}
        </p>
        <dl className="mt-4 space-y-3 text-sm">
          {site.hours.map((h) => (
            <div key={h.label} className="flex justify-between gap-4 border-b border-line pb-3">
              <dt className="font-semibold text-white">{h.label}</dt>
              <dd className="text-right text-zinc-400">
                {h.slots.map((s) => (
                  <span key={s} className="block">{s}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      {site.ladiesBatch.enabled && (
        <div className="rounded-2xl border border-accent/30 bg-accent/10 p-4">
          <p className="flex items-center gap-2 font-bold text-accent">
            <Venus className="h-4 w-4" aria-hidden="true" />
            {site.ladiesBatch.title}
          </p>
          {site.ladiesBatch.slots.map((s) => (
            <p key={s} className="mt-1 text-sm text-white">{s}</p>
          ))}
          <p className="mt-1 text-xs text-zinc-400">{site.ladiesBatch.note}</p>
        </div>
      )}
    </aside>
  );
}

/** Full week at a glance (Classes page). */
export function TimetableWeek() {
  return (
    <Stagger className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {DAYS.map((d) => (
        <StaggerItem key={d} className="card p-5">
          <h3 className="display mb-4 flex items-center justify-between text-3xl text-white">
            {site.ui.dayNames[d]}
            <span className="text-base text-zinc-400">{site.timetable[d].length} {site.ui.classesWord}</span>
          </h3>
          <ul className="space-y-2">
            {site.timetable[d].map((s) => (
              <li key={s.time + s.className} className="flex gap-3 rounded-xl bg-bg/60 px-3 py-2.5">
                <span className="w-16 shrink-0 text-sm font-bold text-brand">{s.time}</span>
                <span className="min-w-0 text-sm">
                  <span className="block font-semibold text-white">
                    {s.className}
                    {s.ladies && <Venus className="ml-1 inline h-3.5 w-3.5 text-accent" aria-label={site.timetableIntro.ladiesTag} />}
                  </span>
                  <span className="text-zinc-400">{s.trainer}</span>
                </span>
              </li>
            ))}
          </ul>
        </StaggerItem>
      ))}
      <StaggerItem className="h-full">
        <HoursCard />
      </StaggerItem>
    </Stagger>
  );
}
