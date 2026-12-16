"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CalendarDays, CheckCircle2, Clock, Globe2, Loader2, Mail, MessageCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Reveal } from "@/components/ui/reveal";
import { ApiError, createLead } from "@/lib/api";
import { siteConfig } from "@/lib/seo";
import { services, type ServiceKey } from "@/lib/site-data";
import { cn } from "@/lib/utils";

// Mirrors backend/app/Http/Requests/StoreLeadRequest.php — keep both in sync.
const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Please enter a valid email"),
  company: z.string().trim().max(120).optional(),
  service: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().trim().min(20, "Tell us a little more (20+ characters)").max(5000),
  website: z.string().optional(), // honeypot
});

type FormValues = z.infer<typeof schema>;

const BUDGETS = ["Under $10k", "$10k – $25k", "$25k – $75k", "$75k+"];

const inputCls =
  "w-full rounded-xl border border-paper-line bg-white px-4 py-3 text-night placeholder:text-night-muted/60 outline-none transition focus:border-brand-red focus:ring-4 focus:ring-brand-red/10";

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-night">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-sm text-red-600">{error}</span>}
    </label>
  );
}

/** Contact form. Pass `defaultService` to preselect a service (used on service pages). */
export function Contact({ defaultService }: { defaultService?: ServiceKey }) {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { service: defaultService ?? "" },
  });

  const onSubmit = async (values: FormValues) => {
    try {
      await createLead(values);
      setSent(true);
    } catch (err) {
      if (err instanceof ApiError && err.status === 422) {
        // Show the backend's field errors next to the matching inputs.
        for (const [field, messages] of Object.entries(err.errors)) {
          setError(field as keyof FormValues, { message: messages[0] });
        }
        return;
      }
      setError("root", {
        message: "We couldn't send your message. Please email muddasirbalouch89@gmail.com instead.",
      });
    }
  };

  return (
    <section id="contact" className="bg-white py-28">
      <div className="mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-[1fr_1.2fr] [&>*]:min-w-0">
        <Reveal>
          <p className="font-semibold text-brand-red">Start a project</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-night sm:text-5xl">
            Tell us what you&apos;re building.
          </h2>
          <p className="mt-5 text-lg text-night-muted">
            Share a few details and a senior engineer — not a salesperson — will reply
            within one business day with next steps and a rough estimate.
          </p>
          <ul className="mt-10 space-y-5 text-night">
            <li className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-brand-red" /> Reply within 24 hours, Monday–Friday
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-brand-red" />
              <a href="mailto:muddasirbalouch89@gmail.com" className="hover:underline">
                muddasirbalouch89@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Globe2 className="h-5 w-5 text-brand-red" /> Remote-first · working with clients worldwide
            </li>
          </ul>

          {(siteConfig.bookingUrl || siteConfig.whatsapp) && (
            <div className="mt-10 flex flex-wrap gap-3">
              {siteConfig.bookingUrl && (
                <a
                  href={siteConfig.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full bg-night px-5 py-3 font-semibold text-white transition-colors hover:bg-night/85"
                >
                  <CalendarDays className="h-4 w-4" /> Book a discovery call
                </a>
              )}
              {siteConfig.whatsapp && (
                <a
                  href={`https://wa.me/${siteConfig.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full border border-paper-line px-5 py-3 font-semibold text-night transition-colors hover:border-night"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600" /> Chat on WhatsApp
                </a>
              )}
            </div>
          )}
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative rounded-2xl border border-paper-line bg-paper-soft p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-[420px] flex-col items-center justify-center text-center"
                >
                  <CheckCircle2 className="h-14 w-14 text-emerald-500" />
                  <h3 className="mt-5 font-display text-2xl font-semibold text-night">Message received</h3>
                  <p className="mt-2 max-w-sm text-night-muted">
                    Thanks for reaching out. We&apos;ve sent a confirmation to your inbox and will be in
                    touch within one business day.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="space-y-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Your name" error={errors.name?.message}>
                      <input {...register("name")} autoComplete="name" className={inputCls} placeholder="Jane Smith" />
                    </Field>
                    <Field label="Work email" error={errors.email?.message}>
                      <input
                        {...register("email")}
                        type="email"
                        autoComplete="email"
                        className={inputCls}
                        placeholder="jane@company.com"
                      />
                    </Field>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Company (optional)" error={errors.company?.message}>
                      <input {...register("company")} autoComplete="organization" className={inputCls} placeholder="Acme Inc." />
                    </Field>
                    <Field label="What do you need?" error={errors.service?.message}>
                      <select {...register("service")} className={inputCls}>
                        <option value="">Choose a service</option>
                        {services.map((s) => (
                          <option key={s.key} value={s.key}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <fieldset>
                    <legend className="mb-1.5 text-sm font-medium text-night">Budget</legend>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {BUDGETS.map((b) => (
                        <label key={b} className="cursor-pointer">
                          <input {...register("budget")} type="radio" value={b} className="peer sr-only" />
                          <span
                            className={cn(
                              "block rounded-xl border border-paper-line bg-white px-3 py-2.5 text-center text-sm text-night-muted transition",
                              "peer-checked:border-brand-red peer-checked:bg-brand-red/5 peer-checked:text-night",
                              "peer-focus-visible:ring-4 peer-focus-visible:ring-brand-red/10"
                            )}
                          >
                            {b}
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <Field label="Project details" error={errors.message?.message}>
                    <textarea
                      {...register("message")}
                      rows={5}
                      className={cn(inputCls, "resize-none")}
                      placeholder="What are you building, who is it for, and when do you need it?"
                    />
                  </Field>

                  {/* Honeypot: hidden from people, but spam bots fill it in. */}
                  <input
                    {...register("website")}
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden
                    className="absolute -left-[9999px] h-0 w-0 opacity-0"
                  />

                  {errors.root &&<p className="text-sm text-red-600">{errors.root.message}</p>}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group flex w-full items-center justify-center gap-2 rounded-full bg-night px-6 py-3.5 font-semibold text-white transition hover:bg-night/85 disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                      </>
                    ) : (
                      <>
                        Send message
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </>
                    )}
                  </button>
                  <p className="text-center text-xs text-night-muted">
                    By sending this form you agree to our{" "}
                    <Link href="/privacy" className="font-medium text-night underline-offset-2 hover:underline">
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
