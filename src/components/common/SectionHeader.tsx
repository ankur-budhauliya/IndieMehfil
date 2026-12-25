import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  editorialAccent?: string;
  description?: string;
  actionHref?: string;
  actionLabel?: string;
  theme?: "dark" | "light";
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  editorialAccent,
  description,
  actionHref,
  actionLabel,
  theme = "dark",
  as: HeadingTag = "h2",
  className,
}: SectionHeaderProps) {
  const isLight = theme === "light";

  return (
    <div
      className={cn(
        "flex flex-col gap-5 md:flex-row md:items-end md:justify-between",
        className
      )}
    >
      <div className="max-w-2xl space-y-3">
        <div className="inline-flex items-center gap-2.5">
          <span
            className="inline-block h-1.5 w-1.5 bg-[#ED1C24]"
            aria-hidden="true"
          />
          <span
            className={cn(
              "label-eyebrow",
              isLight ? "text-[#080808]/75" : "text-[#888888]"
            )}
          >
            {eyebrow}
          </span>
        </div>

        <HeadingTag
          className={cn(
            "heading-section",
            isLight ? "text-[#080808]" : "text-white"
          )}
        >
          {title}{" "}
          {editorialAccent ? (
            <span className="accent-editorial font-medium normal-case text-[#ED1C24]">
              {editorialAccent}
            </span>
          ) : null}
        </HeadingTag>

        {description ? (
          <p
            className={cn(
              "max-w-xl text-base leading-relaxed sm:text-lg",
              isLight ? "text-[#080808]/80" : "text-[#888888]"
            )}
          >
            {description}
          </p>
        ) : null}
      </div>

      {actionHref && actionLabel ? (
        <Link
          href={actionHref}
          className={cn(
            "group inline-flex w-fit items-center gap-2 border-b pb-1.5 font-mono text-xs uppercase tracking-[0.16em] transition-colors",
            isLight
              ? "border-[#080808]/35 text-[#080808] hover:border-[#ED1C24] hover:text-[#ED1C24]"
              : "border-white/25 text-white hover:border-[#FF454B] hover:text-[#FF454B]"
          )}
        >
          <span>{actionLabel}</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      ) : null}
    </div>
  );
}
