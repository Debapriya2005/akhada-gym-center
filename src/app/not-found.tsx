import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { site } from "@/content/site";

export const metadata: Metadata = { title: site.pages.notFound.title, robots: { index: false } };

export default function NotFound() {
  const n = site.pages.notFound;
  return (
    <section className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden pb-24 pt-32">
      <div aria-hidden="true" className="absolute left-1/2 top-1/2 -z-10 h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/15 blur-[140px]" />
      <div className="container-x text-center">
        <p className="display text-stroke text-[clamp(8rem,42vw,22rem)] leading-none">{n.code}</p>
        <h1 className="display -mt-4 text-6xl text-brand sm:text-8xl">{n.title}</h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-zinc-300">{n.text}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 xs:flex-row">
          <Link href="/" className="btn btn-primary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {n.cta}
          </Link>
          <Link href="/contact/#free-trial" className="btn btn-ghost">
            {site.cta.trialLong}
          </Link>
        </div>
      </div>
    </section>
  );
}
