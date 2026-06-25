import {
  PageHeader,
  Section,
  SectionHeading,
  FeatureCard,
} from "@/components/site/Section";
import { Compass, Eye, Rocket, Users, Sparkles } from "lucide-react";
import agImg from "@/assets/about-natural.png";

export const metadata = {
  title: "About BioRefiners — Our Story, Vision & Mission",
  description:
    "Building India's largest circular bioeconomy platform — bridging waste management with agriculture, energy and carbon markets.",
  openGraph: {
    title: "About BioRefiners",
    description: "Our story, vision, mission and leadership.",
  },
};

export default function About() {
  const getInitials = (name: string) => {
    const parts = name.split(" ").filter((p) => !p.includes("."));
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title={
          <>
            Bridging waste & <span className="text-accent">opportunity</span>
          </>
        }
        description="BioRefiners was founded to bridge the gap between India's largest waste challenge and the rising demand for sustainable resources across agriculture, feed, energy and carbon markets."
      />

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Our Story"
              title={
                <>
                  From challenge to{" "}
                  <span className="text-leaf">circular platform</span>
                </>
              }
            />
            <p className="text-base leading-relaxed text-muted-foreground">
              India faces one of the world's largest waste and biomass
              management challenges. At the same time, agriculture, animal feed,
              renewable energy and carbon markets are demanding sustainable
              resources at unprecedented scale.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              BioRefiners was founded to build the bridge — the country's
              largest circular bioeconomy platform where every waste stream
              becomes a valuable resource.
            </p>
          </div>
          <div className="relative overflow-hidden rounded-3xl border border-border">
            <img
              src={agImg.src}
              alt="Indian farmland at sunset"
              width={1600}
              height={1000}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </Section>

      <div className="bg-secondary/40">
        <Section>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="relative overflow-hidden p-8 bg-card border border-border rounded-2xl">
              <Eye className="h-8 w-8 text-leaf" />
              <h3 className="mt-4 font-display text-2xl font-bold">Vision</h3>
              <p className="mt-3 text-muted-foreground">
                To become the world's leading circular bioeconomy platform —
                transforming waste into sustainable products, carbon assets and
                economic opportunity.
              </p>
            </div>
            <div className="relative overflow-hidden p-8 bg-card border border-border rounded-2xl">
              <Compass className="h-8 w-8 text-leaf" />
              <h3 className="mt-4 font-display text-2xl font-bold">Mission</h3>
              <p className="mt-3 text-muted-foreground">
                To process over 10 million tons of organic waste annually and
                create measurable environmental, social and economic impact
                across India.
              </p>
            </div>
          </div>
        </Section>
      </div>

      <Section>
        <SectionHeading
          eyebrow="Why BioRefiners"
          title={
            <>
              More than <span className="text-leaf">waste management</span>
            </>
          }
          description="We don't just dispose. We don't just process. We build bioeconomies — with multiple revenue streams from every single waste stream."
        />
        <div className="grid gap-5 md:grid-cols-3">
          <FeatureCard
            icon={Rocket}
            title="Bioeconomy Builders"
            description="Most companies process waste. We build the surrounding economy — collection, processing, products and markets."
          />
          <FeatureCard
            icon={Sparkles}
            title="Multi-Revenue Model"
            description="One waste stream becomes fertilizer, protein, biochar, energy and carbon credits — diversified value."
          />
          <FeatureCard
            icon={Users}
            title="Inclusive Network"
            description="Working with farmers, FPOs, SHGs, panchayats and municipalities — value flows back to local communities."
          />
        </div>
      </Section>

      {/* LEADERSHIP TEAM */}
      <Section>
        <SectionHeading
          eyebrow="Leadership"
          title={
            <>
              Our <span className="text-leaf">Leadership Team</span>
            </>
          }
          description="A team of climate entrepreneurs, engineers, and infrastructure operators scaling the circular bioeconomy."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              name: "Dr. Arjan Singh",
              role: "Co-Founder & CEO",
              bio: "Former Cleantech investor with a PhD in Biochemical Engineering. 15+ years experience in green energy investments.",
            },
            {
              name: "Priya Sharma",
              role: "Chief Technology Officer",
              bio: "Former VP of Engineering at a leading ESG platform. Expert in IoT systems, SaaS modeling, and climate tech integrations.",
            },
            {
              name: "Rajesh Verma",
              role: "Chief Operations Officer",
              bio: "20+ years of setting up large-scale waste management and agricultural supply chain infrastructure across India.",
            },
          ].map((m) => (
            <div
              key={m.name}
              className="group relative overflow-hidden p-6 bg-card border border-border rounded-2xl hover:shadow-soft hover:-translate-y-1 cursor-pointer transition-all duration-300"
            >
              {/* Initials-based Avatar with gradient ring */}
              <div className="relative mb-6 h-14 w-14 flex items-center justify-center rounded-full bg-gradient-to-br from-leaf to-accent p-[2px] shadow-sm group-hover:scale-105 transition-transform duration-300">
                <div className="h-full w-full rounded-full bg-card flex items-center justify-center text-sm font-bold text-foreground">
                  {getInitials(m.name)}
                </div>
              </div>

              <h3 className="font-display text-lg font-bold transition-colors duration-300 group-hover:text-leaf">
                {m.name}
              </h3>
              <p className="text-xs font-semibold text-leaf uppercase tracking-wider mt-1">
                {m.role}
              </p>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {m.bio}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* ADVISORY BOARD */}
      <div className="bg-secondary/40">
        <Section>
          <SectionHeading
            eyebrow="Advisors"
            title={
              <>
                Our <span className="text-leaf">Advisory Board</span>
              </>
            }
            description="Expert guidance in agricultural science, ESG regulations, and climate finance."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                name: "Dr. Ramesh Chenoy",
                role: "Agricultural Scientist & Soil Expert",
                desc: "Advisor on soil organic carbon and compost quality assurance. Pioneer in biochar application research.",
              },
              {
                name: "Smita Patel",
                role: "Circular Economy Advisor",
                desc: "Consultant at World Green Council advising municipal corporations on zero-waste strategies and governance.",
              },
              {
                name: "Amit Singhal",
                role: "Climate Finance Specialist",
                desc: "Ex-investment banker and specialist in voluntary carbon credit markets and international ESG project financing.",
              },
            ].map((a) => (
              <div
                key={a.name}
                className="group relative overflow-hidden p-6 bg-card border border-border rounded-2xl hover:shadow-soft hover:-translate-y-1 cursor-pointer transition-all duration-300"
              >
                {/* Initials-based Avatar with gradient ring */}
                <div className="relative mb-6 h-14 w-14 flex items-center justify-center rounded-full bg-gradient-to-br from-leaf to-accent p-[2px] shadow-sm group-hover:scale-105 transition-transform duration-300">
                  <div className="h-full w-full rounded-full bg-card flex items-center justify-center text-sm font-bold text-foreground">
                    {getInitials(a.name)}
                  </div>
                </div>

                <h3 className="font-display text-lg font-bold transition-colors duration-300 group-hover:text-leaf">
                  {a.name}
                </h3>
                <p className="text-xs font-semibold text-leaf uppercase tracking-wider mt-1">
                  {a.role}
                </p>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {a.desc}
                </p>
              </div>
            ))}
          </div>
        </Section>
      </div>
    </>
  );
}
