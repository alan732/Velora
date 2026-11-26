"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Check } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";
import FAQAccordion from "@/components/FAQAccordion";

/* ─── Unsplash image URLs (reliable, no watermarks) ─────────── */
const HERO_IMG =
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=2000&q=85&auto=format&fit=crop";
const BRAND_IMG =
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=85&auto=format&fit=crop";
const EDITORIAL_IMG =
  "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=2000&q=85&auto=format&fit=crop";

const SERVICE_IMGS = [
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=85&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=85&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=85&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=800&q=85&auto=format&fit=crop",
];

const services = [
  {
    title: "Regular Home Cleaning",
    desc: "Consistent care for the spaces you live in every day.",
    href: "/services#regular",
    img: SERVICE_IMGS[0],
  },
  {
    title: "Deep Cleaning",
    desc: "Detailed attention to kitchens, bathrooms, surfaces and hard-to-reach areas.",
    href: "/services#deep",
    img: SERVICE_IMGS[1],
  },
  {
    title: "End of Tenancy Cleaning",
    desc: "Detailed property cleaning for moving transitions.",
    href: "/services#tenancy",
    img: SERVICE_IMGS[2],
  },
  {
    title: "One-Off Cleaning",
    desc: "Flexible cleaning for special occasions and individual needs.",
    href: "/services#oneoff",
    img: SERVICE_IMGS[3],
  },
];

const differentiators = [
  {
    num: "01",
    title: "Thoughtful Attention",
    desc: "Every space is approached with genuine care. We pay attention to the details that matter most in your home.",
  },
  {
    num: "02",
    title: "A Considered Approach",
    desc: "We take the time to understand your preferences, your space and what a great result looks like for you.",
  },
  {
    num: "03",
    title: "Quality-Focused Service",
    desc: "Our commitment is to deliver consistently excellent results, with care and professionalism throughout.",
  },
];

const steps = [
  { num: "01", title: "Tell Us About Your Home", desc: "Share a few details about your property and what you're looking for." },
  { num: "02", title: "Receive a Tailored Quotation", desc: "We'll prepare a quotation that reflects your space and requirements." },
  { num: "03", title: "Choose Your Appointment", desc: "Select a date and time that suits your schedule." },
  { num: "04", title: "Enjoy a Refreshed Space", desc: "Return to a home that has been thoughtfully cared for." },
];

