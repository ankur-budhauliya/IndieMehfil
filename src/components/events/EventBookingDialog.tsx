"use client";

import * as React from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Minus, Plus, Ticket } from "lucide-react";
import type { BookingConfirmation, Event } from "@/types";
import { eventsService } from "@/services";
import { bookingSchema, type BookingFormValues } from "@/lib/validators";
import { formatEventDate, formatInr } from "@/lib/formatters";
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
import { cn } from "@/lib/utils";

interface EventBookingDialogProps {
  event: Event;
  defaultTierId?: string;
  triggerLabel?: string;
  className?: string;
}

export function EventBookingDialog({
  event,
  defaultTierId,
  triggerLabel = "Reserve Mehfil Pass",
  className,
}: EventBookingDialogProps) {
  const [open, setOpen] = React.useState(false);
  const [confirmation, setConfirmation] =
    React.useState<BookingConfirmation | null>(null);
  const [apiError, setApiError] = React.useState<string | null>(null);

  const firstTierId = defaultTierId ?? event.ticketTiers[0]?.id ?? "";

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      tierId: firstTierId,
      quantity: 1,
      attendeeName: "",
      attendeeEmail: "",
      attendeePhone: "",
      specialNotes: "",
    },
  });

  const selectedTierId = useWatch({ control: form.control, name: "tierId" });
  const quantity = useWatch({ control: form.control, name: "quantity" });

  const activeTier =
    event.ticketTiers.find((t) => t.id === selectedTierId) ??
    event.ticketTiers[0];

  const maxQuantity = activeTier
    ? Math.min(activeTier.maxPerOrder, Math.max(1, activeTier.availableSeats))
    : 4;

  const totalAmount = activeTier ? activeTier.priceInr * quantity : 0;

  async function onSubmit(values: BookingFormValues) {
    setApiError(null);
    try {
      const response = await eventsService.createBooking({
        eventId: event.id,
        eventSlug: event.slug,
        tierId: values.tierId,
        quantity: values.quantity,
        attendeeName: values.attendeeName,
        attendeeEmail: values.attendeeEmail,
        attendeePhone: values.attendeePhone,
        specialNotes: values.specialNotes,
      });
      setConfirmation(response.data);
    } catch (err) {
      setApiError(
        err instanceof Error
          ? err.message
          : "Unable to complete reservation right now."
      );
    }
  }

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) {
      setApiError(null);
      if (confirmation) {
        setConfirmation(null);
        form.reset({
          tierId: firstTierId,
          quantity: 1,
          attendeeName: "",
          attendeeEmail: "",
          attendeePhone: "",
          specialNotes: "",
        });
      }
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <button
            type="button"
            disabled={event.status === "sold-out" || event.seatsRemaining <= 0}
            className={cn(
              "inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-[#ED1C24] px-7 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all hover:bg-[#d1171e] disabled:cursor-not-allowed disabled:opacity-50",
              className
            )}
          />
        }
      >
        <Ticket className="h-4 w-4" aria-hidden="true" />
        <span>
          {event.status === "sold-out" ? "Mehfil Sold Out" : triggerLabel}
        </span>
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto border border-white/15 bg-[#121212] p-6 text-white sm:max-w-lg">
        {confirmation ? (
          <div className="space-y-6 py-2">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ED1C24]/15 text-[#ED1C24]">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#ED1C24]">
                  Pass Confirmed
                </p>
                <h3 className="mt-1 font-display text-2xl font-extrabold text-white">
                  See you at the Mehfil
                </h3>
                <p className="mt-1 text-sm text-[#A8A4A0]">
                  Your e-pass & entry pin have been prepared for{" "}
                  <span className="text-white">{confirmation.attendeeEmail}</span>.
                </p>
              </div>
            </div>

            <div className="space-y-3 rounded-xl border border-white/10 bg-[#242424] p-4 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <span className="text-[#A8A4A0]">BOOKING REF</span>
                <span className="font-bold text-[#ED1C24]">
                  {confirmation.bookingReference}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#A8A4A0]">EDITION</span>
                <span className="text-right text-white">
                  {confirmation.eventTitle}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#A8A4A0]">PASS TIER</span>
                <span className="text-white">
                  {confirmation.tierName} × {confirmation.quantity}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-sm">
                <span className="text-[#A8A4A0]">TOTAL</span>
                <span className="font-display font-extrabold text-white">
                  {formatInr(confirmation.totalAmountInr)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleOpenChange(false)}
              className="w-full rounded-full bg-white py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#080808] transition-colors hover:bg-[#F5F3F0]"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#ED1C24]">
                {event.cityLabel} · {formatEventDate(event.dateIso)}
              </span>
              <DialogTitle className="font-display text-2xl font-extrabold text-white">
                {event.title}
              </DialogTitle>
              <DialogDescription className="text-sm text-[#A8A4A0]">
                {event.venue.name} ({event.venue.neighborhood}). Doors open{" "}
                {event.doorsOpen}.
              </DialogDescription>
            </DialogHeader>

            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="mt-2 space-y-5"
              noValidate
            >
              <div className="space-y-2.5">
                <Label className="font-mono text-xs uppercase tracking-[0.14em] text-[#A8A4A0]">
                  Select Pass Tier
                </Label>
                <div className="space-y-2">
                  {event.ticketTiers.map((tier) => {
                    const selected = tier.id === selectedTierId;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => {
                          form.setValue("tierId", tier.id);
                          const nextMax = Math.min(
                            tier.maxPerOrder,
                            Math.max(1, tier.availableSeats)
                          );
                          if (quantity > nextMax) {
                            form.setValue("quantity", nextMax);
                          }
                        }}
                        className={cn(
                          "flex w-full items-start justify-between rounded-xl border p-3.5 text-left transition-colors",
                          selected
                            ? "border-[#ED1C24] bg-[#ED1C24]/10"
                            : "border-white/10 bg-[#242424] hover:border-white/25"
                        )}
                      >
                        <div className="pr-3">
                          <p className="font-semibold text-white">
                            {tier.name}
                          </p>
                          <p className="mt-0.5 text-xs text-[#A8A4A0]">
                            {tier.description}
                          </p>
                          <p className="mt-1.5 font-mono text-[11px] text-[#ED1C24]">
                            {tier.availableSeats} seats left
                          </p>
                        </div>
                        <span className="font-display text-base font-extrabold text-white">
                          {formatInr(tier.priceInr)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#242424] px-4 py-3">
                <div>
                  <span className="block font-mono text-xs uppercase tracking-[0.14em] text-white">
                    Number of Passes
                  </span>
                  <span className="text-xs text-[#A8A4A0]">
                    Max {maxQuantity} per reservation
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    aria-label="Decrease pass quantity"
                    onClick={() =>
                      form.setValue("quantity", Math.max(1, quantity - 1))
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white hover:border-[#ED1C24]"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-5 text-center font-mono text-sm font-bold">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase pass quantity"
                    onClick={() =>
                      form.setValue(
                        "quantity",
                        Math.min(maxQuantity, quantity + 1)
                      )
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white hover:border-[#ED1C24]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="attendeeName" className="text-xs text-[#F5F3F0]">
                    Full Name
                  </Label>
                  <Input
                    id="attendeeName"
                    placeholder="Ananya Sharma"
                    className="border-white/15 bg-[#242424] text-white"
                    {...form.register("attendeeName")}
                  />
                  {form.formState.errors.attendeeName ? (
                    <p className="text-xs text-[#ED1C24]">
                      {form.formState.errors.attendeeName.message}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="attendeeEmail" className="text-xs text-[#F5F3F0]">
                    Email for E-Pass
                  </Label>
                  <Input
                    id="attendeeEmail"
                    type="email"
                    placeholder="ananya@email.com"
                    className="border-white/15 bg-[#242424] text-white"
                    {...form.register("attendeeEmail")}
                  />
                  {form.formState.errors.attendeeEmail ? (
                    <p className="text-xs text-[#ED1C24]">
                      {form.formState.errors.attendeeEmail.message}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="attendeePhone" className="text-xs text-[#F5F3F0]">
                    WhatsApp / Phone
                  </Label>
                  <Input
                    id="attendeePhone"
                    type="tel"
                    placeholder="+91 98200 12345"
                    className="border-white/15 bg-[#242424] text-white"
                    {...form.register("attendeePhone")}
                  />
                  {form.formState.errors.attendeePhone ? (
                    <p className="text-xs text-[#ED1C24]">
                      {form.formState.errors.attendeePhone.message}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="specialNotes" className="text-xs text-[#F5F3F0]">
                    Accessibility or Seating Note (Optional)
                  </Label>
                  <Textarea
                    id="specialNotes"
                    rows={2}
                    placeholder="Prefer chair over floor cushion, arriving with companion..."
                    className="border-white/15 bg-[#242424] text-white"
                    {...form.register("specialNotes")}
                  />
                </div>
              </div>

              {apiError ? (
                <p className="rounded-lg border border-[#ED1C24]/40 bg-[#ED1C24]/10 px-3 py-2 text-xs text-[#ED1C24]">
                  {apiError}
                </p>
              ) : null}

              <div className="flex items-center justify-between border-t border-white/10 pt-4">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#A8A4A0]">
                    Total Reservation
                  </span>
                  <span className="font-display text-2xl font-extrabold text-white">
                    {formatInr(totalAmount)}
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={form.formState.isSubmitting}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#ED1C24] px-6 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#d1171e] disabled:opacity-50"
                >
                  {form.formState.isSubmitting
                    ? "Confirming..."
                    : "Confirm Pass"}
                </button>
              </div>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
