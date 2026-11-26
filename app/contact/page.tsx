"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check, Loader2 } from "lucide-react";

// ─── Validation Schema ────────────────────────────────────────────────────────

const schema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  postcode: z.string().min(2, "Please enter your postcode").max(10),
  propertyType: z.enum(["house", "flat", "apartment", "bungalow", "other"], {
    error: "Please select a property type",
  }),
  serviceRequired: z.enum(["regular", "deep", "tenancy", "oneoff"], {
    error: "Please select a service",
  }),
  bedrooms: z.enum(["studio", "1", "2", "3", "4", "5plus"], {
    error: "Please select bedroom count",
  }),
  preferredDate: z.string().optional(),
  additionalInfo: z.string().optional(),
  privacyConsent: z.literal(true, {
    error: "You must acknowledge the privacy notice",
  }),
});

type FormValues = z.infer<typeof schema>;

// ─── Shared input class helper ─────────────────────────────────────────────────

const inputBase =
  "w-full font-sans text-sm rounded-sm outline-none transition-colors duration-200 " +
  "bg-[#1B1C19] border border-[#34352F] text-[#F5F1E9] " +
  "focus:border-[#C6AC83] placeholder:text-[#A8A59D]/50";
const inputPadding = "px-4 py-3";

// ─── Page Component ───────────────────────────────────────────────────────────

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (_data: FormValues) => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <div className="bg-[#111210] text-[#F5F1E9]">
      {/* ── Hero ── */}
      <section
        className="pt-40 pb-16"
        style={{ background: "#1B1C19" }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <p
            className="font-sans text-xs tracking-[0.25em] uppercase mb-5"
            style={{ color: "#C6AC83" }}
          >
            Get in Touch
          </p>
          <h1
            className="font-serif leading-[1.1] mb-6"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              color: "#F5F1E9",
            }}
          >
            Tell Us About Your Home.
          </h1>
          <p
            className="font-sans text-base md:text-lg max-w-2xl leading-relaxed mb-5"
            style={{ color: "#A8A59D" }}
          >
            Share a few details about your space and the cleaning support
            you&apos;re looking for. We&apos;ll use your enquiry to prepare a
            tailored quotation.
          </p>
          <p className="font-sans text-xs" style={{ color: "#A8A59D" }}>
            This is a portfolio concept. No real enquiries are processed or
            stored.
          </p>
        </div>
      </section>

      {/* ── Form Section ── */}
      <section className="py-20" style={{ background: "#111210" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {isSubmitted ? (
            /* ── Success State ── */
            <div className="max-w-2xl mx-auto text-center py-16">
              <div
                className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-8"
                style={{ background: "rgba(198,172,131,0.12)", border: "1px solid #C6AC83" }}
              >
                <Check className="w-10 h-10" style={{ color: "#C6AC83" }} strokeWidth={1.5} />
              </div>
              <h2
                className="font-serif mb-5"
                style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#F5F1E9" }}
              >
                Thank You for Your Enquiry.
              </h2>
              <p
                className="font-sans text-base leading-relaxed mb-6"
                style={{ color: "#A8A59D" }}
              >
                Thank you for your enquiry. Your details have been received in
                this concept demonstration. In a real service context, our team
                would be in touch within one business day.
              </p>
              <p
                className="font-sans text-xs mb-10"
                style={{ color: "#A8A59D" }}
              >
                This is a portfolio concept — no data has been stored or
                transmitted.
              </p>
              <Link
                href="/"
                className="font-sans text-sm font-medium underline underline-offset-4 transition-opacity hover:opacity-70"
                style={{ color: "#C6AC83" }}
              >
                ← Return to Home
              </Link>
            </div>
          ) : (
            /* ── Form + Sidebar Grid ── */
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
              {/* ── Form ── */}
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="lg:col-span-2 flex flex-col gap-6"
                noValidate
              >
                {/* Row: Full Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-sans font-medium mb-1.5" style={{ color: "#A8A59D" }}>
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="Jane Smith"
                      className={`${inputBase} ${inputPadding}`}
                      {...register("fullName")}
                    />
                    {errors.fullName && (
                      <p className="text-xs text-red-400 mt-1">{errors.fullName.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-sans font-medium mb-1.5" style={{ color: "#A8A59D" }}>
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="jane@example.com"
                      className={`${inputBase} ${inputPadding}`}
                      {...register("email")}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                {/* Row: Phone + Postcode */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-sans font-medium mb-1.5" style={{ color: "#A8A59D" }}>
                      Phone Number{" "}
                      <span className="font-normal opacity-60">(optional)</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="+44 7700 900000"
                      className={`${inputBase} ${inputPadding}`}
                      {...register("phone")}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-sans font-medium mb-1.5" style={{ color: "#A8A59D" }}>
                      UK Postcode
                    </label>
                    <input
                      type="text"
                      placeholder="SW1A 1AA"
                      className={`${inputBase} ${inputPadding}`}
                      {...register("postcode")}
                    />
                    {errors.postcode && (
                      <p className="text-xs text-red-400 mt-1">{errors.postcode.message}</p>
                    )}
                  </div>
                </div>

                {/* Row: Property Type + Service Required */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-sans font-medium mb-1.5" style={{ color: "#A8A59D" }}>
                      Property Type
                    </label>
                    <select
                      className={`${inputBase} ${inputPadding} cursor-pointer`}
                      defaultValue=""
                      {...register("propertyType")}
                    >
                      <option value="" disabled>
                        Select…
                      </option>
                      <option value="house">House</option>
                      <option value="flat">Flat / Apartment</option>
                      <option value="bungalow">Bungalow</option>
                      <option value="other">Other</option>
                    </select>
                    {errors.propertyType && (
                      <p className="text-xs text-red-400 mt-1">{errors.propertyType.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-sans font-medium mb-1.5" style={{ color: "#A8A59D" }}>
                      Service Required
                    </label>
                    <select
                      className={`${inputBase} ${inputPadding} cursor-pointer`}
                      defaultValue=""
                      {...register("serviceRequired")}
                    >
                      <option value="" disabled>
                        Select…
                      </option>
                      <option value="regular">Regular Home Cleaning</option>
                      <option value="deep">Deep Cleaning</option>
                      <option value="tenancy">End of Tenancy Cleaning</option>
                      <option value="oneoff">One-Off Cleaning</option>
                    </select>
                    {errors.serviceRequired && (
                      <p className="text-xs text-red-400 mt-1">{errors.serviceRequired.message}</p>
                    )}
                  </div>
                </div>

                {/* Row: Bedrooms + Preferred Date */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-sans font-medium mb-1.5" style={{ color: "#A8A59D" }}>
                      Number of Bedrooms
                    </label>
                    <select
                      className={`${inputBase} ${inputPadding} cursor-pointer`}
                      defaultValue=""
                      {...register("bedrooms")}
                    >
                      <option value="" disabled>
                        Select…
                      </option>
                      <option value="studio">Studio</option>
                      <option value="1">1 Bedroom</option>
                      <option value="2">2 Bedrooms</option>
                      <option value="3">3 Bedrooms</option>
                      <option value="4">4 Bedrooms</option>
                      <option value="5plus">5+ Bedrooms</option>
                    </select>
                    {errors.bedrooms && (
                      <p className="text-xs text-red-400 mt-1">{errors.bedrooms.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-sans font-medium mb-1.5" style={{ color: "#A8A59D" }}>
                      Preferred Appointment Date{" "}
                      <span className="font-normal opacity-60">(optional)</span>
                    </label>
                    <input
                      type="date"
                      className={`${inputBase} ${inputPadding} cursor-pointer [color-scheme:dark]`}
                      {...register("preferredDate")}
                    />
                  </div>
                </div>

                {/* Additional Information */}
                <div>
                  <label className="block text-sm font-sans font-medium mb-1.5" style={{ color: "#A8A59D" }}>
                    Additional Information{" "}
                    <span className="font-normal opacity-60">(optional)</span>
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Anything you'd like us to know about your home or specific requirements…"
                    className={`${inputBase} ${inputPadding} resize-none`}
                    {...register("additionalInfo")}
                  />
                </div>

                {/* Privacy Consent */}
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="privacyConsent"
                    className="mt-0.5 w-4 h-4 shrink-0 accent-[#C6AC83] cursor-pointer"
                    {...register("privacyConsent")}
                  />
                  <div>
                    <label
                      htmlFor="privacyConsent"
                      className="font-sans text-sm leading-relaxed cursor-pointer"
                      style={{ color: "#A8A59D" }}
                    >
                      I acknowledge that this is a portfolio demonstration and no
                      real data will be stored or transmitted.
                    </label>
                    {errors.privacyConsent && (
                      <p className="text-xs text-red-400 mt-1">
                        {errors.privacyConsent.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 font-sans text-sm font-medium tracking-wide py-4 rounded-sm transition-opacity duration-200 disabled:opacity-70 cursor-pointer"
                  style={{ background: "#C6AC83", color: "#111210" }}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Submitting…
                    </>
                  ) : (
                    "Submit Enquiry"
                  )}
                </button>
              </form>

              {/* ── Sidebar ── */}
              <aside className="lg:col-span-1">
                <div
                  className="p-8 rounded-sm sticky top-32"
                  style={{
                    border: "1px solid #34352F",
                    background: "#1B1C19",
                  }}
                >
                  <h3
                    className="font-serif text-xl mb-6"
                    style={{ color: "#F5F1E9" }}
                  >
                    What to Expect
                  </h3>

                  <ul className="flex flex-col gap-4 mb-4">
                    {[
                      "We'll review your requirements carefully",
                      "A tailored quotation will be prepared",
                      "You'll hear from us within one business day (in a real context)",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ background: "#C6AC83" }}
                        />
                        <span
                          className="font-sans text-sm leading-relaxed"
                          style={{ color: "#A8A59D" }}
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <p
                    className="font-sans text-xs mb-6"
                    style={{ color: "#A8A59D" }}
                  >
                    Portfolio concept — no real enquiries processed.
                  </p>

                  <hr style={{ borderColor: "#34352F" }} className="mb-6" />

                  <h4
                    className="font-serif text-lg mb-3"
                    style={{ color: "#F5F1E9" }}
                  >
                    Prefer to speak directly?
                  </h4>
                  <p
                    className="font-sans text-sm leading-relaxed"
                    style={{ color: "#A8A59D" }}
                  >
                    In a live service context, we&apos;d welcome a direct
                    conversation about your home.
                  </p>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
