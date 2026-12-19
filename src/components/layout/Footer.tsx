"use client";

import * as React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { newsletterService } from "@/services";
import {
  newsletterSchema,
  type NewsletterFormValues,
} from "@/lib/validators";
import { BrandLogo } from "@/components/common/BrandLogo";
import { Input } from "@/components/ui/input";

export function Footer() {
  const [submittedMessage, setSubmittedMessage] = React.useState<string | null>(
    null
  );
  const [submitError, setSubmitError] = React.useState<string | null>(null);

  const form = useForm<NewsletterFormValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(values: NewsletterFormValues) {
    setSubmitError(null);
    try {
      const response = await newsletterService.subscribe(values);
      setSubmittedMessage(response.data.message);
      form.reset({ email: "" });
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
              An independent music platform organizing intimate live musical
              sessions, artist showcases, and meaningful gatherings where
              artists and listeners share the same room.
            </p>
            <div className="space-y-2 text-sm text-[#F5F3F0]">
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="flex w-fit items-center gap-2.5 transition-colors hover:text-[#ED1C24]"
              >
                <Mail className="h-4 w-4 text-[#ED1C24]" aria-hidden="true" />
                <span>{siteConfig.contactEmail}</span>
              </a>
              <a
                href={siteConfig.contactPhoneHref}
                className="flex w-fit items-center gap-2.5 transition-colors hover:text-[#ED1C24]"
              >
                <Phone className="h-4 w-4 text-[#ED1C24]" aria-hidden="true" />
                <span>{siteConfig.contactPhone}</span>
              </a>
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
                Connect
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
                    href="/contact?subject=venue-partnership"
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
              Updates Dispatch
            </h3>
            <p className="text-sm text-[#A8A4A0]">
              Hear first when our next monthly mehfil session is announced.
            </p>

            {submittedMessage ? (
              <div className="flex items-start gap-3 rounded-sm border border-[#ED1C24]/40 bg-[#242424] p-4 text-sm text-white">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#ED1C24]" />
                <div>
                  <p className="font-semibold">Signup Preview Ready</p>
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
                <Input
                  type="email"
                  placeholder="you@domain.com"
                  aria-label="Email address for updates"
                  className="h-11 border-white/15 bg-[#242424] text-white placeholder:text-[#A8A4A0] focus-visible:border-[#ED1C24]"
                  {...form.register("email")}
                />

                {form.formState.errors.email ? (
                  <p className="text-xs text-[#FF454B]">
                    {form.formState.errors.email.message}
                  </p>
                ) : null}

                {submitError ? (
                  <p className="text-xs text-[#FF454B]">{submitError}</p>
                ) : null}

                <button
                  type="submit"
                  disabled={form.formState.isSubmitting}
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-sm bg-[#ED1C24] px-5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#FF454B] disabled:opacity-50"
                >
                  <span>
                    {form.formState.isSubmitting
                      ? "Joining..."
                      : "Join Dispatch"}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#A8A4A0] sm:flex-row sm:items-center">
          <p>© 2026 IndieMehfil. All rights reserved.</p>
          <p className="font-mono uppercase tracking-[0.14em]">
            Where Music Finds Its People
          </p>
        </div>
      </div>
    </footer>
  );
}
