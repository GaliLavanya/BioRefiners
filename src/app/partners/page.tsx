import Link from "next/link";
import { PageHeader, Section, SectionHeading } from "@/components/site/Section";
import {
  Landmark,
  Building2,
  FlaskConical,
  Users,
  ArrowRight,
} from "lucide-react";

// Import partner-specific unique images
import govImg from "@/assets/Government Partnerships.png";
import corpImg from "@/assets/Corporate Partnerships.png";
import researchImg from "@/assets/Research & Innovation Partners.png";
import partnerImg from "@/assets/Partner.png";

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
    image: govImg,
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
    image: corpImg,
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
    image: researchImg,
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
    image: partnerImg,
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
        <div className="grid gap-8 md:grid-cols-2">
          {GROUPS.map((g) => (
            <div
              key={g.title}
              className="group relative overflow-hidden bg-card border border-border rounded-2xl hover:shadow-soft hover:-translate-y-1 cursor-pointer transition-all duration-300"
            >
              {/* Cover Image (Fully Visible, aspect matching diagram) */}
              <div className="relative aspect-[3/2] overflow-hidden bg-white/20">
                <img
                  src={g.image.src}
                  alt={g.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 bg-secondary/80 rounded-xl text-leaf">
                    <g.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold transition-colors duration-300">
                    {g.title}
                  </h3>
                </div>
                <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {g.items.map((i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-leaf shrink-0" />{" "}
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>
              </div>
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
