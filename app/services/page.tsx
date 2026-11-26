import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";
import PrimaryButton from "@/components/PrimaryButton";

export const metadata: Metadata = {
  title: "Cleaning Services",
  description:
    "Premium residential cleaning services tailored to your home — regular, deep, end of tenancy, and one-off cleans across the United Kingdom.",
};

/* ─── Design tokens ───────────────────────────────────────────── */
const BG_PRIMARY = "#111210";
const BG_SECONDARY = "#1B1C19";
const ACCENT = "#C6AC83";
const TEXT_PRIMARY = "#F5F1E9";
const TEXT_SECONDARY = "#A8A59D";
const BORDER = "#34352F";

/* ─── Service data ────────────────────────────────────────────── */
interface Service {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  tasks: string[];
  imageUrl: string;
  imageAlt: string;
  imageLeft: boolean;
  bg: string;
  showIllustrativeNote: boolean;
}

const services: Service[] = [
  {
    id: "regular",
    title: "Regular Home Cleaning",
    eyebrow: "ONGOING CARE",
    description:
      "Our regular cleaning service is designed to keep your home consistently maintained. Whether weekly or fortnightly, each visit is approached with the same level of care and attention.",
    tasks: [
      "General surface cleaning throughout",
      "Vacuuming and mopping of floors",
      "Kitchen worktop and appliance surface cleaning",
      "Bathroom and WC cleaning",
      "Bedroom tidying and dusting",
      "Bin emptying and general refreshing",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=85&auto=format&fit=crop",
    imageAlt: "Bright, clean living room with natural light",
    imageLeft: true,
    bg: BG_PRIMARY,
    showIllustrativeNote: true,
  },
  {
    id: "deep",
    title: "Deep Cleaning",
    eyebrow: "DETAIL-FOCUSED",
    description:
      "A thorough, detail-focused clean covering areas that routine cleaning doesn't always reach. Ideal for seasonal refreshes or bringing a neglected space back to its best.",
    tasks: [
      "Inside oven and appliance cleaning",
      "Behind and beneath appliances",
      "Detailed bathroom and tile cleaning",
      "Skirting boards and door frames",
      "Inside cupboards and drawers (on request)",
      "Window sills and internal frames",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1200&q=85&auto=format&fit=crop",
    imageAlt: "Spotless kitchen with clean appliances and worktops",
    imageLeft: false,
    bg: BG_SECONDARY,
    showIllustrativeNote: true,
  },
  {
    id: "tenancy",
    title: "End of Tenancy Cleaning",
    eyebrow: "PROPERTY TRANSITIONS",
    description:
      "A comprehensive clean designed for property transitions. Whether you're moving out or preparing a property for new occupants, this service aims to leave every area looking its best.",
    tasks: [
      "Full property clean from top to bottom",
      "Kitchen including appliances and cupboards",
      "Bathroom deep clean and descaling",
      "Carpet vacuuming and hard floor mopping",
      "Wall marks and light switch cleaning",
      "External window cleaning (ground level)",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=85&auto=format&fit=crop",
    imageAlt: "Immaculate empty property ready for new occupants",
    imageLeft: true,
    bg: BG_PRIMARY,
    showIllustrativeNote: true,
  },
  {
    id: "oneoff",
    title: "One-Off Cleaning",
    eyebrow: "FLEXIBLE & TAILORED",
    description:
      "Perfect for special occasions, pre-event preparations or simply when you'd like an extra level of care. Our one-off service is flexible and arranged entirely around your needs.",
    tasks: [
      "Tailored to your specific requests",
      "Available as a full property clean or targeted areas",
      "Pre-event and post-event options",
      "Flexible scheduling to suit your plans",
      "No ongoing commitment required",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=1200&q=85&auto=format&fit=crop",
    imageAlt: "Elegantly prepared living space for a special occasion",
    imageLeft: false,
    bg: BG_SECONDARY,
    showIllustrativeNote: true,
  },
];

/* ─── Task list item ──────────────────────────────────────────── */
function TaskItem({ task }: { task: string }) {
  return (
    <li className="flex items-start gap-3">
      <span
        className="mt-0.5 flex-shrink-0 rounded-full p-0.5"
        style={{ color: ACCENT }}
        aria-hidden="true"
      >
        <Check size={14} strokeWidth={2.5} />
      </span>
      <span
        className="font-sans leading-relaxed"
        style={{ color: TEXT_SECONDARY, fontSize: "0.925rem" }}
      >
        {task}
      </span>
    </li>
  );
}

/* ─── Illustrative note ───────────────────────────────────────── */
function IllustrativeNote() {
  return (
    <p
      className="font-sans italic mt-6 text-xs leading-relaxed"
      style={{ color: TEXT_SECONDARY, opacity: 0.7 }}
    >
      Task lists are illustrative. Your specific requirements will be agreed
      during the enquiry process.
    </p>
  );
}

/* ─── Single service section ──────────────────────────────────── */
function ServiceSection({ service }: { service: Service }) {
  const textContent = (
    <ScrollReveal direction={service.imageLeft ? "right" : "left"} delay={0.1}>
      <div className="flex flex-col justify-center h-full">
        {/* Eyebrow */}
        <p
          className="font-sans text-xs tracking-widest uppercase font-medium mb-5"
          style={{ color: ACCENT, letterSpacing: "0.15em" }}
        >
          {service.eyebrow}
        </p>

        {/* Title */}
        <h2
          className="font-serif font-light leading-tight mb-6"
          style={{
            color: TEXT_PRIMARY,
            fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
            lineHeight: 1.1,
          }}
        >
          {service.title}
        </h2>

        {/* Accent rule */}
        <div
          className="mb-7"
          style={{
            width: "3rem",
            height: "1px",
            backgroundColor: ACCENT,
            opacity: 0.6,
          }}
        />

        {/* Description */}
        <p
          className="font-sans leading-relaxed mb-8"
          style={{
            color: TEXT_SECONDARY,
            fontSize: "clamp(0.9rem, 1.4vw, 1.025rem)",
          }}
        >
          {service.description}
        </p>

        {/* Task list */}
        <ul className="space-y-3 mb-2">
          {service.tasks.map((task) => (
            <TaskItem key={task} task={task} />
          ))}
        </ul>

        {service.showIllustrativeNote && <IllustrativeNote />}

        {/* CTA */}
        <div className="mt-10">
          <PrimaryButton href="/contact" variant="solid" showArrow size="md">
            Request a Quotation
          </PrimaryButton>
        </div>
      </div>
    </ScrollReveal>
  );

  const imageContent = (
    <ScrollReveal direction={service.imageLeft ? "left" : "right"} delay={0}>
      <div
        className="relative overflow-hidden w-full aspect-[4/3] group"
        style={{ borderRadius: "2px" }}
      >
        <Image
          src={service.imageUrl}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          priority={service.id === "regular"}
        />
        {/* Subtle vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(135deg, rgba(17,18,16,0.15) 0%, transparent 60%)",
          }}
        />
      </div>
    </ScrollReveal>
  );

  return (
    <section
      id={service.id}
      style={{ backgroundColor: service.bg }}
      className="py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          {service.imageLeft ? (
            <>
              {imageContent}
              {textContent}
            </>
          ) : (
            <>
              {textContent}
              {imageContent}
            </>
          )}
        </div>
      </div>
    </section>
  );
}

/* ─── Page ────────────────────────────────────────────────────── */
export default function ServicesPage() {
  return (
    <div>
      {/* ── Hero ───────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-end">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=2000&q=85&auto=format&fit=crop"
            alt="Beautifully maintained home interior"
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          {/* Dark overlay */}
          <div
            className="absolute inset-0"
            style={{ backgroundColor: "rgba(17,18,16,0.75)" }}
          />
        </div>

        {/* Hero content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full pt-40 pb-20 md:pb-28">
          <ScrollReveal direction="up" delay={0.1}>
            <p
              className="font-sans text-xs tracking-widest uppercase font-medium mb-6"
              style={{ color: ACCENT, letterSpacing: "0.18em" }}
            >
              RESIDENTIAL CLEANING · UNITED KINGDOM
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.22}>
            <h1
              className="font-serif font-light leading-none mb-8 max-w-4xl"
              style={{
                color: TEXT_PRIMARY,
                fontSize: "clamp(2.5rem, 6vw, 5.5rem)",
                lineHeight: 1.04,
              }}
            >
              Considered Cleaning for Every Kind of Home.
            </h1>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.34}>
            <p
              className="font-sans leading-relaxed max-w-xl"
              style={{
                color: TEXT_SECONDARY,
                fontSize: "clamp(0.95rem, 1.5vw, 1.1rem)",
              }}
            >
              Every home is different. That&apos;s why our cleaning services are
              designed around your space, your preferences and the level of care
              you need.
            </p>
          </ScrollReveal>

          {/* Service nav pills */}
          <ScrollReveal direction="up" delay={0.46}>
            <nav className="mt-12 flex flex-wrap gap-3" aria-label="Services navigation">
              {services.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="font-sans text-xs tracking-wider uppercase px-4 py-2 border border-[#34352F] text-[#A8A59D] transition-all duration-300 hover:border-[#C6AC83] hover:text-[#C6AC83]"
                  style={{
                    letterSpacing: "0.1em",
                    fontSize: "0.7rem",
                  }}
                >
                  {s.title}
                </a>
              ))}
            </nav>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Service sections ────────────────────────────────────── */}
      {services.map((service) => (
        <ServiceSection key={service.id} service={service} />
      ))}

      {/* ── Final CTA ───────────────────────────────────────────── */}
      <section
        style={{ backgroundColor: BG_SECONDARY }}
        className="py-24 md:py-32"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-2xl mx-auto text-center">
            <ScrollReveal direction="up" delay={0}>
              {/* Decorative rule */}
              <div className="flex items-center justify-center gap-4 mb-10">
                <div
                  style={{
                    height: "1px",
                    width: "3rem",
                    backgroundColor: ACCENT,
                    opacity: 0.5,
                  }}
                />
                <span
                  className="font-sans text-xs tracking-widest uppercase"
                  style={{ color: ACCENT, letterSpacing: "0.18em" }}
                >
                  GET IN TOUCH
                </span>
                <div
                  style={{
                    height: "1px",
                    width: "3rem",
                    backgroundColor: ACCENT,
                    opacity: 0.5,
                  }}
                />
              </div>

              <h2
                className="font-serif font-light leading-tight mb-6"
                style={{
                  color: TEXT_PRIMARY,
                  fontSize: "clamp(2rem, 4vw, 3.5rem)",
                  lineHeight: 1.1,
                }}
              >
                Every Home Is Different. Your Quotation Should Be Too.
              </h2>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.14}>
              <p
                className="font-sans leading-relaxed mb-10"
                style={{
                  color: TEXT_SECONDARY,
                  fontSize: "clamp(0.9rem, 1.5vw, 1.05rem)",
                }}
              >
                Share the details of your space and we&apos;ll prepare a
                quotation tailored to your requirements.
              </p>

              <PrimaryButton
                href="/contact"
                variant="solid"
                size="lg"
                showArrow
              >
                Request a Quotation
              </PrimaryButton>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
