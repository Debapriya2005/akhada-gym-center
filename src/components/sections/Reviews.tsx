import { Star } from "lucide-react";
import { site } from "@/content/site";
import { initials } from "@/lib/utils";
import { GoogleIcon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

const AVATAR_COLORS = ["#4285F4", "#EA4335", "#34A853", "#A142F4", "#F29900", "#12B5CB"];

function Stars({ n, className = "h-4 w-4" }: { n: number; className?: string }) {
  return (
    <span className="flex gap-0.5" role="img" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${className} ${i < n ? "fill-[#FBBC05] text-[#FBBC05]" : "text-zinc-600"}`} aria-hidden="true" />
      ))}
    </span>
  );
}

export function Reviews() {
  const intro = site.reviewsIntro;
  const { rating } = site;
  return (
    <section aria-labelledby="reviews-title" className="py-20 sm:py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading id="reviews-title" eyebrow={intro.eyebrow} title={intro.title} className="!mb-0" />
          <Reveal className="card flex items-center gap-5 px-6 py-5">
            <p className="display text-7xl leading-none text-white">{rating.valueLabel}</p>
            <div>
              <Stars n={Math.round(rating.value)} className="h-5 w-5" />
              <p className="mt-1.5 text-sm text-zinc-400">
                {rating.countLabel} {site.ui.ratingsOn} {rating.source}
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-10 max-w-3xl">
          <p className="text-lg leading-relaxed text-zinc-300">{intro.summary}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {intro.tags.map((t) => (
              <li key={t} className="rounded-full border border-line bg-surface px-4 py-1.5 text-sm font-semibold text-zinc-200">
                {t}
              </li>
            ))}
          </ul>
        </Reveal>

        <Stagger
          className={`mt-10 grid gap-5 md:grid-cols-2 ${site.reviews.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}
        >
          {site.reviews.map((r, i) => (
            <StaggerItem key={`${i}-${r.name}`}>
              <figure className="flex h-full flex-col rounded-3xl bg-white p-6 text-zinc-800 shadow-[0_20px_50px_-25px_rgba(0,0,0,0.6)]">
                <figcaption className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-sm font-bold text-white"
                    style={{ background: AVATAR_COLORS[i % AVATAR_COLORS.length] }}
                  >
                    {initials(r.name)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold text-zinc-900">{r.name}</span>
                    <span className="text-xs text-zinc-500">{r.when}</span>
                  </span>
                  {intro.sourceLabel === "Google" && <GoogleIcon size={20} />}
                </figcaption>
                <div className="mt-4">
                  <Stars n={r.rating} />
                </div>
                <blockquote className="mt-3 text-[0.95rem] leading-relaxed text-zinc-700">{r.text}</blockquote>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="mt-8">
          <a href={intro.moreLink} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <GoogleIcon size={18} />
            {intro.moreLabel}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
