import Link from "next/link";

const services = [
  { label: "Regular Home Cleaning", href: "/services#regular" },
  { label: "Deep Cleaning", href: "/services#deep" },
  { label: "End of Tenancy Cleaning", href: "/services#tenancy" },
  { label: "One-Off Cleaning", href: "/services#oneoff" },
];

const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Our Approach", href: "/approach" },
  { label: "About", href: "/about" },
  { label: "Areas", href: "/areas" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  const year = 2026;

  return (
    <footer
      className="border-t"
      style={{ backgroundColor: "#0E0F0D", borderColor: "#34352F" }}
    >
      {/* CTA Banner */}
      <div
        className="border-b"
        style={{ borderColor: "#34352F", backgroundColor: "#1B1C19" }}
      >
        <div className="container-brand py-16 md:py-20 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p
              className="text-xs font-sans tracking-widest uppercase mb-3"
              style={{ color: "#C6AC83" }}
            >
              Ready to begin?
            </p>
            <h2
              className="font-serif text-3xl md:text-4xl"
              style={{ color: "#F5F1E9" }}
            >
              Let&apos;s talk about your home.
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center self-start md:self-auto text-xs font-sans font-medium tracking-widest uppercase px-7 py-4 border transition-all duration-300 hover:opacity-80"
            style={{
              color: "#111210",
              backgroundColor: "#C6AC83",
              borderColor: "#C6AC83",
              letterSpacing: "0.12em",
              flexShrink: 0,
            }}
          >
            Request a Quote
          </Link>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="container-brand py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link
              href="/"
              className="inline-block text-xl tracking-[0.3em] uppercase font-sans font-medium mb-4"
              style={{ color: "#F5F1E9" }}
            >
              VELORA
            </Link>
            <p
              className="text-sm font-sans leading-relaxed mb-6"
              style={{ color: "#A8A59D" }}
            >
              A Higher Standard of Clean.
              <br />
              Premium residential home care
              <br />
              across the United Kingdom.
            </p>
            <div className="flex gap-3">
              <span
                className="flex items-center justify-center w-9 h-9 border opacity-40 cursor-not-allowed"
                style={{ borderColor: "#34352F", color: "#A8A59D" }}
                aria-label="Instagram (unavailable)"
                title="Social links unavailable in this concept"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </span>
              <span
                className="flex items-center justify-center w-9 h-9 border opacity-40 cursor-not-allowed"
                style={{ borderColor: "#34352F", color: "#A8A59D" }}
                aria-label="LinkedIn (unavailable)"
                title="Social links unavailable in this concept"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p
              className="text-xs font-sans tracking-widest uppercase mb-5 font-medium"
              style={{ color: "#C6AC83" }}
            >
              Navigation
            </p>
            <ul className="space-y-3">
              {navigation.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-sans transition-colors duration-300 hover:opacity-90"
                    style={{ color: "#A8A59D" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p
              className="text-xs font-sans tracking-widest uppercase mb-5 font-medium"
              style={{ color: "#C6AC83" }}
            >
              Services
            </p>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-sm font-sans transition-colors duration-300 hover:opacity-90"
                    style={{ color: "#A8A59D" }}
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p
              className="text-xs font-sans tracking-widest uppercase mb-5 font-medium"
              style={{ color: "#C6AC83" }}
            >
              Enquiries
            </p>
            <p className="text-sm font-sans mb-5" style={{ color: "#A8A59D" }}>
              Ready to experience a higher standard of home care? We&apos;d love to hear about your space.
            </p>
            <Link
              href="/contact"
              className="text-sm font-sans font-medium transition-colors duration-300 hover:opacity-70"
              style={{ color: "#C6AC83", textDecoration: "underline", textUnderlineOffset: "4px" }}
            >
              Get in touch →
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t"
        style={{ borderColor: "#34352F" }}
      >
        <div className="container-brand py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <p className="text-xs font-sans" style={{ color: "#A8A59D" }}>
            © {year} VELORA Home Care. All rights reserved.
          </p>
          <p className="text-xs font-sans" style={{ color: "#A8A59D" }}>
            <Link
              href="/privacy"
              className="hover:opacity-80 transition-opacity duration-200 underline underline-offset-4"
            >
              Privacy Policy
            </Link>
          </p>
        </div>
        {/* Concept disclosure */}
        <div
          className="border-t"
          style={{ borderColor: "#1f1f1b" }}
        >
          <div className="container-brand py-4">
            <p className="text-xs font-sans" style={{ color: "#5a5a54" }}>
              Portfolio concept created by Alan Dsouza. VELORA is a fictional brand created for portfolio demonstration purposes. This is not a real operating business.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
