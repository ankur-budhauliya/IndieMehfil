import Image from "next/image";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { TravelPageData } from "@/types";
import { BrandButton } from "@/components/common/BrandButton";

interface TravelFinalCtaProps {
  cta: TravelPageData["finalCta"];
}

export function TravelFinalCta({ cta }: TravelFinalCtaProps) {
  return (
    <section
      aria-labelledby="travel-final-cta-heading"
      className="relative overflow-hidden border-t border-white/12 bg-[#080808] py-24 sm:py-32"
    >
      {/* Atmospheric Mountain Campsite Backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src={cta.backgroundImage.src}
          alt={cta.backgroundImage.alt}
          fill
          sizes="100vw"
          style={{
            objectPosition: cta.backgroundImage.objectPosition ?? "50% 50%",
          }}
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808] via-[#17252C]/55 to-[#080808]" />
      </div>

      <div className="container-editorial relative z-10">
        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-[1px] w-6 bg-[#D6A64B]" aria-hidden="true" />
            <span className="label-eyebrow text-[#D6A64B]">
              IndieMehfil Travel Projects
            </span>
            <span className="h-[1px] w-6 bg-[#D6A64B]" aria-hidden="true" />
          </div>

          <h2
            id="travel-final-cta-heading"
            className="font-display text-5xl leading-[0.94] tracking-[0.02em] text-white uppercase sm:text-7xl"
          >
            The Next Great Story Could Be{" "}
            <span className="text-[#ED1C24]">Yours.</span>
          </h2>

          <p className="font-editorial text-xl italic text-[#E8DFD0] sm:text-2xl">
            {cta.supportingText}
          </p>

          <div className="flex flex-col items-center justify-center gap-4 pt-3 sm:flex-row sm:flex-wrap">
            <BrandButton
              href="/contact?subject=travel-projects"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
            >
              <span>{cta.primaryCtaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </BrandButton>

            <BrandButton
              href="/contact"
              variant="outline-dark"
              size="lg"
              className="w-full border-[#E8DFD0]/35 text-[#E8DFD0] hover:border-[#D6A64B] hover:text-white sm:w-auto"
            >
              <span>{cta.secondaryCtaLabel}</span>
            </BrandButton>
          </div>

          {/* Official Direct Contact Strip */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-white/15 pt-8 text-sm text-[#E8DFD0]/85">
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-[#D6A64B]"
            >
              <Mail className="h-4 w-4 text-[#ED1C24]" aria-hidden="true" />
              <span>{siteConfig.contactEmail}</span>
            </a>

            <a
              href={siteConfig.contactPhoneHref}
              className="inline-flex items-center gap-2 transition-colors hover:text-[#D6A64B]"
            >
              <Phone className="h-4 w-4 text-[#ED1C24]" aria-hidden="true" />
              <span>{siteConfig.contactPhone}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
