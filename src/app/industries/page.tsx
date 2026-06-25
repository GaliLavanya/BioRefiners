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

// Import industry-specific unique images
import indAgri from "@/assets/Agriculture.png";
import indPoultry from "@/assets/poultry.png";
import indAqua from "@/assets/Aquaculture.png";
import indDairy from "@/assets/Dairy.png";
import indFood from "@/assets/food.png";
import indMuni from "@/assets/municipal.png";
import indSmartCities from "@/assets/smartcities.png";
import indESG from "@/assets/esg andd sustainabulity.png";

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
    image: indAgri,
    desc: "Helping farmers convert crop residue and bio-waste into income.",
  },
  {
    icon: Beef,
    title: "Poultry",
    image: indPoultry,
    desc: "Sustainable litter and by-product management with full traceability.",
  },
  {
    icon: Fish,
    title: "Aquaculture",
    image: indAqua,
    desc: "Premium insect protein replacing fishmeal for sustainable feed.",
  },
  {
    icon: Milk,
    title: "Dairy",
    image: indDairy,
    desc: "Nutrient recovery, effluent treatment and renewable energy generation.",
  },
  {
    icon: Factory,
    title: "Food Processing",
    image: indFood,
    desc: "Zero-waste manufacturing solutions and bio-product valorization.",
  },
  {
    icon: Building2,
    title: "Municipal Corporations",
    image: indMuni,
    desc: "Smart waste infrastructure — segregation, processing and monitoring.",
  },
  {
    icon: Cpu,
    title: "Smart Cities",
    image: indSmartCities,
    desc: "Circular economy implementation embedded into urban operating systems.",
  },
  {
    icon: Leaf,
    title: "ESG & Sustainability",
    image: indESG,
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
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((i) => (
            <div
              key={i.title}
              className="group relative overflow-hidden bg-card border border-border rounded-2xl hover:shadow-soft hover:-translate-y-1 cursor-pointer transition-all duration-300"
            >
              {/* Cover Image (Fully Visible, aspect matching diagram) */}
              <div className="relative aspect-[3/2] overflow-hidden bg-white/20">
                <img
                  src={i.image.src}
                  alt={i.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="mb-4 inline-grid h-10 w-10 place-items-center rounded-xl bg-leaf/10 text-leaf">
                  <i.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-semibold transition-colors duration-300 group-hover:text-leaf">
                  {i.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {i.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
