import Link from "next/link";
import { PageHeader, Section, SectionHeading } from "@/components/site/Section";
import {
  TrendingUp,
  Globe2,
  Building2,
  Leaf,
  Zap,
  Recycle,
  ArrowRight,
} from "lucide-react";

export const metadata = {
  title: "Investors — BioRefiners",
  description:
    "Investing in the future of circular economy across waste management, agriculture, climate tech, carbon markets and renewable energy.",
  openGraph: {
    title: "BioRefiners Investors",
  },
};

const PILLARS = [
  { icon: Recycle, label: "Waste Management" },
  { icon: Leaf, label: "Agriculture" },
  { icon: Globe2, label: "Climate Technology" },
  { icon: TrendingUp, label: "Carbon Markets" },
  { icon: Zap, label: "Renewable Energy" },
  { icon: Building2, label: "Circular Infrastructure" },
];

const STAGES = [
  { stage: "Seed", desc: "Pilot programs and initial deployments." },
  { stage: "Series A", desc: "Scaling biorefineries and platform technology." },
  {
    stage: "Strategic Partnerships",
    desc: "Corporate and government co-investment.",
  },
  {
    stage: "Project Investments",
    desc: "Asset-level investment into individual biorefineries.",
  },
  {
    stage: "Carbon Infrastructure",
    desc: "Long-duration carbon removal & methane reduction assets.",
  },
];

export default function Investors() {
  return (
    <>
      <PageHeader
        eyebrow="Investors"
        title={
          <>
            Investing in the future of{" "}
            <span className="text-accent">circular economy</span>
          </>
        }
        description="BioRefiners is building a scalable platform across six high-growth verticals — at the intersection of climate, agriculture and technology."
      />

      <Section>
        <SectionHeading
          eyebrow="Six Pillars"
          title="Where capital builds long-term value"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PILLARS.map((p) => (
            <div
              key={p.label}
              className="relative overflow-hidden flex items-center gap-4 p-5 bg-card border border-border rounded-2xl"
            >
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-leaf text-primary-foreground">
                <p.icon className="h-6 w-6" />
              </div>
              <div className="font-display text-lg font-semibold">
                {p.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <SectionHeading eyebrow="Opportunities" title="Investment options" />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {STAGES.map((s, i) => (
              <div
                key={s.stage}
                className="relative overflow-hidden p-6 bg-card border border-border rounded-2xl"
              >
                <div className="font-display text-xs font-semibold uppercase tracking-wider text-leaf">
                  Stage {i + 1}
                </div>
                <h3 className="mt-2 font-display text-xl font-bold">
                  {s.stage}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 rounded-3xl bg-deep p-10 text-primary-foreground">
          <div className="grid items-center gap-6 lg:grid-cols-[2fr_1fr]">
            <div>
              <h3 className="font-display text-2xl font-bold sm:text-3xl">
                Request the investor brief
              </h3>
              <p className="mt-2 text-primary-foreground/80">
                Detailed platform overview, unit economics and pipeline.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground lg:justify-self-end"
            >
              Investor Relations <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
