import { PageHeader, Section } from "@/components/site/Section";

export const metadata = {
  title: "Privacy Policy — BioRefiners",
  description:
    "Official Data Protection and Privacy Policy for BioRefiners. Read about our commitment to global compliance, data transparency, and secure ESG auditing.",
  openGraph: {
    title: "Privacy Policy — BioRefiners",
    description:
      "Read about our commitment to global compliance, data transparency, and secure ESG auditing.",
  },
};

export default function PrivacyPolicy() {
  return (
    <>
      <PageHeader
        eyebrow="Data Protection"
        title={
          <>
            Privacy <span className="text-accent">Policy</span>
          </>
        }
        description="Last Updated: June 29, 2026. This Privacy Statement is designed in accordance with global data regulations (GDPR, DPDP Act) to detail how we secure and manage your data."
      />
      <Section>
        <div className="max-w-3xl mx-auto text-muted-foreground space-y-10">
          {/* Introductory Summary */}
          <div className="border-l-2 border-leaf pl-4 py-1">
            <p className="leading-relaxed text-sm sm:text-base text-foreground/80 font-medium">
              This Privacy Policy explains how BioRefiners collects, uses,
              protects, and shares information gathered from our website
              visitors, enterprise clients, government partners, investors, and
              platform users. We are dedicated to ensuring that your data is
              handled with the highest standards of transparency,
              confidentiality, and regulatory compliance in support of our
              circular bioeconomy services.
            </p>
          </div>

          {/* 1. Introduction */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">
              1. Introduction & Scope
            </h2>
            <p className="leading-relaxed text-sm sm:text-base">
              At BioRefiners (managed by ReatchAll), we respect your data and
              prioritize your privacy. This Privacy Policy describes the rules
              and guidelines governing data processing when you visit our
              website, utilize our SaaS carbon logging systems, coordinate farm
              feedstock shipments, or buy our bio-products.
            </p>
            <p className="leading-relaxed text-sm sm:text-base">
              This policy applies globally to all customers, farmers, partners,
              contractors, and site visitors. In this document,
              &quot;BioRefiners&quot;, &quot;we&quot;, &quot;us&quot;, or
              &quot;our&quot; refers to BioRefiners Limited and its corporate
              parent, subsidiaries, and affiliates.
            </p>
          </div>

          {/* 2. Information Collected */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">
              2. Information We Collect
            </h2>
            <p className="leading-relaxed text-sm sm:text-base">
              We collect personal, business, and technical details to run our
              circular bioeconomy platform:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>
                <strong className="text-foreground">
                  Information Provided Directly:
                </strong>{" "}
                Your name, phone number, email address, corporate role, physical
                farm or plant coordinates, compost batch numbers, and delivery
                logs.
              </li>
              <li>
                <strong className="text-foreground">
                  Indirect & Supply Chain Data:
                </strong>{" "}
                Biomass delivery weights, agricultural yields, truck license
                details, compost temperature logs, and carbon credit
                allocations.
              </li>
              <li>
                <strong className="text-foreground">
                  Automated System Logs:
                </strong>{" "}
                Device profiles, browser agents, operating systems, referring
                URLs, and website navigation paths.
              </li>
            </ul>
          </div>

          {/* 3. How We Use Information */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">
              3. Purpose & Legal Basis for Processing
            </h2>
            <p className="leading-relaxed text-sm sm:text-base">
              We process data under the following legitimate legal bases:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>
                <strong className="text-foreground">Consent:</strong> For
                marketing updates, corporate alerts, and optional cookies.
              </li>
              <li>
                <strong className="text-foreground">
                  Contractual Necessity:
                </strong>{" "}
                For managing supply chains, executing payments, and completing
                product deliveries.
              </li>
              <li>
                <strong className="text-foreground">Legal Obligations:</strong>{" "}
                For environmental compliance auditing, tax reporting, and
                registry reviews.
              </li>
              <li>
                <strong className="text-foreground">
                  Legitimate Business Interest:
                </strong>{" "}
                For optimizing waste-processing routes, improving dashboard
                analytics, and guarding against fraud.
              </li>
            </ul>
          </div>

          {/* 4. Cookies & Analytics */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">
              4. Cookies & Analytics
            </h2>
            <p className="leading-relaxed text-sm sm:text-base">
              We use functional, analytical, and performance cookies to track
              website performance and remember login tokens.
            </p>
            <p className="leading-relaxed text-sm sm:text-base">
              You can configure your browser to reject cookies. However, please
              note that some portal modules (like our real-time carbon offsets
              calculator) require active cookies to maintain secure sessions.
            </p>
          </div>

          {/* 5. Data Security */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">
              5. Data Security Measures
            </h2>
            <p className="leading-relaxed text-sm sm:text-base">
              We implement industry-grade technical safeguards to defend your
              data. This includes secure database encryption, TLS/HTTPS web
              connections, Multi-Factor Authentication (MFA) requirements for
              administrative accounts, firewalled networks, and regular software
              patches.
            </p>
            <p className="leading-relaxed text-sm sm:text-base">
              While we work diligently to secure our platforms, no database is
              100% immune to unauthorized intrusions, and we cannot guarantee
              complete security.
            </p>
          </div>

          {/* 6. Information Sharing */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">
              6. Information Disclosure & Sharing
            </h2>
            <p className="leading-relaxed text-sm sm:text-base">
              We do not trade, monetize, or lease your personal or business
              data. We only share information with:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>
                <strong className="text-foreground">Service Providers:</strong>{" "}
                Hosting firms, SMS/email alerts services, payment processors,
                and delivery partners under confidentiality agreements.
              </li>
              <li>
                <strong className="text-foreground">
                  Carbon Registries & Verifiers:
                </strong>{" "}
                Third-party environmental auditors and credit registries (e.g.,
                Verra) to confirm project credibility.
              </li>
              <li>
                <strong className="text-foreground">
                  Judicial & State Authorities:
                </strong>{" "}
                When forced under environmental laws, subpoenas, or auditing
                regulations.
              </li>
            </ul>
          </div>

          {/* 7. Data Retention */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">
              7. Data Retention Policy
            </h2>
            <p className="leading-relaxed text-sm sm:text-base">
              We store your information only as long as necessary to complete
              commercial projects, maintain historical logs, or comply with tax
              rules.
            </p>
            <p className="leading-relaxed text-sm sm:text-base">
              Note that certain carbon offsets tracking details must be archived
              for up to 10–20 years to maintain voluntary registry compliance.
              When no longer required, data is permanently scrubbed.
            </p>
          </div>

          {/* 8. Your Rights */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">
              8. Your Rights & Choices
            </h2>
            <p className="leading-relaxed text-sm sm:text-base">
              You have specific rights regarding your personal and corporate
              profile data:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>
                The right to access and copy your stored personal profiles.
              </li>
              <li>
                The right to rectify incorrect contact details or farm location
                coordinates.
              </li>
              <li>
                The right to request deletion of your account, subject to
                ongoing contracts or tax guidelines.
              </li>
              <li>
                The right to object to data processing and withdraw consent for
                marketing notifications.
              </li>
            </ul>
          </div>

          {/* 9. Third-Party Links */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">
              9. Third-Party Links
            </h2>
            <p className="leading-relaxed text-sm sm:text-base">
              Our websites and ESG dashboards may contain hyperlinks to external
              sites run by industry partners, governmental commissions, or news
              groups. BioRefiners has no operational control over the content,
              cookies, or privacy policies of outside sites, and does not accept
              liability for their terms.
            </p>
          </div>

          {/* 10. Children's Privacy */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">
              10. Children&apos;s Privacy
            </h2>
            <p className="leading-relaxed text-sm sm:text-base">
              Our portals and circular bioeconomy services are tailored for
              adult logistics managers, farmers, municipalities, corporate
              buyers, and professional investors. We do not solicit, compile, or
              maintain any information from individuals under the age of 18.
            </p>
          </div>

          {/* 11. Policy Changes */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">
              11. Changes to this Policy
            </h2>
            <p className="leading-relaxed text-sm sm:text-base">
              We reserve the right to modify this Privacy Policy in response to
              shifting regulatory codes, service modifications, or platform
              additions. The updated date will be noted at the top. We recommend
              reviewing this page periodically to remain informed of our privacy
              operations.
            </p>
          </div>

          {/* 12. Contact & Grievance Officer */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">
              12. Contact & Grievance Officer
            </h2>
            <p className="leading-relaxed text-sm sm:text-base">
              For data requests, update inquiries, or privacy-related
              complaints, please reach out to our legal department:
            </p>
            <div className="mt-3 p-5 rounded-2xl border border-border bg-card space-y-1 text-sm sm:text-base">
              <p className="font-semibold text-foreground">
                BioRefiners Data Protection Officer (DPO)
              </p>
              <p>
                Email:{" "}
                <a
                  href="mailto:privacy@biorefiners.com"
                  className="text-leaf hover:underline"
                >
                  privacy@biorefiners.com
                </a>{" "}
                /{" "}
                <a
                  href="mailto:info@biorefiners.com"
                  className="text-leaf hover:underline"
                >
                  info@biorefiners.com
                </a>
              </p>
              <p>
                Phone:{" "}
                <a
                  href="tel:+919676563991"
                  className="text-leaf hover:underline"
                >
                  +91 9676563991
                </a>
              </p>
              <p>
                Address: Unit No: 303 B, 3rd Floor, New Mark House, Plot No: 56,
                Patrika Nagar, Madhapur Village, Sherlingampally Mandal,
                Hyderabad - 500081.
              </p>
            </div>
          </div>

          {/* Footer Copyright */}
          <div className="pt-8 border-t border-border text-center text-xs text-muted-foreground">
            Copyright © ReatchAll. All Rights Reserved.
          </div>
        </div>
      </Section>
    </>
  );
}
