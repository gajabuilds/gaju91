"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ContactFormData } from "@/lib/types/contact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const EMAIL = "gajanand742@gmail.com";

const timelines = ["As soon as possible", "Within a month", "1 to 3 months", "Just exploring"];

function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between mb-2">
        <span className="text-sm font-medium">{label}</span>
        {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
      </span>
      {children}
      {error && <span className="block text-sm text-destructive mt-1.5">{error}</span>}
    </label>
  );
}

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ContactFormData>({ defaultValues: { timeline: timelines[1] } });
  const timeline = watch("timeline");

  const onSubmit = async (data: ContactFormData) => {
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, _subject: `New brief from ${data.name}` }),
      });
      if (!response.ok) throw new Error("Failed to send");
      reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="py-10 text-center">
        <CheckCircle2 className="h-10 w-10 mx-auto text-green-500 mb-4" />
        <h2 className="text-2xl font-semibold tracking-[-0.01em] mb-2">Brief received</h2>
        <p className="text-muted-foreground max-w-sm mx-auto leading-relaxed">
          Thank you. You&apos;ll get a reply with a one-page plan within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="text-sm text-muted-foreground hover:text-foreground underline underline-offset-4 mt-6"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field label="Name" error={errors.name?.message}>
          <Input className="h-11" autoComplete="name" {...register("name", { required: "Please add your name" })} />
        </Field>
        <Field label="Work email" error={errors.email?.message}>
          <Input
            type="email"
            className="h-11"
            autoComplete="email"
            {...register("email", {
              required: "Please add your email",
              pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "That email doesn't look right" },
            })}
          />
        </Field>
      </div>

      <Field label="Company" hint="Optional">
        <Input className="h-11" autoComplete="organization" {...register("company")} />
      </Field>

      <Field label="What do you want to build?" error={errors.message?.message}>
        <Textarea
          className="min-h-[160px] leading-relaxed"
          placeholder={"The problem: …\nWho it's for: …\nWhat good looks like: …"}
          {...register("message", { required: "Tell me a little about the problem" })}
        />
      </Field>

      <fieldset>
        <legend className="text-sm font-medium mb-2">When do you need it?</legend>
        <div className="flex flex-wrap gap-2">
          {timelines.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setValue("timeline", option)}
              aria-pressed={timeline === option}
              className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                timeline === option
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/40"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </fieldset>

      <input type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" {...register("_gotcha")} />

      {status === "error" && (
        <p className="text-sm text-destructive">
          Something went wrong sending this. Please email me at{" "}
          <a href={`mailto:${EMAIL}`} className="underline underline-offset-4">
            {EMAIL}
          </a>
          .
        </p>
      )}

      <Button type="submit" size="lg" className="w-full sm:w-auto gap-2 text-base" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send the Brief"}
        {status !== "sending" && <ArrowRight className="h-4 w-4" />}
      </Button>
    </form>
  );
}
