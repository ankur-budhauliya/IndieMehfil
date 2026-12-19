"use client";

import * as React from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Mail, Send } from "lucide-react";
import {
  CONTACT_SUBJECTS,
  contactSchema,
  type ContactFormValues,
} from "@/lib/validators";
import {
  contactService,
  type ContactSubmissionResult,
} from "@/services";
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

interface ContactFormProps {
  initialSubject?: ContactFormValues["subject"];
}

export function ContactForm({ initialSubject = "general" }: ContactFormProps) {
  const [result, setResult] = React.useState<ContactSubmissionResult | null>(
    null
  );
  const [submitError, setSubmitError] = React.useState<string | null>(null);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: initialSubject,
      message: "",
    },
  });

  const watchedSubject = useWatch({
    control: form.control,
    name: "subject",
  });

  async function onSubmit(values: ContactFormValues) {
    setSubmitError(null);
    try {
      const response = await contactService.submitEnquiry(values);
      setResult(response.data);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Unable to process your enquiry right now."
      );
    }
  }

  if (result) {
    const subjectLabel =
      CONTACT_SUBJECTS.find((s) => s.value === result.payload.subject)?.label ??
      result.payload.subject;

    return (
      <div className="space-y-6 rounded-sm border border-[#ED1C24]/50 bg-[#242424] p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#ED1C24]/15 text-[#ED1C24]">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#ED1C24]">
              {result.referenceId} · Demo Submission State
            </span>
            <h3 className="font-display text-3xl text-white uppercase">
              Enquiry Preview Ready
            </h3>
            <p className="text-sm leading-relaxed text-[#F5F3F0]/85">
              {result.notice}
            </p>
          </div>
        </div>

        <div className="space-y-2.5 rounded-sm border border-white/12 bg-[#080808] p-4 font-mono text-xs">
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-2">
            <span className="text-[#888888]">NAME</span>
            <span className="text-white">{result.payload.name}</span>
          </div>
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-2">
            <span className="text-[#888888]">EMAIL</span>
            <span className="text-white">{result.payload.email}</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-[#888888]">SUBJECT</span>
            <span className="text-[#ED1C24]">{subjectLabel}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setResult(null);
            form.reset({
              name: "",
              email: "",
              subject: result.payload.subject,
              message: "",
            });
          }}
          className="inline-flex h-11 items-center justify-center rounded-sm border border-white/25 px-6 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-white hover:bg-white/5"
        >
          Send Another Demo Enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-5 rounded-sm border border-white/12 bg-[#242424] p-6 sm:p-8"
      noValidate
    >
      <div className="flex items-center justify-between border-b border-white/12 pb-4">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#ED1C24]">
            Direct Message
          </span>
          <h2 className="mt-1 font-display text-3xl text-white uppercase">
            Write To Us
          </h2>
        </div>
        <Mail className="h-5 w-5 text-[#888888]" aria-hidden="true" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="contact-name" className="text-xs text-[#F5F3F0]">
            Name
          </Label>
          <Input
            id="contact-name"
            placeholder="Your full name"
            className="h-11 border-white/15 bg-[#080808] text-white placeholder:text-[#888888] focus-visible:border-[#ED1C24]"
            {...form.register("name")}
          />
          {form.formState.errors.name ? (
            <p className="text-xs text-[#FF454B]">
              {form.formState.errors.name.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="contact-email" className="text-xs text-[#F5F3F0]">
            Email
          </Label>
          <Input
            id="contact-email"
            type="email"
            placeholder="you@domain.com"
            className="h-11 border-white/15 bg-[#080808] text-white placeholder:text-[#888888] focus-visible:border-[#ED1C24]"
            {...form.register("email")}
          />
          {form.formState.errors.email ? (
            <p className="text-xs text-[#FF454B]">
              {form.formState.errors.email.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="contact-subject" className="text-xs text-[#F5F3F0]">
          Subject
        </Label>
        <Select
          value={watchedSubject}
          onValueChange={(value) => {
            if (value) {
              form.setValue("subject", value as ContactFormValues["subject"]);
            }
          }}
        >
          <SelectTrigger
            id="contact-subject"
            aria-label="Enquiry subject"
            className="h-11 w-full border-white/15 bg-[#080808] text-white"
          >
            <SelectValue placeholder="Choose enquiry type" />
          </SelectTrigger>
          <SelectContent className="border-white/15 bg-[#141414] text-white">
            {CONTACT_SUBJECTS.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="contact-message" className="text-xs text-[#F5F3F0]">
          Message
        </Label>
        <Textarea
          id="contact-message"
          rows={5}
          placeholder="Tell us about your music, venue, event idea, or collaboration..."
          className="border-white/15 bg-[#080808] text-white placeholder:text-[#888888] focus-visible:border-[#ED1C24]"
          {...form.register("message")}
        />
        {form.formState.errors.message ? (
          <p className="text-xs text-[#FF454B]">
            {form.formState.errors.message.message}
          </p>
        ) : null}
      </div>

      {submitError ? (
        <p className="text-xs text-[#FF454B]">{submitError}</p>
      ) : null}

      <div className="flex flex-col gap-3 border-t border-white/12 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#888888]">
          Frontend Demo Mode · Backend Email Pending
        </p>

        <button
          type="submit"
          disabled={form.formState.isSubmitting}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-[#ED1C24] px-7 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#FF454B] disabled:opacity-50"
        >
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {form.formState.isSubmitting ? "Validating..." : "Submit Enquiry"}
          </span>
        </button>
      </div>
    </form>
  );
}
