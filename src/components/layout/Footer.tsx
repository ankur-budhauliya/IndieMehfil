"use client";

import * as React from "react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/common/BrandLogo";
import { newsletterService } from "@/services";
import {
  newsletterSchema,
  type NewsletterFormValues,
} from "@/lib/validators";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function Footer() {
  const [submittedMessage, setSubmittedMessage] = React.useState<string | null>(
    null
  );
  const [submitError, setSubmitError] = React.useState<string | null>(null);

  const form = useForm<NewsletterFormValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: {
      email: "",
      preferredCity: "mumbai",
    },
  });

  const preferredCity = useWatch({
    control: form.control,
    name: "preferredCity",
  });

  async function onSubmit(values: NewsletterFormValues) {
    setSubmitError(null);
    try {
      const response = await newsletterService.subscribe(values);
      setSubmittedMessage(response.data.message);
      form.reset({ email: "", preferredCity: values.preferredCity });
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Could not join the dispatch right now."
      );
    }
  }

  return (
    <footer className="border-t border-white/10 bg-[#080808] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <BrandLogo size="lg" />
            <p className="max-w-md text-sm leading-relaxed text-[#888888]">
              Curating intimate listening rooms, candlelit heritage courtyards,
              and hardware-first underground music showcases across India.
              Built for listeners who show up for the silence between notes.
            </p>
            <div className="flex flex-wrap gap-3 font-mono text-xs uppercase tracking-[0.14em] text-[#A8A4A0]">
              <span>Mumbai</span>
              <span className="text-[#ED1C24]">•</span>
              <span>New Delhi</span>
              <span className="text-[#ED1C24]">•</span>
              <span>Bengaluru</span>
              <span className="text-[#ED1C24]">•</span>
              <span>Jaipur</span>
              <span className="text-[#ED1C24]">•</span>
              <span>Pune</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-3">
            <div className="space-y-4">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#ED1C24]">
                Platform
              </h3>
              <ul className="space-y-2.5 text-sm text-[#A8A4A0]">
                {siteConfig.navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#ED1C24]">
                For Artists
              </h3>
              <ul className="space-y-2.5 text-sm text-[#A8A4A0]">
                <li>
                  <Link
                    href="/artists#submit-act"
                    className="transition-colors hover:text-white"
                  >
                    Submit Your Act
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="transition-colors hover:text-white"
                  >
                    85% Artist Payouts
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about#host-room"
                    className="transition-colors hover:text-white"
                  >
                    Host a Listening Room
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="transition-colors hover:text-white"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#ED1C24]">
              Secret Address Dispatch
            </h3>
            <p className="text-sm text-[#A8A4A0]">
              Get 24-hour early access to 80-seat rooms and unreleased cassette
              sessions. Zero spam.
            </p>

            {submittedMessage ? (
              <div className="flex items-start gap-3 rounded-xl border border-[#ED1C24]/40 bg-[#242424] p-4 text-sm text-white">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#ED1C24]" />
                <div>
                  <p className="font-semibold">You are on the list.</p>
                  <p className="mt-0.5 text-xs text-[#A8A4A0]">
                    {submittedMessage}
                  </p>
                </div>
              </div>
            ) : (
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-3"
                noValidate
              >
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Input
                    type="email"
                    placeholder="you@domain.com"
                    aria-label="Email address for newsletter"
                    className="h-11 border-white/15 bg-[#242424] text-white placeholder:text-[#A8A4A0] focus-visible:border-[#ED1C24]"
                    {...form.register("email")}
                  />
                  <Select
                    value={preferredCity}
                    onValueChange={(value) => {
                      if (value) {
                        form.setValue(
                          "preferredCity",
                          value as NewsletterFormValues["preferredCity"]
                        );
                      }
                    }}
                  >
                    <SelectTrigger
                      aria-label="Preferred city"
                      className="h-11 w-full border-white/15 bg-[#242424] text-white sm:w-36"
                    >
                      <SelectValue placeholder="City" />
                    </SelectTrigger>
                    <SelectContent className="border-white/15 bg-[#181818] text-white">
                      {siteConfig.cities.map((city) => (
                        <SelectItem key={city.code} value={city.code}>
                          {city.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {form.formState.errors.email ? (
                  <p className="text-xs text-[#ED1C24]">
                    {form.formState.errors.email.message}
                  </p>
                ) : null}

                {submitError ? (
                  <p className="text-xs text-[#ED1C24]">{submitError}</p>
                ) : null}

                <button
                  type="submit"
                  disabled={form.formState.isSubmitting}
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-[#ED1C24] px-5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#d1171e] disabled:opacity-50"
                >
                  <span>
                    {form.formState.isSubmitting
                      ? "Joining..."
                      : "Join Early Dispatch"}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#A8A4A0] sm:flex-row sm:items-center">
          <p>
            © 2026 IndieMehfil Collective. Independent stages across India.
          </p>
          <p className="font-mono uppercase tracking-[0.14em]">
            Curated Sound // Zero Bar Chatter
          </p>
        </div>
      </div>
    </footer>
  );
}
