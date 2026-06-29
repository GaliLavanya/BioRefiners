import { PageHeader, Section } from "@/components/site/Section";

export const metadata = {
  title: "Terms & Conditions — BioRefiners",
  description:
    "Official Terms & Conditions governing the use of BioRefiners' corporate websites, carbon credit portals, and circular economy services.",
  openGraph: {
    title: "Terms & Conditions — BioRefiners",
    description:
      "Read the terms governing the use of our websites, platforms, and services.",
  },
};

export default function TermsOfService() {
  return (
    <>
      <PageHeader
        eyebrow="Terms of Collaboration"
        title={
          <>
            Terms & <span className="text-accent">Conditions</span>
          </>
        }
        description="Last Updated: June 29, 2026. These Terms govern the use of our corporate websites, carbon credit portals, and circular economy services."
      />
      <Section>
        <div className="max-w-3xl mx-auto text-muted-foreground space-y-10">
          {/* Introductory Summary */}
          <div className="border-l-2 border-leaf pl-4 py-1">
            <p className="leading-relaxed text-sm sm:text-base text-foreground/80 font-medium">
              Welcome to the BioRefiners website. These Terms &amp; Conditions
              govern your access and use of our web platforms, corporate
              portals, biochar traceability tools, and ESG analytics services.
              By using our services, you agree to these terms in full. They
              establish a professional and transparent framework for
              collaboration with our farmers, enterprise clients, government
              bodies, and sustainability partners.
            </p>
          </div>

          {/* 1. Acceptance of Terms */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">
              1. Acceptance of Terms
            </h2>
            <p className="leading-relaxed text-sm sm:text-base">
              By accessing, browsing, or utilizing BioRefiners&apos; websites,
              logistics dispatch dashboards, or order portals, you confirm your
              acceptance of these Terms &amp; Conditions. If you are acting on
              behalf of a corporation, municipality, or cooperative, you warrant
              that you have the legal authority to bind that entity.
            </p>
            <p className="leading-relaxed text-sm sm:text-base">
              If you disagree with any portion of these Terms, you must cease
              all access to our platforms, decline to place orders for products,
              and delete any registered portal profiles.
            </p>
          </div>

          {/* 2. Scope of Services */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">
              2. Description of Services & Platforms
            </h2>
            <p className="leading-relaxed text-sm sm:text-base">
              BioRefiners develops, operates, and scales circular bioeconomy
              projects across India. Our offerings include:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>
                <strong className="text-foreground">
                  Circular Economy Solutions:
                </strong>{" "}
                Processing municipal, industrial, and agricultural organic waste
                streams into sustainable materials.
              </li>
              <li>
                <strong className="text-foreground">Bio-Products:</strong>{" "}
                Supplying certified biochar, organic fertilizers, and insect
                protein feed products to industrial buyers.
              </li>
              <li>
                <strong className="text-foreground">
                  Climate Technology Portal:
                </strong>{" "}
                Software systems for tracking logistics, village feedstock
                collection hubs, and biochar production runs.
              </li>
              <li>
                <strong className="text-foreground">
                  ESG Tracking & Auditing:
                </strong>{" "}
                Visualizing corporate carbon emissions reduction metrics,
                trace-to-source supply chains, and environmental impact audits.
              </li>
            </ul>
          </div>

          {/* 3. User Responsibilities */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">
              3. User Responsibilities
            </h2>
            <p className="leading-relaxed text-sm sm:text-base">
              When utilizing our digital platforms, portals, or website forms,
              you agree to:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>
                Provide accurate, complete, and updated company and personal
                registration records.
              </li>
              <li>
                Secure your user account credentials, including API keys and
                dashboard passwords.
              </li>
              <li>
                Verify the accuracy of waste logs, biomass volumes, or logistics
                manifests uploaded to our portals.
              </li>
              <li>
                Promptly report any system vulnerabilities or unauthorized
                account access to our support desk.
              </li>
            </ul>
          </div>

          {/* 4. Intellectual Property */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">
              4. Intellectual Property Rights
            </h2>
            <p className="leading-relaxed text-sm sm:text-base">
              All website layouts, logos, copywriting, graphics, software
              modules, databases, carbon modeling formulas, ESG audit templates,
              patents, trade secrets, and operational circular-economy methods
              belong exclusively to BioRefiners and its parent company
              ReatchAll.
            </p>
            <p className="leading-relaxed text-sm sm:text-base">
              These Terms do not grant you any license or right to copy, modify,
              distribute, reverse engineer, decompile, or lease any of our
              software, intellectual property, or branded elements without our
              prior written authorization.
            </p>
          </div>

          {/* 5. Acceptable Use Policy */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">
              5. Acceptable Use Policy
            </h2>
            <p className="leading-relaxed text-sm sm:text-base">
              You agree to use our digital tools only for legitimate business
              purposes. The following actions are strictly prohibited:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
              <li>
                <strong className="text-foreground">
                  Unauthorized Access:
                </strong>{" "}
                Attempting to probe our systems, bypass authentication screens,
                or scan server vulnerabilities.
              </li>
              <li>
                <strong className="text-foreground">
                  System Interference:
                </strong>{" "}
                Injecting scripts, viruses, or logic bombs that degrade the
                performance of our logistics dashboards.
              </li>
              <li>
                <strong className="text-foreground">Data Falsification:</strong>{" "}
                Uploading fraudulent biomass records, crop yield calculations,
                or fake emissions metrics to manipulate ESG rankings.
              </li>
              <li>
                <strong className="text-foreground">Misuse of Content:</strong>{" "}
                Scraping, harvesting, or extracting pricing lists, farmer data,
                or corporate contact lists from our portals.
              </li>
            </ul>
          </div>

          {/* 6. Carbon Credit & ESG Disclaimer */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">
              6. Carbon Credit & ESG Disclaimer
            </h2>
            <p className="leading-relaxed text-sm sm:text-base">
              Carbon credits, offset verifications, and ESG tracking statistics
              published by BioRefiners represent projections and estimations.
              Issuance, registry approval (e.g., Verra, Puro.earth), and trading
              values are subject to regulatory updates and third-party
              verification, and cannot be guaranteed.
            </p>
            <p className="leading-relaxed text-sm sm:text-base">
              BioRefiners provides auditable tracking details, but does not
              warrant that voluntary carbon markets will purchase offsets, or
              that specific environmental metrics will qualify for subsidies or
              legal exemptions.
            </p>
          </div>

          {/* 7. Third-Party Links */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">
              7. Third-Party Links Disclaimer
            </h2>
            <p className="leading-relaxed text-sm sm:text-base">
              Our websites and platforms may link to external tools,
              calculators, carbon market registries, or ESG portals run by
              independent entities. BioRefiners does not review, verify,
              control, or take responsibility for the accuracy, policies, or
              services of any third-party websites. Use of external sites is at
              your own risk.
            </p>
          </div>

          {/* 8. Limitation of Liability */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">
              8. Limitation of Liability
            </h2>
            <p className="leading-relaxed text-sm sm:text-base">
              To the maximum extent permitted by governing laws, BioRefiners,
              its directors, operational divisions, and parent company
              ReatchAll, shall not be held liable for any direct, indirect,
              incidental, special, consequential, or punitive damages.
            </p>
            <p className="leading-relaxed text-sm sm:text-base">
              This limitation covers losses related to crop yields, fertilizer
              efficiency, project delays, website outages, carbon offset
              decertification, or lost business opportunities, even if we were
              advised of such potential issues.
            </p>
          </div>

          {/* 9. Availability Disclaimer */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">
              9. Information & Availability Disclaimer
            </h2>
            <p className="leading-relaxed text-sm sm:text-base">
              All carbon metrics calculators, biomass estimations, agricultural
              advice, and circular economy articles are provided &quot;as
              is&quot; for informational reference only. We make no warranty
              that our platforms will operate uninterrupted, without error, or
              be completely free of network lag, and we reserve the right to
              suspend services for maintenance.
            </p>
          </div>

          {/* 10. Account Suspension & Termination */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">
              10. Account Suspension & Termination
            </h2>
            <p className="leading-relaxed text-sm sm:text-base">
              We reserve the right, without prior notification or liability, to
              suspend, disable, or delete your portal access if we detect breach
              of our acceptable use guidelines, submission of fraudulent ESG
              logs, non-payment of commercial invoices, or attempts to
              compromise platform security.
            </p>
          </div>

          {/* 11. Governing Law */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">
              11. Governing Law & Jurisdiction
            </h2>
            <p className="leading-relaxed text-sm sm:text-base">
              These Terms &amp; Conditions shall be governed by, construed, and
              enforced in accordance with the laws of India. Any dispute,
              controversy, or litigation arising from your access to our
              portals, products, or contracts shall be subject to the exclusive
              jurisdiction of the state and federal courts located in Hyderabad,
              Telangana, India.
            </p>
          </div>

          {/* 12. Changes to Terms */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">
              12. Changes to Terms & Conditions
            </h2>
            <p className="leading-relaxed text-sm sm:text-base">
              BioRefiners reserves the right to modify these Terms &amp;
              Conditions at any time. Changes become effective immediately upon
              publishing. Your continued logging into our logistics nodes or ESG
              portals constitutes binding agreement to the updated Terms.
            </p>
          </div>

          {/* 13. Legal Inquiries & Notices */}
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-foreground">
              13. Legal Inquiries & Notices
            </h2>
            <p className="leading-relaxed text-sm sm:text-base">
              For all legal notices, compliance audits, trademark clearances, or
              contract disputes, please contact our legal counsel:
            </p>
            <div className="mt-3 p-5 rounded-2xl border border-border bg-card space-y-1 text-sm sm:text-base">
              <p className="font-semibold text-foreground">
                BioRefiners Legal & Compliance Team
              </p>
              <p>
                Email:{" "}
                <a
                  href="mailto:legal@biorefiners.com"
                  className="text-leaf hover:underline"
                >
                  legal@biorefiners.com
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
