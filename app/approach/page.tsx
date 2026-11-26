import type { Metadata } from "next";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";
import PrimaryButton from "@/components/PrimaryButton";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "Learn about VELORA's considered approach to residential home cleaning.",
};

const editorialSections = [
  {
    id: "understand",
    eyebrow: "01 — Understand",
    headline: "Every Home Has Its Own Story.",
    body: "Before anything else, we take the time to listen. We want to understand your home, your routines and the things that matter most to you. What does a great result feel like in your space? What areas deserve the most attention? Getting this right from the beginning ensures that every visit is purposeful and considered.",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=85&auto=format&fit=crop",
    imageAlt: "A tidy, calm living space",
    imageRight: true,
    bg: "#1B1C19",
  },
  {
    id: "personalise",
    eyebrow: "02 — Personalise",
    headline: "A Plan Shaped Around You.",
    body: "Every home is different, and your cleaning service should reflect that. Based on what we've learned about your space and priorities, we shape a cleaning plan that fits your life — whether that's a regular arrangement, a one-off deep clean or something in between. Nothing is assumed; everything is agreed.",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=85&auto=format&fit=crop",
    imageAlt: "An elegantly arranged interior",
    imageRight: false,
    bg: "#111210",
  },
  {
    id: "deliver",
    eyebrow: "03 — Deliver",
    headline: "Care You Can Feel When You Walk Through the Door.",
    body: "With the plan in place, we focus entirely on delivery. Every agreed task is approached with the same level of care and attention, every time. We believe the quality of what we do should speak for itself — in the way your home feels when you return to it.",
    image:
      "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=1200&q=85&auto=format&fit=crop",
    imageAlt: "Pristine surfaces in a well-kept home",
    imageRight: true,
    bg: "#1B1C19",
  },
];

const commitments = [
  { number: "01", text: "Transparency throughout" },
  { number: "02", text: "No assumptions, only agreements" },
  { number: "03", text: "Consistent attention to detail" },
];

export default function ApproachPage() {
  return (
    <div style={{ backgroundColor: "#111210", color: "#F5F1E9" }}>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=2000&q=85&auto=format&fit=crop"
            alt="Beautifully maintained home interior"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div
            className="absolute inset-0"
            style={{ backgroundColor: "rgba(17,18,16,0.72)" }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-40 pb-24 w-full">
          <ScrollReveal direction="up" delay={0.1}>
            <p
              className="text-xs font-sans tracking-widest uppercase mb-6 font-medium"
              style={{ color: "#C6AC83", letterSpacing: "0.15em" }}
            >
              HOW WE WORK
            </p>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.2}>
            <h1
              className="font-serif font-light leading-none mb-8"
              style={{
                fontSize: "clamp(3rem, 7vw, 7rem)",
                color: "#F5F1E9",
                lineHeight: 1.0,
              }}
            >
              Care Is in the Details.
            </h1>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.35}>
            <p
              className="font-sans leading-relaxed max-w-xl"
              style={{
                color: "#A8A59D",
                fontSize: "clamp(0.95rem, 1.5vw, 1.1rem)",
              }}
            >
              We believe great cleaning starts with understanding the people and
              spaces behind every request.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── EDITORIAL SECTIONS ───────────────────────────────── */}
      {editorialSections.map((section) => (
        <section
          key={section.id}
          className="py-20 md:py-28"
          style={{ backgroundColor: section.bg }}
        >
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div
              className={`grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center ${
                section.imageRight ? "" : "md:[direction:rtl]"
              }`}
            >
              {/* Image */}
              <ScrollReveal
                direction={section.imageRight ? "left" : "right"}
                delay={0.1}
                className={section.imageRight ? "" : "md:[direction:ltr]"}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={section.image}
                    alt={section.imageAlt}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </ScrollReveal>

              {/* Text */}
              <div
                className={
                  section.imageRight ? "" : "md:[direction:ltr]"
                }
              >
                <ScrollReveal
                  direction={section.imageRight ? "right" : "left"}
                  delay={0.2}
                >
                  <p
                    className="text-xs font-sans tracking-widest uppercase mb-5 font-medium"
                    style={{ color: "#C6AC83", letterSpacing: "0.15em" }}
                  >
                    {section.eyebrow}
                  </p>
                  <h2
                    className="font-serif font-light mb-6"
                    style={{
                      fontSize: "clamp(1.75rem, 3.5vw, 3rem)",
                      color: "#F5F1E9",
                      lineHeight: 1.1,
                    }}
                  >
                    {section.headline}
                  </h2>
                  <p
                    className="font-sans leading-relaxed"
                    style={{
                      color: "#A8A59D",
                      fontSize: "clamp(0.9rem, 1.4vw, 1rem)",
                    }}
                  >
                    {section.body}
                  </p>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* ── COMMITMENTS ──────────────────────────────────────── */}
      <section className="py-20 md:py-28" style={{ backgroundColor: "#111210" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal direction="up" delay={0.1}>
            <SectionHeading
              eyebrow="OUR COMMITMENTS"
              heading="What You Can Always Expect."
              align="center"
              className="mb-16"
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
            {commitments.map((item, i) => (
              <ScrollReveal key={item.number} direction="up" delay={0.1 + i * 0.1}>
                <div
                  className="border-t pt-8 pb-8 md:pr-10"
                  style={{ borderColor: "#34352F" }}
                >
                  <span
                    className="font-serif text-5xl font-light mb-6 block"
                    style={{ color: "#C6AC83", opacity: 0.7 }}
                  >
                    {item.number}
                  </span>
                  <p
                    className="font-sans font-medium"
                    style={{
                      color: "#F5F1E9",
                      fontSize: "clamp(0.95rem, 1.5vw, 1.05rem)",
                    }}
                  >
                    {item.text}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ─────────────────────────────────────────── */}
      <section className="py-20" style={{ backgroundColor: "#C6AC83" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <ScrollReveal direction="up" delay={0.1}>
            <h2
              className="font-serif font-light mb-6"
              style={{
                fontSize: "clamp(2rem, 4.5vw, 4rem)",
                color: "#111210",
                lineHeight: 1.1,
              }}
            >
              Ready for a Different Kind of Clean?
            </h2>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.2}>
            <p
              className="font-sans leading-relaxed max-w-xl mx-auto mb-10"
              style={{
                color: "rgba(17,18,16,0.72)",
                fontSize: "clamp(0.9rem, 1.4vw, 1rem)",
              }}
            >
              Share the details of your home and we'll put together a quotation
              built around your needs.
            </p>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.3}>
            <PrimaryButton
              href="/contact"
              variant="outline"
              size="lg"
              showArrow
              className="!border-[#111210] !text-[#111210] hover:!bg-[#111210] hover:!text-[#F5F1E9]"
            >
              Get in Touch
            </PrimaryButton>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
