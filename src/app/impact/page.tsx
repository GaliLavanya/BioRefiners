import { PageHeader, Section, SectionHeading } from "@/components/site/Section";
import {
  Recycle,
  Sparkles,
  Building2,
  Trees,
  CloudRain,
  Wheat,
  Sun,
  Briefcase,
  Leaf,
  Droplets,
  HeartHandshake,
} from "lucide-react";

import sdgZeroHunger from "@/assets/sdg-zero-hunger.png";
import sdgCleanWater from "@/assets/sdg-clean-water.png";
import sdgCleanEnergy from "@/assets/sdg-clean-energy.png";
import sdgDecentWork from "@/assets/sdg-decent-work.png";
import sdgResponsibleConsumption from "@/assets/sdg-responsible-consumption.png";
import sdgClimateAction from "@/assets/sdg-climate-action.png";
import sdgLifeOnLand from "@/assets/sdg-life-on-land.png";
import sdgPartnerships from "@/assets/sdg-partnerships.png";

export const metadata = {
  title: "Impact — BioRefiners",
  description:
    "Waste to wealth, Swachh Bharat, Clean City, Green Village, carbon reduction, ESG and SDG impact.",
  openGraph: {
    title: "BioRefiners Impact",
  },
};

const PROGRAMS = [
  {
    icon: Sparkles,
    title: "Swachh Bharat Mission",
    desc: "Reducing waste, improving sanitation, building sustainable infrastructure.",
  },
  {
    icon: Building2,
    title: "Clean City Initiative",
    desc: "Reducing landfill dependence, increasing recycling, greener urban environments.",
  },
  {
    icon: Trees,
    title: "Green Village Initiative",
    desc: "Cleanliness, organic agriculture, rural employment, climate resilience.",
  },
  {
    icon: CloudRain,
    title: "Carbon Reduction",
    desc: "Measurable methane reduction and carbon-removal projects at scale.",
  },
];

const SDGS = [
  { icon: Wheat, label: "Zero Hunger", image: sdgZeroHunger },
  { icon: Droplets, label: "Clean Water", image: sdgCleanWater },
  { icon: Sun, label: "Affordable Clean Energy", image: sdgCleanEnergy },
  { icon: Briefcase, label: "Decent Work", image: sdgDecentWork },
  {
    icon: Recycle,
    label: "Responsible Consumption",
    image: sdgResponsibleConsumption,
  },
  { icon: CloudRain, label: "Climate Action", image: sdgClimateAction },
  { icon: Leaf, label: "Life on Land", image: sdgLifeOnLand },
  { icon: HeartHandshake, label: "Partnerships", image: sdgPartnerships },
];

export default function Impact() {
  return (
    <>
      <PageHeader
        eyebrow="Impact"
        title={
          <>
            Turning environmental challenges into{" "}
            <span className="text-accent">economic opportunity</span>
          </>
        }
        description="Measurable outcomes across emissions, livelihoods, soil health and circular infrastructure."
      />

      <Section>
        <SectionHeading
          eyebrow="National Programs"
          title="Aligned with India's flagship missions"
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {PROGRAMS.map((p) => (
            <div
              key={p.title}
              className="group relative overflow-hidden p-8 bg-card border border-border rounded-2xl hover:shadow-soft hover:-translate-y-1 cursor-pointer transition-all duration-300"
            >
              <p.icon className="h-8 w-8 text-leaf transition-transform duration-300 group-hover:scale-110" />
              <h3 className="mt-4 font-display text-xl font-semibold transition-colors duration-300 group-hover:text-leaf">
                {p.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <div>
        <Section>
          <SectionHeading
            align="center"
            title={
              <>
                Contributing to{" "}
                <span className="text-leaf">
                  8 Sustainable Development Goals
                </span>
              </>
            }
            description="Our work measurably advances global goals for people and planet."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SDGS.map((s) => (
              <div
                key={s.label}
                className="relative overflow-hidden rounded-2xl border border-border group h-48 flex flex-col justify-end p-6 hover:shadow-soft hover:-translate-y-1 cursor-pointer transition-all duration-300"
              >
                <img
                  src={s.image.src}
                  alt={s.label}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />

                {/* Vignette Overlay for Title Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent transition-opacity duration-300 group-hover:opacity-90" />

                <div className="relative z-10 flex flex-col items-start gap-2">
                  <div className="grid h-8 w-8 place-items-center rounded-lg bg-accent text-accent-foreground">
                    <s.icon className="h-4 w-4" />
                  </div>
                  <div className="text-sm font-bold tracking-tight text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                    {s.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>
      </div>
    </>
  );
}
