import { PageHeader, Section, SectionHeading } from "@/components/site/Section";
import {
  Cpu,
  Store,
  Globe2,
  GitBranch,
  Brain,
  FlaskConical,
  BarChart3,
  Shield,
} from "lucide-react";

export const metadata = {
  title: "Technology — BioRefiners OS",
  description:
    "The operating system for circular economy. Waste marketplace, carbon platform, traceability engine, ESG dashboard and AI forecasting.",
  openGraph: {
    title: "BioRefiners Technology",
  },
};

const MODULES = [
  {
    icon: Store,
    title: "Waste Marketplace",
    desc: "Connects generators, collectors, processors and buyers — India's largest circular resource exchange.",
  },
  {
    icon: Globe2,
    title: "Carbon Platform",
    desc: "Measure, monitor, verify and monetize carbon assets across the ecosystem.",
  },
  {
    icon: GitBranch,
    title: "Traceability Engine",
    desc: "Full chain-of-custody from village collection center to final product — audit-ready.",
  },
  {
    icon: BarChart3,
    title: "ESG Dashboard",
    desc: "Real-time environmental, social and governance metrics for partners and investors.",
  },
  {
    icon: Brain,
    title: "AI Forecasting",
    desc: "Predicts waste supply, pricing and demand — optimizing logistics and pricing across the network.",
  },
  {
    icon: Shield,
    title: "Facility Monitoring",
    desc: "IoT-enabled monitoring of biorefinery operations, throughput and compliance.",
  },
  {
    icon: Cpu,
    title: "Partner Portals",
    desc: "Dedicated dashboards for FPOs, SHGs, municipal operators and corporate buyers.",
  },
  {
    icon: FlaskConical,
    title: "Innovation Labs",
    desc: "R&D pipeline for next-gen bio-products, microbial systems and carbon-negative materials.",
  },
];

export default function Technology() {
  return (
    <>
      <PageHeader
        eyebrow="Technology"
        title={
          <>
            <span className="text-accent">BioRefiners OS</span> — the operating
            system for circular economy
          </>
        }
        description="A unified platform connecting waste generators, processors, buyers and regulators — with traceability, AI and carbon intelligence built in."
      />

      <Section>
        <SectionHeading
          eyebrow="Platform Modules"
          title="Eight modules. One platform."
          description="Built for scale, compliance and transparency across India's circular value chain."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MODULES.map((m, idx) => (
            <div
              key={m.title}
              className="group relative overflow-hidden p-6 bg-card border border-border rounded-2xl hover:shadow-soft hover:-translate-y-1.5 cursor-pointer transition-all duration-500 opacity-0 animate-fadeIn"
              style={{
                animationDelay: `${(idx + 1) * 100}ms`,
                animationFillMode: "forwards",
              }}
            >
              <div className="mb-4 inline-grid h-11 w-11 place-items-center rounded-xl bg-leaf/10 text-leaf transition-transform duration-300 group-hover:scale-110">
                <m.icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-base font-semibold transition-colors duration-300 group-hover:text-leaf">
                {m.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {m.desc}
              </p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
