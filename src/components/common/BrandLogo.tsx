import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  href?: string;
  size?: "sm" | "md" | "lg";
  priority?: boolean;
  className?: string;
}

const sizeClasses: Record<NonNullable<BrandLogoProps["size"]>, string> = {
  sm: "h-10 w-auto",
  md: "h-13 sm:h-14 lg:h-16 w-auto",
  lg: "h-16 sm:h-20 w-auto",
};

/**
 * Renders the original IndieMehfil logo from `public/logo/indiemehfil-logo.png`
 * (trimmed cleanly from the 8001x4501 source artwork without distortion).
 */
export function BrandLogo({
  href = "/",
  size = "md",
  priority = false,
  className,
}: BrandLogoProps) {
  const imageNode = (
    <Image
      src="/logo/indiemehfil-logo.png"
      alt="IndieMehfil"
      width={760}
      height={409}
      priority={priority}
      className={cn(
        "object-contain select-none",
        sizeClasses[size],
        className
      )}
    />
  );

  if (!href) {
    return imageNode;
  }

  return (
    <Link
      href={href}
      aria-label="IndieMehfil Home"
      className="inline-flex shrink-0 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]"
    >
      {imageNode}
    </Link>
  );
}
