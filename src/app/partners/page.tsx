import Link from "next/link";
import { PageHeader, Section, SectionHeading } from "@/components/site/Section";
import {
  Landmark,
  Building2,
  FlaskConical,
  Users,
  ArrowRight,
} from "lucide-react";

export const metadata = {
  title: "Partners — BioRefiners",
  description:
    "Government, corporate, research and community partnerships powering India's circular bioeconomy.",
  openGraph: {
    title: "BioRefiners Partners",
  },
};

const GROUPS = [
  {
    icon: Landmark,
    title: "Government Partnerships",
    items: [
      "Municipal Corporations",
      "State Governments",
      "Agriculture Departments",
      "Panchayati Raj Institutions",
      "Urban Local Bodies",
      "Smart Cities",
      "Swachh Bharat Mission",
    ],
  },
  {
    icon: Building2,
    title: "Corporate Partnerships",
    items: [
      "ESG Programs",
      "Waste Management",
      "Carbon Projects",
      "Circular Economy",
      "Net Zero Strategies",
    ],
  },
  {
    icon: FlaskConical,
    title: "Research & Innovation",
    items: [
      "Agricultural Universities",
      "Research Institutions",
      "Technology Companies",
      "Biotechnology Labs",
      "Climate Organizations",
    ],
  },
  {
    icon: Users,
    title: "Become a Partner",
    items: [
      "Entrepreneurs",
      "SHGs & FPOs",
      "NGOs",
      "Municipal Operators",
      "Investors",
      "Technology Providers",
    ],
  },
];

export default function Partners() {
  return (
    <>
      <PageHeader
        eyebrow="Partners"
        title={
          <>
            Building the <span className="text-accent">circular network</span>{" "}
            together
          </>
        }
        description="From central ministries to village SHGs — every layer of India's economy has a role in the bioeconomy we're building."
      />

      <Section>
        <SectionHeading
          eyebrow="Our Network"
          title="Partnership across every layer"
        />
        <div className="grid gap-5 md:grid-cols-2">
          {GROUPS.map((g) => (
            <div
              key={g.title}
              className="relative overflow-hidden p-8 bg-card border border-border rounded-2xl"
            >
              <div className="mb-4 inline-grid h-12 w-12 place-items-center rounded-xl bg-leaf text-primary-foreground">
                <g.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-semibold">{g.title}</h3>
              <ul className="mt-4 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {g.items.map((i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-leaf" /> {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-3xl bg-primary p-10 text-center text-primary-foreground">
          <h3 className="font-display text-2xl font-bold sm:text-3xl">
            Ready to partner with us?
          </h3>
          <p className="mt-2 text-primary-foreground/85">
            Let's design the right collaboration model together.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground"
          >
            Start a conversation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>
    </>
  );
}
