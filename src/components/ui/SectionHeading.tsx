import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  className,
  id,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  className?: string;
  id?: string;
}) {
  return (
    <Reveal
      className={cn(
        "mb-10 md:mb-14",
        align === "center" && "mx-auto max-w-3xl text-center [&_.eyebrow]:justify-center",
        className,
      )}
    >
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 id={id} className="display text-balance text-5xl text-white sm:text-6xl lg:text-7xl">
        {title}
      </h2>
      {text && (
        <p className={cn("mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg", align === "center" && "mx-auto")}>
          {text}
        </p>
      )}
    </Reveal>
  );
}
