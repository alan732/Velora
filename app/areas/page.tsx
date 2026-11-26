import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";
import PrimaryButton from "@/components/PrimaryButton";
import ConceptDisclosure from "@/components/ConceptDisclosure";

export const metadata: Metadata = {
  title: "Service Areas",
  description: "VELORA Home Care — illustrative service areas across the United Kingdom.",
};

const areas = [
  {
    city: "London",
    image:
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=85&auto=format&fit=crop",
    description:
      "The heart of the concept — premium residential properties across the capital.",
  },
  {
    city: "Manchester",
    image:
      "https://images.unsplash.com/photo-1529655683826-aba9b3e77383?w=800&q=85&auto=format&fit=crop",
    description: "Contemporary city living and suburban family homes.",
  },
  {
    city: "Birmingham",
    image:
      "https://images.unsplash.com/photo-1543872084-c7bd3822856f?w=800&q=85&auto=format&fit=crop",
    description: "A growing city with an appreciation for quality home care.",
  },
  {
    city: "Bristol",
    image:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=85&auto=format&fit=crop",
    description:
      "Vibrant residential neighbourhoods and beautiful period properties.",
  },
  {
    city: "Leeds",
    image:
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=85&auto=format&fit=crop",
    description:
      "Northern elegance — from city centre apartments to leafy suburbs.",
  },
];

export default function AreasPage() {
  return (
    <div className="bg-[#111210] text-[#F5F1E9]">
      {/* ── Hero ── */}
      <section className="relative min-h-[70vh] flex items-end pt-40 pb-24 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=2000&q=85&auto=format&fit=crop"
          alt="London cityscape"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Overlay */}
        <div
          className="absolute inset-0"
          style={{ background: "rgba(17,18,16,0.70)" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
          <ScrollReveal direction="up" delay={0.1}>
            <p
              className="font-sans text-xs tracking-[0.25em] uppercase mb-5"
              style={{ color: "#C6AC83" }}
            >
              Where We Work
            </p>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.2}>
            <h1
              className="font-serif leading-[1.1] mb-6"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", color: "#F5F1E9" }}
            >
              Exceptional Home Care,
              <br />
              Closer to Home.
            </h1>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.3}>
            <p
              className="font-sans text-base md:text-lg max-w-xl leading-relaxed"
              style={{ color: "#A8A59D" }}
            >
              The following locations are illustrative examples for this portfolio
              concept. These are not verified operating areas.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Concept Disclosure Banner ── */}
      <section className="py-10" style={{ background: "#1B1C19" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ConceptDisclosure variant="banner" />
        </div>
      </section>

      {/* ── Areas Grid ── */}
      <section className="py-20 md:py-28" style={{ background: "#111210" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <ScrollReveal direction="up" delay={0.1}>
            <SectionHeading
              eyebrow="Illustrative Locations"
              heading="Premium Home Care Across the UK."
              subheading="These locations represent the vision for VELORA's service areas. This is a fictional portfolio concept."
              className="mb-14"
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {areas.map((area, i) => (
              <ScrollReveal key={area.city} direction="up" delay={0.1 + i * 0.08}>
                <article
                  className="group overflow-hidden rounded-sm flex flex-col"
                  style={{
                    border: "1px solid #34352F",
                    background: "#1B1C19",
                  }}
                >
                  {/* Image */}
                  <div className="relative overflow-hidden" style={{ aspectRatio: "3/2" }}>
                    <Image
                      src={area.image}
                      alt={`${area.city} city`}
                      fill
                      className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col gap-3 flex-1">
                    <h2
                      className="font-serif text-2xl leading-tight"
                      style={{ color: "#F5F1E9" }}
                    >
                      {area.city}
                    </h2>
                    <p
                      className="font-sans text-sm leading-relaxed flex-1"
                      style={{ color: "#A8A59D" }}
                    >
                      {area.description}
                    </p>
                    <Link
                      href="/contact"
                      className="font-sans text-sm font-medium transition-opacity hover:opacity-70 inline-block mt-2"
                      style={{ color: "#C6AC83" }}
                    >
                      Enquire about this area →
                    </Link>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Enquiry CTA ── */}
      <section className="py-20" style={{ background: "#1B1C19" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <ScrollReveal direction="up" delay={0.1}>
            <h2
              className="font-serif mb-5"
              style={{
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                color: "#F5F1E9",
              }}
            >
              Your Area Not Listed?
            </h2>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.2}>
            <p
              className="font-sans text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
              style={{ color: "#A8A59D" }}
            >
              This is a portfolio concept with illustrative locations. In this
              demonstration, all enquiries are welcome regardless of location.
            </p>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={0.3}>
            <PrimaryButton href="/contact" variant="solid" showArrow>
              Get in Touch
            </PrimaryButton>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
