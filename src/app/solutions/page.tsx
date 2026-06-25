import { PageHeader, Section, SectionHeading } from "@/components/site/Section";
import {
  Wheat,
  Trash2,
  Beef,
  Milk,
  Building2,
  Factory,
  Award,
  ChevronRight,
} from "lucide-react";

// Import unique solutions cover images
import solAgri from "@/assets/Agricultural waste management.png";
import solFood from "@/assets/Food Waste.png";
import solPoultry from "@/assets/poultry.png";
import solDairy from "@/assets/Dairy.png";
import solMuni from "@/assets/municipal.png";
import solIndustrial from "@/assets/Industrial BioWaste Management.png";
import solCarbon from "@/assets/CarbanSolutions.png";

export const metadata = {
  title: "Solutions — BioRefiners",
  description:
    "End-to-end waste management solutions across agriculture, food, poultry, dairy, municipal and industrial bio-waste.",
  openGraph: {
    title: "BioRefiners Solutions",
  },
};

const SOLUTIONS = [
  {
    icon: Wheat,
    color: "leaf",
    title: "Agricultural Waste Management",
    image: solAgri,
    challenge:
      "India generates 500M+ tons of crop residue annually. Farmers often burn it — no buyers, high transport cost, no local processing.",
    impact: [
      "Air pollution & soil degradation",
      "Carbon emissions",
      "Economic losses",
    ],
    solution: [
      "Village collection centers",
      "Regional processing hubs",
      "Biochar production",
      "Organic fertilizer",
      "Carbon credit generation",
      "Additional farmer income",
    ],
  },
  {
    icon: Trash2,
    color: "leaf",
    title: "Food Waste Management",
    image: solFood,
    challenge:
      "Hotels, restaurants, supermarkets and food processors generate enormous food waste — high disposal costs, odor, regulatory burden and methane emissions.",
    impact: [
      "Disposal costs",
      "Odor issues",
      "Compliance burden",
      "Methane emissions",
    ],
    solution: [
      "Collection network",
      "BSF processing",
      "Biogas generation",
      "Composting",
      "Carbon accounting",
      "Zero-waste programs",
    ],
  },
  {
    icon: Beef,
    color: "leaf",
    title: "Poultry Waste Management",
    image: solPoultry,
    challenge:
      "Poultry farms generate large volumes of litter and by-products that require compliant, sustainable processing.",
    impact: [
      "Environmental concerns",
      "Disposal logistics",
      "Biosecurity risk",
    ],
    solution: [
      "Litter collection",
      "BSF protein conversion",
      "Organic fertilizer",
      "Energy recovery",
    ],
  },
  {
    icon: Milk,
    color: "leaf",
    title: "Dairy Waste Management",
    image: solDairy,
    challenge:
      "Dairy effluent and by-products represent both an environmental liability and an unrecovered nutrient stream.",
    impact: ["Water pollution", "Methane emissions", "Lost nutrients"],
    solution: [
      "Effluent processing",
      "Nutrient recovery",
      "Biogas generation",
      "Energy reuse",
    ],
  },
  {
    icon: Building2,
    color: "leaf",
    title: "Municipal Waste Management",
    image: solMuni,
    challenge:
      "Municipalities face landfill overflow, rising collection costs, methane emissions and public-health concerns.",
    impact: [
      "Landfill overflow",
      "Rising costs",
      "Methane emissions",
      "Public health",
    ],
    solution: [
      "Waste segregation",
      "Organic processing",
      "Bio-CNG production",
      "Carbon credits",
      "Data-driven monitoring",
      "Smart-city implementation",
    ],
  },
  {
    icon: Factory,
    color: "leaf",
    title: "Industrial Bio-Waste Management",
    image: solIndustrial,
    challenge:
      "Industrial bio-residues require compliant, traceable and economically viable processing at scale.",
    impact: ["Compliance pressure", "Disposal cost", "Reputation risk"],
    solution: [
      "On-site processing",
      "Resource recovery",
      "ESG reporting",
      "Carbon accounting",
    ],
  },
  {
    icon: Award,
    color: "gold",
    title: "Carbon Solutions",
    image: solCarbon,
    challenge:
      "Organizations need measurable, verifiable pathways to net-zero — from emissions accounting to credit monetization.",
    impact: [
      "Net-zero commitments",
      "Disclosure requirements",
      "Stakeholder demand",
    ],
    solution: [
      "Carbon removal projects",
      "Methane reduction",
      "Regenerative agriculture",
      "Biochar projects",
      "Verification & monetization",
    ],
  },
];

