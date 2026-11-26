import type { Metadata } from "next";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";
import PrimaryButton from "@/components/PrimaryButton";
import ConceptDisclosure from "@/components/ConceptDisclosure";

export const metadata: Metadata = {
  title: "About VELORA",
  description:
    "Learn about VELORA Home Care's considered approach to residential cleaning in the United Kingdom.",
};

const pillars = [
  {
    numeral: "I",
    headline: "Every Home Deserves Care",
    body: "We approach every space with genuine respect, regardless of size or circumstance.",
  },
  {
    numeral: "II",
    headline: "Every Detail Matters",
    body: "It's the small things — a perfectly folded towel, a gleaming surface — that make the real difference.",
  },
  {
    numeral: "III",
    headline: "Every Experience Should Feel Considered",
    body: "From your first enquiry to the moment you return home, everything should feel effortless.",
  },
];

export default function AboutPage() {
  return (
    <div style={{ backgroundColor: "#111210", color: "#F5F1E9" }}>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=2000&q=85&auto=format&fit=crop"
            alt="Refined home interior"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div
            className="absolute inset-0"
            style={{ backgroundColor: "rgba(17,18,16,0.68)" }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-40 pb-24 w-full">
          <ScrollReveal direction="up" delay={0.1}>
            <p
              className="text-xs font-sans tracking-widest uppercase mb-6 font-medium"
              style={{ color: "#C6AC83", letterSpacing: "0.15em" }}
            >
              OUR STORY
            </p>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.2}>
            <h1
              className="font-serif font-light leading-none mb-8"
              style={{
                fontSize: "clamp(3rem, 6.5vw, 6.5rem)",
                color: "#F5F1E9",
                lineHeight: 1.02,
              }}
            >
              A More Thoughtful
              <br />
              Approach to Home Care.
            </h1>
          </ScrollReveal>
        </div>
      </section>

      {/* ── PHILOSOPHY / BEGINNING ───────────────────────────── */}
      <section
        className="py-20 md:py-28"
        style={{ backgroundColor: "#1B1C19" }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
            {/* Text left */}
            <ScrollReveal direction="up" delay={0.15}>
              <p
                className="text-xs font-sans tracking-widest uppercase mb-5 font-medium"
                style={{ color: "#C6AC83", letterSpacing: "0.15em" }}
              >
                Our Beginning
              </p>
              <h2
                className="font-serif font-light mb-6"
                style={{
                  fontSize: "clamp(1.75rem, 3.5vw, 3rem)",
                  color: "#F5F1E9",
                  lineHeight: 1.1,
                }}
              >
                Built Around a Simple Idea.
              </h2>
              <p
                className="font-sans leading-relaxed"
                style={{
                  color: "#A8A59D",
                  fontSize: "clamp(0.9rem, 1.4vw, 1rem)",
                }}
              >
                VELORA was imagined around a simple idea: cleaning should feel
                effortless for the people who depend on it. We bring together
                thoughtful service planning, an appreciation for beautiful spaces
                and an uncompromising focus on the details. Our philosophy is
                simple. Every home deserves care, every detail matters, and every
                experience should feel considered.
              </p>
            </ScrollReveal>

            {/* Image right */}
            <ScrollReveal direction="left" delay={0.25}>
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1000&q=85&auto=format&fit=crop"
                  alt="Thoughtfully arranged living space"
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── PHILOSOPHY PILLARS ───────────────────────────────── */}
      <section
        className="py-20 md:py-28"
        style={{ backgroundColor: "#111210" }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal direction="up" delay={0.1}>
            <SectionHeading
              eyebrow="WHAT WE BELIEVE"
              heading="Our Three Pillars."
              align="center"
              className="mb-16"
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
            {pillars.map((pillar, i) => (
              <ScrollReveal key={pillar.numeral} direction="up" delay={0.1 + i * 0.12}>
                <div
                  className="border-t pt-10 pb-10 md:pr-10"
                  style={{ borderColor: "#34352F" }}
                >
                  <span
                    className="font-serif font-light mb-6 block"
                    style={{
                      color: "#C6AC83",
                      fontSize: "clamp(2.5rem, 5vw, 4rem)",
                      opacity: 0.65,
                      lineHeight: 1,
                    }}
                  >
                    {pillar.numeral}
                  </span>
                  <h3
                    className="font-serif font-light mb-4"
                    style={{
                      color: "#F5F1E9",
                      fontSize: "clamp(1.1rem, 2vw, 1.4rem)",
                      lineHeight: 1.2,
                    }}
                  >
                    {pillar.headline}
                  </h3>
                  <p
                    className="font-sans leading-relaxed"
                    style={{
                      color: "#A8A59D",
                      fontSize: "clamp(0.85rem, 1.3vw, 0.95rem)",
                    }}
                  >
                    {pillar.body}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONCEPT DISCLOSURE ───────────────────────────────── */}
      <section
        className="py-20 md:py-24"
        style={{ backgroundColor: "#1B1C19" }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal direction="up" delay={0.1}>
            <SectionHeading
              eyebrow="Transparency Note"
              heading="A Note on This Website."
              className="mb-8"
            />
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.2}>
            <p
              className="font-sans leading-relaxed mb-8 max-w-2xl"
              style={{
                color: "#A8A59D",
                fontSize: "clamp(0.9rem, 1.4vw, 1rem)",
              }}
            >
              VELORA is a creative portfolio concept, designed to demonstrate
              thoughtful brand identity and digital experience work. While the
              services described are presented as genuine, this website does not
              represent an operating business.
            </p>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.3}>
            <ConceptDisclosure variant="banner" />
          </ScrollReveal>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="py-20" style={{ backgroundColor: "#111210" }}>
        <div
          className="max-w-7xl mx-auto px-6 md:px-12 text-center"
        >
          <ScrollReveal direction="up" delay={0.1}>
            <h2
              className="font-serif font-light mb-6"
              style={{
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                color: "#F5F1E9",
                lineHeight: 1.1,
              }}
            >
              Interested in VELORA's Approach?
            </h2>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.2}>
            <p
              className="font-sans leading-relaxed max-w-lg mx-auto mb-10"
              style={{
                color: "#A8A59D",
                fontSize: "clamp(0.9rem, 1.4vw, 1rem)",
              }}
            >
              We'd love to learn about your home and how we can help.
            </p>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.3}>
            <PrimaryButton href="/contact" variant="solid" size="lg" showArrow>
              Get in Touch
            </PrimaryButton>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
