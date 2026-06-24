import { PageHeader, Section } from "@/components/site/Section";
import {
  Wheat,
  Beef,
  Fish,
  Milk,
  Factory,
  Building2,
  Cpu,
  Leaf,
} from "lucide-react";

export const metadata = {
  title: "Industries — BioRefiners",
  description:
    "Serving agriculture, poultry, aquaculture, dairy, food processing, municipal corporations, smart cities and ESG.",
  openGraph: {
    title: "BioRefiners Industries",
  },
};

const INDUSTRIES = [
  {
    icon: Wheat,
    title: "Agriculture",
    desc: "Helping farmers convert crop residue and bio-waste into income.",
  },
  {
    icon: Beef,
    title: "Poultry",
    desc: "Sustainable litter and by-product management with full traceability.",
  },
  {
    icon: Fish,
    title: "Aquaculture",
    desc: "Premium insect protein replacing fishmeal for sustainable feed.",
  },
  {
    icon: Milk,
    title: "Dairy",
    desc: "Nutrient recovery, effluent treatment and renewable energy generation.",
  },
  {
    icon: Factory,
    title: "Food Processing",
    desc: "Zero-waste manufacturing solutions and bio-product valorization.",
  },
  {
    icon: Building2,
    title: "Municipal Corporations",
    desc: "Smart waste infrastructure — segregation, processing and monitoring.",
  },
  {
    icon: Cpu,
    title: "Smart Cities",
    desc: "Circular economy implementation embedded into urban operating systems.",
  },
  {
    icon: Leaf,
    title: "ESG & Sustainability",
    desc: "Measurable environmental impact with audit-grade reporting.",
  },
];

export default function Industries() {
  return (
    <>
      <PageHeader
        eyebrow="Industries"
        title={
          <>
            Built for the sectors driving{" "}
            <span className="text-accent">India's transition</span>
          </>
        }
        description="From smallholder farms to smart cities — eight industries powered by our circular platform."
      />
      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((i) => (
            <div
              key={i.title}
              className="relative overflow-hidden p-6 bg-card border border-border rounded-2xl"
            >
              <div className="mb-4 inline-grid h-12 w-12 place-items-center rounded-xl bg-leaf text-primary-foreground">
                <i.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-semibold">{i.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{i.desc}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