const faqs = [
  {
    question: "What cleaning services do you offer?",
    answer:
      "VELORA offers a range of residential cleaning services including regular home cleaning, deep cleaning, end of tenancy cleaning and one-off cleans. Each service can be discussed and tailored to your specific requirements.",
  },
  {
    question: "Can I request a one-off clean?",
    answer:
      "Yes. Our one-off cleaning service is designed to be flexible for special occasions, pre-event preparations or simply when you'd like an extra level of care for your home.",
  },
  {
    question: "Do you offer regular appointments?",
    answer:
      "Our regular home cleaning service is designed around consistent, recurring visits. During your enquiry, we'll discuss frequency and scheduling to find an arrangement that works for you.",
  },
  {
    question: "How do I receive a quotation?",
    answer:
      "Simply submit an enquiry through our contact page. We'll ask a few questions about your home and preferences before preparing a tailored quotation for your review.",
  },
  {
    question: "Can I customise my cleaning requirements?",
    answer:
      "Absolutely. Every home is different, and we believe your cleaning service should reflect that. Our enquiry process is designed to understand your priorities so we can shape a service around you.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section
        className="relative min-h-screen flex items-end overflow-hidden"
        style={{ backgroundColor: "#111210" }}
      >
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <Image
            src={HERO_IMG}
            alt="Luxury contemporary residential interior"
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: "center 30%" }}
          />
          {/* Dark overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(17,18,16,0.95) 0%, rgba(17,18,16,0.6) 50%, rgba(17,18,16,0.3) 100%)",
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 container-brand pb-20 md:pb-28 pt-32">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xs font-sans tracking-widest uppercase mb-6"
            style={{ color: "#C6AC83", letterSpacing: "0.18em" }}
          >
            Premium Home Cleaning · United Kingdom
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif font-light mb-7"
            style={{
              fontSize: "clamp(3rem, 7.5vw, 7rem)",
              lineHeight: 1.0,
              color: "#F5F1E9",
              maxWidth: "14ch",
            }}
          >
            A Higher Standard of Clean.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="font-sans text-base md:text-lg leading-relaxed mb-10 max-w-lg"
            style={{ color: "#A8A59D" }}
          >
            Thoughtful home cleaning, delivered with care and attention to every detail. Reclaim your time and return to a space that feels beautifully refreshed.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.95 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              href="/contact"
              className="inline-flex items-center justify-center sm:justify-start gap-2 font-sans font-medium text-xs uppercase tracking-widest px-7 py-4 transition-opacity duration-300 hover:opacity-80"
              style={{
                backgroundColor: "#C6AC83",
                color: "#111210",
                letterSpacing: "0.14em",
              }}
            >
              Request a Quote
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center sm:justify-start gap-2 font-sans font-medium text-xs uppercase tracking-widest px-7 py-4 border transition-all duration-300 hover:border-[#C6AC83] hover:text-[#C6AC83]"
              style={{
                borderColor: "rgba(245,241,233,0.3)",
                color: "#F5F1E9",
                letterSpacing: "0.14em",
              }}
            >
              Explore Our Services
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="hidden md:flex absolute bottom-10 right-10 md:right-14 z-10 flex-col items-center gap-3"
        >
          <span
            className="text-xs font-sans tracking-widest uppercase rotate-90 origin-center"
            style={{ color: "#A8A59D", letterSpacing: "0.14em", writingMode: "vertical-rl" }}
          >
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={16} style={{ color: "#C6AC83" }} />
          </motion.div>
        </motion.div>
      </section>

      {/* ── BRAND INTRO ───────────────────────────────────────────── */}
      <section className="section-padding" style={{ backgroundColor: "#1B1C19" }}>
        <div className="container-brand grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Text */}
          <ScrollReveal direction="right">
            <div>
              <p
                className="text-xs font-sans tracking-widest uppercase mb-5"
                style={{ color: "#C6AC83", letterSpacing: "0.15em" }}
              >
                Our Commitment
              </p>
              <h2
                className="font-serif font-light mb-7"
                style={{
                  fontSize: "clamp(2rem, 3.5vw, 3rem)",
                  lineHeight: 1.1,
                  color: "#F5F1E9",
                }}
              >
                Your Home Deserves More Than Ordinary Cleaning.
              </h2>
              <p
                className="font-sans leading-relaxed mb-8"
                style={{ color: "#A8A59D" }}
              >
                At VELORA, we believe a beautifully maintained home is about more than appearances.
                It&apos;s about comfort, clarity and the feeling of walking into a space that has been
                thoughtfully cared for.
              </p>
              <Link
                href="/approach"
                className="inline-flex items-center gap-2 font-sans font-medium text-xs uppercase tracking-widest transition-opacity duration-300 hover:opacity-70"
                style={{ color: "#C6AC83", letterSpacing: "0.12em" }}
              >
                Our Approach <ArrowRight size={14} />
              </Link>
            </div>
          </ScrollReveal>

          {/* Image */}
          <ScrollReveal direction="left" delay={0.15}>
            <div
              className="relative overflow-hidden"
              style={{ aspectRatio: "4/5" }}
            >
              <Image
                src={BRAND_IMG}
                alt="Elegant contemporary interior room"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── SERVICES ──────────────────────────────────────────────── */}
      <section className="section-padding" style={{ backgroundColor: "#111210" }}>
        <div className="container-brand">
          <ScrollReveal>
            <SectionHeading
              eyebrow="What We Offer"
              heading="Residential Cleaning Services"
              subheading="From regular upkeep to deep restoration, every service is shaped around your home and your needs."
              className="mb-14"
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((service, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <Link href={service.href} className="group block">
                  <div
                    className="border overflow-hidden transition-all duration-500"
                    style={{ borderColor: "#34352F", backgroundColor: "#1B1C19" }}
                  >
                    {/* Image */}
                    <div className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
                      <Image
                        src={service.img}
                        alt={service.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                      />
                      <div
                        className="absolute inset-0"
                        style={{ background: "linear-gradient(to top, rgba(17,18,16,0.5) 0%, transparent 60%)" }}
                      />
                    </div>
                    {/* Text */}
                    <div className="p-5 md:p-6">
                      <h3
                        className="font-serif text-xl mb-2"
                        style={{ color: "#F5F1E9" }}
                      >
                        {service.title}
                      </h3>
                      <p
                        className="font-sans text-sm leading-relaxed mb-5"
                        style={{ color: "#A8A59D" }}
                      >
                        {service.desc}
                      </p>
                      <span
                        className="inline-flex items-center gap-1.5 text-xs font-sans uppercase tracking-wider font-medium transition-all duration-300 group-hover:gap-3"
                        style={{ color: "#C6AC83", letterSpacing: "0.1em" }}
                      >
                        View service <ArrowRight size={12} />
                      </span>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── DIFFERENTIATION ───────────────────────────────────────── */}
      <section className="section-padding" style={{ backgroundColor: "#1B1C19" }}>
        <div className="container-brand">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Why VELORA"
              heading="It's the Details That Make the Difference."
              className="mb-16 max-w-xl"
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {differentiators.map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.12}>
                <div className="border-t pt-7" style={{ borderColor: "#34352F" }}>
                  <p
                    className="font-sans text-xs tracking-widest uppercase mb-5 font-medium"
                    style={{ color: "#C6AC83", letterSpacing: "0.14em" }}
                  >
                    {item.num}
                  </p>
                  <h3
                    className="font-serif text-2xl mb-4"
                    style={{ color: "#F5F1E9" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="font-sans text-sm leading-relaxed"
                    style={{ color: "#A8A59D" }}
                  >
                    {item.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ───────────────────────────────────────────────── */}
      <section className="section-padding" style={{ backgroundColor: "#111210" }}>
        <div className="container-brand">
          <ScrollReveal>
            <SectionHeading
              eyebrow="How It Works"
              heading="A Simple, Considered Process."
              subheading="Getting started with VELORA is straightforward. Here's what to expect."
              align="center"
              className="mb-16"
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0">
            {steps.map((step, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div
                  className="relative p-7 md:p-8 border-b sm:border-b-0 sm:border-r last:border-r-0 last:border-b-0"
                  style={{ borderColor: "#34352F" }}
                >
                  <span
                    className="block font-sans text-5xl font-light mb-6 opacity-20"
                    style={{ color: "#C6AC83", fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {step.num}
                  </span>
                  <h3
                    className="font-serif text-xl mb-3"
                    style={{ color: "#F5F1E9" }}
                  >
                    {step.title}
                  </h3>
                  <p
                    className="font-sans text-sm leading-relaxed"
                    style={{ color: "#A8A59D" }}
                  >
                    {step.desc}
                  </p>
                  {/* Step number bottom */}
                  <div
                    className="absolute top-0 right-0 w-px h-full"
                    style={{ backgroundColor: "#34352F" }}
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── EDITORIAL BANNER ──────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ minHeight: "50vh" }}>
        <div className="absolute inset-0 z-0">
          <Image
            src={EDITORIAL_IMG}
            alt="Beautifully maintained luxury home interior"
            fill
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: "center" }}
          />
          <div
            className="absolute inset-0"
            style={{ backgroundColor: "rgba(17,18,16,0.72)" }}
          />
        </div>
        <div className="relative z-10 container-brand section-padding flex flex-col items-center text-center">
          <ScrollReveal>
            <p
              className="text-xs font-sans tracking-widest uppercase mb-5"
              style={{ color: "#C6AC83", letterSpacing: "0.18em" }}
            >
              Begin Today
            </p>
            <h2
              className="font-serif font-light mb-9"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 5.5rem)",
                color: "#F5F1E9",
                lineHeight: 1.05,
                maxWidth: "14ch",
              }}
            >
              Come Home to a Different Feeling.
            </h2>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-sans font-medium text-xs uppercase tracking-widest px-8 py-4 border transition-all duration-300 hover:bg-[#C6AC83] hover:text-[#111210] hover:border-[#C6AC83]"
              style={{
                borderColor: "#F5F1E9",
                color: "#F5F1E9",
                letterSpacing: "0.14em",
              }}
            >
              Let&apos;s Talk About Your Home <ArrowRight size={14} />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────────── */}
      <section className="section-padding" style={{ backgroundColor: "#111210" }}>
        <div className="container-brand grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-16">
          <ScrollReveal className="md:col-span-2">
            <SectionHeading
              eyebrow="Frequently Asked"
              heading="Common Questions."
              subheading="If you'd like to know more, please don't hesitate to get in touch."
            />
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-wider font-medium mt-8 transition-opacity duration-300 hover:opacity-70"
              style={{ color: "#C6AC83", letterSpacing: "0.12em" }}
            >
              Ask us anything <ArrowRight size={12} />
            </Link>
          </ScrollReveal>

          <ScrollReveal className="md:col-span-3" delay={0.1}>
            <FAQAccordion items={faqs} />
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