export default function Solutions() {
  return (
    <>
      <PageHeader
        eyebrow="Solutions"
        title={
          <>
            Seven waste streams.{" "}
            <span className="text-accent">One platform.</span>
          </>
        }
        description="End-to-end solutions that convert organic waste into products, energy and carbon assets — designed for governments, corporates and producers."
      />

      <Section>
        <div className="grid gap-8 grid-cols-1">
          {SOLUTIONS.map((s, idx) => (
            <article
              key={s.title}
              className="group relative overflow-hidden bg-card border border-border rounded-2xl hover:shadow-soft hover:-translate-y-1.5 cursor-pointer transition-all duration-500 opacity-0 animate-fadeIn flex flex-col md:flex-row items-stretch"
              style={{
                animationDelay: `${idx * 100}ms`,
                animationFillMode: "forwards",
              }}
            >
              {/* Left Side: Image container using object-contain and white background to prevent diagram cut-off */}
              <div className="relative md:w-[35%] shrink-0 overflow-hidden bg-white border-b md:border-b-0 md:border-r border-border min-h-[240px] flex items-center justify-center p-6">
                <img
                  src={s.image.src}
                  alt={s.title}
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              {/* Right Side: Content details */}
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                <div>
                  {/* Header with Icon, Stream No, and Title */}
                  <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border/60">
                    <div className="p-3 bg-secondary/80 rounded-2xl text-leaf shrink-0">
                      <s.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground font-mono">
                        STREAM 0{idx + 1}
                      </div>
                      <h2 className="font-display text-xl font-bold leading-tight text-foreground mt-0.5">
                        {s.title}
                      </h2>
                    </div>
                  </div>

                  {/* Challenge and Solution Side-by-Side Grid */}
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-leaf font-mono">
                        The Challenge
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                        {s.challenge}
                      </p>
                      <ul className="mt-3 space-y-1.5 text-xs">
                        {s.impact.map((i) => (
                          <li
                            key={i}
                            className="flex items-center gap-2 text-muted-foreground"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-destructive shrink-0" />{" "}
                            <span>{i}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-leaf font-mono">
                        Our Solution
                      </h3>
                      <ul className="mt-2 space-y-1.5 text-xs">
                        {s.solution.map((sol) => (
                          <li key={sol} className="flex items-start gap-2">
                            <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-leaf" />
                            <span className="leading-relaxed text-foreground/90 font-medium">
                              {sol}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* RURAL CLEANLINESS SECTION */}
      <div className="bg-secondary/40 border-t border-border">
        <Section>
          <SectionHeading
            eyebrow="Rural Cleanliness Program"
            title={
              <>
                Cleaner Villages.{" "}
                <span className="text-leaf">Healthier Communities.</span>
              </>
            }
            description="BioRefiners works directly with local rural institutions to establish waste-free environments and self-sustaining micro-bioeconomies."
          />
          <div className="mb-8 p-6 bg-card border border-border rounded-3xl">
            <h3 className="font-display text-xl font-bold mb-3">
              Our Collaborations
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We coordinate with{" "}
              <strong className="text-foreground">
                Panchayats, Self-Help Groups (SHGs), Farmer Producer
                Organizations (FPOs), Farmer Groups, and Rural Entrepreneurs
              </strong>{" "}
              to implement distributed, local waste processing networks. This
              transfers economic value directly back to the villages.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              {
                title: "Village Collection Centers",
                desc: "Local collection points managed by farmer groups for agricultural and domestic organic residues.",
              },
              {
                title: "Community Composting",
                desc: "Jointly operated municipal and community units producing premium organic soil amendments.",
              },
              {
                title: "Local Bio-Refineries",
                desc: "Small-scale decentralized processing units converting regional agricultural waste into biochar and energy.",
              },
              {
                title: "Employment Opportunities",
                desc: "Creating green jobs locally, boosting rural household incomes, and training youth in clean-tech operations.",
              },
              {
                title: "Waste-Free Villages",
                desc: "Working towards zero-landfill villages by closing the loop on agricultural, household, and cattle waste.",
              },
            ].map((c, i) => (
              <div
                key={c.title}
                className="relative overflow-hidden p-6 bg-card border border-border rounded-2xl flex flex-col justify-between hover:shadow-soft hover:-translate-y-1 cursor-pointer transition-all duration-300 group"
              >
                <div>
                  <div className="text-xs font-semibold text-leaf uppercase tracking-wider mb-2 font-mono">
                    0{i + 1}
                  </div>
                  <h4 className="font-display text-base font-bold mb-2 group-hover:text-leaf transition-colors duration-300">
                    {c.title}
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {c.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Section>
      </div>
    </>
  );
}
