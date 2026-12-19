"use client";

import * as React from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Mic2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { artistsService } from "@/services";
import {
  artistSubmissionSchema,
  type ArtistSubmissionFormValues,
} from "@/lib/validators";
import type { ArtistSubmissionResponse } from "@/types";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

interface ArtistSubmissionDialogProps {
  triggerLabel?: string;
  className?: string;
}

export function ArtistSubmissionDialog({
  triggerLabel = "Submit Your Live Act",
  className,
}: ArtistSubmissionDialogProps) {
  const [open, setOpen] = React.useState(false);
  const [submission, setSubmission] =
    React.useState<ArtistSubmissionResponse | null>(null);
  const [apiError, setApiError] = React.useState<string | null>(null);

  const form = useForm<ArtistSubmissionFormValues>({
    resolver: zodResolver(artistSubmissionSchema),
    defaultValues: {
      artistName: "",
      contactEmail: "",
      city: "mumbai",
      genre: "indie-folk",
      demoUrl: "",
      pitch: "",
    },
  });

  const watchedCity = useWatch({ control: form.control, name: "city" });
  const watchedGenre = useWatch({ control: form.control, name: "genre" });

  const cities = siteConfig.cities.filter((c) => c.code !== "all");
  const genres = siteConfig.genres.filter((g) => g.code !== "all");

  async function onSubmit(values: ArtistSubmissionFormValues) {
    setApiError(null);
    try {
      const res = await artistsService.submitArtistApplication(values);
      setSubmission(res.data);
    } catch (err) {
      setApiError(
        err instanceof Error
          ? err.message
          : "Could not submit your demo right now."
      );
    }
  }

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen && submission) {
      setSubmission(null);
      form.reset();
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <button
            type="button"
            className={cn(
              "inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-[#ED1C24] px-7 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#d1171e]",
              className
            )}
          />
        }
      >
        <Mic2 className="h-4 w-4" aria-hidden="true" />
        <span>{triggerLabel}</span>
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto border border-white/15 bg-[#121212] p-6 text-white sm:max-w-lg">
        {submission ? (
          <div className="space-y-5 py-2">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ED1C24]/15 text-[#ED1C24]">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#ED1C24]">
                  {submission.submissionId}
                </p>
                <h3 className="mt-1 font-display text-2xl font-extrabold text-white">
                  Demo Received
                </h3>
                <p className="mt-1 text-sm text-[#A8A4A0]">
                  {submission.message}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleOpenChange(false)}
              className="w-full rounded-full bg-white py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#080808]"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#ED1C24]">
                Artist Curatorial Panel
              </span>
              <DialogTitle className="font-display text-2xl font-extrabold text-white">
                Pitch a Mehfil Set
              </DialogTitle>
              <DialogDescription className="text-sm text-[#A8A4A0]">
                Send an unedited live rehearsal video or audio link. Artists
                retain 85% of net door revenue.
              </DialogDescription>
            </DialogHeader>

            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="mt-2 space-y-4"
              noValidate
            >
              <div className="grid gap-3.5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="artistName" className="text-xs text-[#F5F3F0]">
                    Artist / Collective Name
                  </Label>
                  <Input
                    id="artistName"
                    placeholder="Sana & The Wires"
                    className="border-white/15 bg-[#242424] text-white"
                    {...form.register("artistName")}
                  />
                  {form.formState.errors.artistName ? (
                    <p className="text-xs text-[#ED1C24]">
                      {form.formState.errors.artistName.message}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="contactEmail" className="text-xs text-[#F5F3F0]">
                    Booking Email
                  </Label>
                  <Input
                    id="contactEmail"
                    type="email"
                    placeholder="band@domain.com"
                    className="border-white/15 bg-[#242424] text-white"
                    {...form.register("contactEmail")}
                  />
                  {form.formState.errors.contactEmail ? (
                    <p className="text-xs text-[#ED1C24]">
                      {form.formState.errors.contactEmail.message}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs text-[#F5F3F0]">Home City</Label>
                  <Select
                    value={watchedCity}
                    onValueChange={(value) => {
                      if (value) {
                        form.setValue(
                          "city",
                          value as ArtistSubmissionFormValues["city"]
                        );
                      }
                    }}
                  >
                    <SelectTrigger className="w-full border-white/15 bg-[#242424] text-white">
                      <SelectValue placeholder="City" />
                    </SelectTrigger>
                    <SelectContent className="border-white/15 bg-[#181818] text-white">
                      {cities.map((c) => (
                        <SelectItem key={c.code} value={c.code}>
                          {c.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs text-[#F5F3F0]">Primary Sound</Label>
                  <Select
                    value={watchedGenre}
                    onValueChange={(value) => {
                      if (value) {
                        form.setValue(
                          "genre",
                          value as ArtistSubmissionFormValues["genre"]
                        );
                      }
                    }}
                  >
                    <SelectTrigger className="w-full border-white/15 bg-[#242424] text-white">
                      <SelectValue placeholder="Sound" />
                    </SelectTrigger>
                    <SelectContent className="border-white/15 bg-[#181818] text-white">
                      {genres.map((g) => (
                        <SelectItem key={g.code} value={g.code}>
                          {g.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="demoUrl" className="text-xs text-[#F5F3F0]">
                  Live Video / Audio Link
                </Label>
                <Input
                  id="demoUrl"
                  type="url"
                  placeholder="https://youtube.com/watch?v=..."
                  className="border-white/15 bg-[#242424] text-white"
                  {...form.register("demoUrl")}
                />
                {form.formState.errors.demoUrl ? (
                  <p className="text-xs text-[#ED1C24]">
                    {form.formState.errors.demoUrl.message}
                  </p>
                ) : null}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="pitch" className="text-xs text-[#F5F3F0]">
                  Live Instrumentation & Room Fit
                </Label>
                <Textarea
                  id="pitch"
                  rows={3}
                  placeholder="Describe your acoustic/electronic rig and ideal listening room format..."
                  className="border-white/15 bg-[#242424] text-white"
                  {...form.register("pitch")}
                />
                {form.formState.errors.pitch ? (
                  <p className="text-xs text-[#ED1C24]">
                    {form.formState.errors.pitch.message}
                  </p>
                ) : null}
              </div>

              {apiError ? (
                <p className="text-xs text-[#ED1C24]">{apiError}</p>
              ) : null}

              <button
                type="submit"
                disabled={form.formState.isSubmitting}
                className="w-full rounded-full bg-[#ED1C24] py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#d1171e] disabled:opacity-50"
              >
                {form.formState.isSubmitting ? "Submitting..." : "Send to Panel"}
              </button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
