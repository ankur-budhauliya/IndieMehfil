"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { BrandButton } from "@/components/common/BrandButton";
import { BrandLogo } from "@/components/common/BrandLogo";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const prefersReducedMotion = useReducedMotion();

  const [scrolled, setScrolled] = React.useState(false);
  const [openOnPath, setOpenOnPath] = React.useState<string | null>(null);
  const mobileOpen = openOnPath === pathname;

  React.useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 24);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  React.useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenOnPath(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  const showSolidBar = !isHome || scrolled || mobileOpen;

  return (
    <>
      <header
        className={cn(
          isHome ? "fixed inset-x-0 top-0" : "sticky top-0",
          "z-50 transition-all duration-300",
          showSolidBar
            ? "border-b border-white/12 bg-[#080808]/92 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="container-editorial flex h-20 items-center justify-between gap-6 lg:h-22">
          <BrandLogo
            size="md"
            priority
            className="transition-opacity hover:opacity-90"
          />

          <div className="hidden items-center gap-6 xl:gap-8 lg:flex">
            <nav
              aria-label="Primary Navigation"
              className="flex items-center gap-5 xl:gap-7"
            >
              {siteConfig.navLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "relative whitespace-nowrap py-1.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]",
                      isActive
                        ? "text-white"
                        : "text-white/75 hover:text-white"
                    )}
                  >
                    {link.label}
                    {isActive ? (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#ED1C24]"
                        aria-hidden="true"
                      />
                    ) : null}
                  </Link>
                );
              })}
            </nav>

            <BrandButton href="/contact" variant="primary" size="sm">
              <span>Contact Us</span>
            </BrandButton>
          </div>

          <button
            type="button"
            onClick={() =>
              setOpenOnPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="relative z-50 flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-sm border border-white/15 bg-[#080808]/60 text-white transition-colors hover:border-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED1C24] lg:hidden"
          >
            <motion.span
              animate={
                mobileOpen
                  ? { rotate: 45, y: 4 }
                  : { rotate: 0, y: 0 }
              }
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              className="block h-[2px] w-5 origin-center bg-white"
            />
            <motion.span
              animate={
                mobileOpen
                  ? { opacity: 0, scaleX: 0 }
                  : { opacity: 1, scaleX: 1 }
              }
              transition={{ duration: prefersReducedMotion ? 0 : 0.15 }}
              className="block h-[2px] w-5 bg-[#ED1C24]"
            />
            <motion.span
              animate={
                mobileOpen
                  ? { rotate: -45, y: -4 }
                  : { rotate: 0, y: 0 }
              }
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              className="block h-[2px] w-5 origin-center bg-white"
            />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#080808] px-6 pt-28 pb-10 lg:hidden"
          >
            <nav aria-label="Mobile Links" className="flex flex-col divide-y divide-white/10">
              {siteConfig.navLinks.map((link, index) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <motion.div
                    key={link.href}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.28,
                      delay: prefersReducedMotion ? 0 : 0.04 * index,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpenOnPath(null)}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "group flex items-center justify-between py-4 transition-colors",
                        isActive ? "text-[#ED1C24]" : "text-white hover:text-[#FF454B]"
                      )}
                    >
                      <span className="font-display text-4xl tracking-[0.03em] uppercase sm:text-5xl">
                        {link.label}
                      </span>
                      <ArrowUpRight
                        className="h-5 w-5 text-[#888888] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ED1C24]"
                        aria-hidden="true"
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div
              onClick={() => setOpenOnPath(null)}
              className="mt-10 space-y-6 border-t border-white/12 pt-8"
            >
              <BrandButton
                href="/contact"
                variant="primary"
                size="lg"
                className="w-full"
              >
                <span>Contact Us</span>
              </BrandButton>

              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#888888]">
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="hover:text-white"
                >
                  {siteConfig.contactEmail}
                </a>
                <span className="text-[#ED1C24]">An Independent Movement</span>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
