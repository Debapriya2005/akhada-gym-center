import Link from "next/link";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span
        aria-hidden="true"
        className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-brand-text transition-transform duration-300 group-hover:-rotate-6"
      >
        <svg viewBox="0 0 32 32" className="h-6 w-6" fill="currentColor">
          <path d="M3 13h3v-3h3v12H6v-3H3v-6Zm26 0h-3v-3h-3v12h3v-3h3v-6ZM11 14h10v4H11z" />
        </svg>
      </span>
      <span className="display text-[1.65rem] leading-none text-white">
        {site.brand.logoPrimary}
        <span className="ml-1.5 text-brand">{site.brand.logoSecondary}</span>
      </span>
    </Link>
  );
}
