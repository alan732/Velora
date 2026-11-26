import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "VELORA Home Care privacy policy — this is a fictional portfolio concept.",
};

export default function PrivacyPage() {
  return (
    <>
      {/* Page Hero */}
      <section
        className="pt-36 pb-16 border-b"
        style={{ backgroundColor: "#1B1C19", borderColor: "#34352F" }}
      >
        <div className="container-brand max-w-3xl">
          <p
            className="text-xs font-sans tracking-widest uppercase mb-5 font-medium"
            style={{ color: "#C6AC83", letterSpacing: "0.15em" }}
          >
            Legal
          </p>
          <h1
            className="font-serif font-light"
            style={{
              fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
              color: "#F5F1E9",
              lineHeight: 1.08,
            }}
          >
            Privacy Policy
          </h1>
          <p
            className="mt-5 font-sans text-sm"
            style={{ color: "#A8A59D" }}
          >
            Last updated: November 2026
          </p>
          <div
            className="mt-6 border rounded-sm px-5 py-3"
            style={{ borderColor: "#34352F", backgroundColor: "#111210" }}
          >
            <p className="text-xs font-sans" style={{ color: "#A8A59D" }}>
              <span className="font-medium" style={{ color: "#C6AC83" }}>Portfolio Concept Notice — </span>
              VELORA is a fictional brand created for portfolio demonstration. This privacy policy is illustrative only. No real personal data is collected, processed or stored through this website.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section
        className="section-padding"
        style={{ backgroundColor: "#111210" }}
      >
        <div className="container-brand max-w-3xl">
          <div className="space-y-10 font-sans" style={{ color: "#A8A59D" }}>
            <Section title="1. About This Policy">
              <p>
                This privacy policy is provided as an illustrative example for the VELORA Home Care portfolio concept. VELORA is a fictional brand created for portfolio demonstration purposes by Alan Dsouza. This website does not collect, process or store any real personal information.
              </p>
              <p className="mt-4">
                If this were a real operating service, this policy would explain how personal data submitted through the enquiry form is used.
              </p>
            </Section>

            <Section title="2. Information We Would Collect (Illustrative)">
              <p>In a real service context, the following information might be collected through the enquiry form:</p>
              <ul className="mt-4 space-y-2 pl-4">
                {[
                  "Full name and contact details",
                  "Email address and telephone number",
                  "Property details and postcode",
                  "Service preferences and scheduling information",
                  "Any additional information voluntarily provided",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: "#C6AC83" }} />
                    {item}
                  </li>
                ))}
              </ul>
            </Section>

            <Section title="3. How Information Would Be Used (Illustrative)">
              <p>In a real service context, submitted information would be used to:</p>
              <ul className="mt-4 space-y-2 pl-4">
                {[
                  "Prepare and deliver a tailored quotation",
                  "Communicate regarding the enquiry",
                  "Schedule and coordinate agreed appointments",
                  "Improve our services and customer experience",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: "#C6AC83" }} />
                    {item}
                  </li>
                ))}
              </ul>
            </Section>

            <Section title="4. Data Storage and Security (Illustrative)">
              <p>
                This is a portfolio concept website. No data submitted through the contact form is stored, transmitted or processed. Any submission simulates a form submission for demonstration purposes only.
              </p>
              <p className="mt-4">
                In a real service context, all personal data would be held securely and in accordance with the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018.
              </p>
            </Section>

            <Section title="5. Cookies and Tracking (Illustrative)">
              <p>
                This portfolio concept website does not use tracking cookies or analytics tools. In a real service context, cookies might be used to improve website performance and user experience, with appropriate consent mechanisms in place.
              </p>
            </Section>

            <Section title="6. Your Rights (Illustrative)">
              <p>Under UK GDPR, individuals would typically have the right to:</p>
              <ul className="mt-4 space-y-2 pl-4">
                {[
                  "Access personal data held about them",
                  "Request correction of inaccurate data",
                  "Request erasure of personal data",
                  "Object to processing of personal data",
                  "Data portability where applicable",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: "#C6AC83" }} />
                    {item}
                  </li>
                ))}
              </ul>
            </Section>

            <Section title="7. Contact and Portfolio Notice">
              <p>
                VELORA is a fictional brand created for portfolio demonstration by Alan Dsouza. This website is not a real operating business and does not provide real cleaning services.
              </p>
              <p className="mt-4">
                For questions about this portfolio project, please use the contact form on this site (which simulates a submission for demonstration purposes only).
              </p>
            </Section>
          </div>
        </div>
      </section>
    </>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t pt-8" style={{ borderColor: "#34352F" }}>
      <h2
        className="font-serif text-xl md:text-2xl mb-5"
        style={{ color: "#F5F1E9" }}
      >
        {title}
      </h2>
      {children}
    </div>
  );
}
