import { Suspense } from "react";
import type { Metadata } from "next";
import type { CityCode } from "@/types";
import { siteConfig } from "@/config/site";
import { eventsService } from "@/services";
import { SectionHeader } from "@/components/common/SectionHeader";
import { EventsCatalog } from "@/components/events/EventsCatalog";

export const metadata: Metadata = {
  title: "Upcoming Mehfils & Listening Sessions",
  description:
    "Discover and book intimate independent live music sessions across Mumbai, New Delhi, Bengaluru, Jaipur, and Pune.",
};

const validCities = new Set(siteConfig.cities.map((c) => c.code));

async function EventsContent({
  searchParams,
}: {
  searchParams: Promise<{ city?: string }>;
}) {
  const resolved = await searchParams;
  const cityParam = resolved.city as CityCode | undefined;
  const initialCity: CityCode =
    cityParam && validCities.has(cityParam) ? cityParam : "all";

  const res = await eventsService.getEvents({ pageSize: 24 });

  return <EventsCatalog initialEvents={res.items} initialCity={initialCity} />;
}

export default function EventsPage({
  searchParams,
}: {
  searchParams: Promise<{ city?: string }>;
}) {
  return (
    <section className="bg-[#080808] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Live Calendar"
          title="Upcoming Mehfils"
          description="Filter by city chapter or sonic texture. Every venue capacity is capped to protect room acoustics."
          theme="dark"
          className="mb-12"
        />

        <Suspense
          fallback={
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-[430px] animate-pulse rounded-2xl border border-white/10 bg-[#242424]"
                />
              ))}
            </div>
          }
        >
          <EventsContent searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  );
}
