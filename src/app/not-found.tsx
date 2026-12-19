import { BrandButton } from "@/components/common/BrandButton";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-[#080808] px-4 py-24 text-center">
      <div className="max-w-lg space-y-6">
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#ED1C24]">
          404 // Off the Setlist
        </span>
        <h1 className="font-display text-5xl font-extrabold uppercase text-white sm:text-6xl">
          Room Not Found
        </h1>
        <p className="text-base text-[#A8A4A0]">
          This mehfil edition may have wrapped or moved to a secret address.
          Explore upcoming live sessions instead.
        </p>
        <div className="flex justify-center gap-4 pt-2">
          <BrandButton href="/events" variant="crimson">
            Explore Mehfils
          </BrandButton>
          <BrandButton href="/" variant="outline-dark">
            Return Home
          </BrandButton>
        </div>
      </div>
    </section>
  );
}
