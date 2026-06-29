import Link from "next/link";
import {
  ArrowRight,
  Sprout,
  Recycle,
  Factory,
  Leaf,
  Zap,
  Award,
  Building2,
  TrendingUp,
  Users,
  Target,
  Globe2,
  ChevronRight,
  Wheat,
  Trash2,
  Beef,
  Milk,
  Cpu,
  FlaskConical,
  BarChart3,
  ShieldCheck,
} from "lucide-react";
import circularImg from "@/assets/circular-natural.png";
import { HeroCarousel } from "@/components/site/HeroCarousel";
import productsImg from "@/assets/products-natural.png";
import flow1 from "@/assets/1.png";
import flow2 from "@/assets/2.png";
import flow3 from "@/assets/3.png";
import flow4 from "@/assets/4.png";
import flow5 from "@/assets/5.png";
import flow6 from "@/assets/6.png";
import techFlowchartImg from "@/assets/technology flowchart.png";
import {
  Section,
  SectionHeading,
  FeatureCard,
} from "@/components/site/Section";

const FLOW_IMAGES = [flow1, flow2, flow3, flow4, flow5, flow6];

const SOLUTIONS = [
  {
    icon: Wheat,
    title: "Agricultural Waste Processing",
    desc: "Converting crop residue into valuable products and additional farmer income.",
  },
  {
    icon: Trash2,
    title: "Food Waste Management",
    desc: "BSF processing and composting programs for zero-waste cities.",
  },
  {
    icon: Beef,
    title: "Poultry & Dairy Waste Solutions",
    desc: "Sustainable litter and dairy effluent management with nutrient recovery.",
  },
  {
    icon: Building2,
    title: "Municipal Organic Waste Processing",
    desc: "Smart segregation and landfill redirection for municipal corporations.",
  },
  {
    icon: Award,
    title: "Carbon Credit Development",
    desc: "Registering, monitoring, and monetizing carbon removals and methane credits.",
  },
  {
    icon: Zap,
    title: "Renewable Energy Generation",
    desc: "Biogas, bioelectricity, and green energy from organic waste streams.",
  },
];

const PRODUCTS = [
  {
    icon: Sprout,
    title: "Organic Fertilizers",
    desc: "Enriched compost, granular fertilizer, vermicompost, soil conditioners.",
  },
  {
    icon: FlaskConical,
    title: "Insect Protein & BSF Oil",
    desc: "Sustainable alternative to fishmeal and soy for aquaculture, poultry and pet food.",
  },
  {
    icon: Leaf,
    title: "Biochar",
    desc: "Carbon-rich soil amendment — higher yields, water retention, long-term sequestration.",
  },
  {
    icon: Zap,
    title: "Renewable Energy",
    desc: "Bio-CNG, biogas and bioenergy from organic waste streams.",
  },
  {
    icon: Award,
    title: "Carbon Credits",
    desc: "Removal, methane reduction, regenerative agriculture, biochar projects.",
  },
  {
    icon: ShieldCheck,
    title: "Biomaterials",
    desc: "Next-generation sustainable materials replacing petrochemical inputs.",
  },
];

const FLOW = [
  "Waste Collection",
  "Waste Processing",
  "Resource Recovery",
  "Value Added Products",
  "Carbon Credits",
  "Economic Impact",
];

export default function Home() {
  return (
    <>
      {/* HERO CAROUSEL */}
      <HeroCarousel />

      {/* INDIA'S LARGEST RESOURCE */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
              The Opportunity
            </div>
            <h2 className="mt-3 text-balance text-3xl font-bold sm:text-5xl">
              India's Largest{" "}
              <span className="text-leaf">Untapped Resource</span>
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Every year India generates more than{" "}
              <strong className="text-foreground">1 billion tons</strong> of
              organic biomass and waste. Most of it is burned, dumped or lost —
              polluting soil, water and air.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "500M+ tons of agricultural crop residue annually",
                "Methane emissions from landfills and dairy effluent",
                "Disposal costs and regulatory burden on industry",
                "Lost income for farmers and rural communities",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-sm">
                  <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-leaf">
                    <ChevronRight className="h-3 w-3 text-primary-foreground" />
                  </span>
                  <span className="text-muted-foreground">{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl border border-border">
              <img
                src={circularImg.src}
                alt="Circular bioeconomy flow"
                width={1600}
                height={1200}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-card p-4 border border-border sm:block">
              <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Annual Biomass
              </div>
              <div className="font-display text-3xl font-bold text-leaf">
                1B+ tons
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* SOLUTIONS */}
      <div className="bg-secondary/40">
        <Section>
          <SectionHeading
            eyebrow="What We Do"
            title={
              <>
                End-to-end <span className="text-leaf">circular solutions</span>
              </>
            }
            description="Six waste streams. One integrated platform. Multiple revenue lines from every input."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS.map((s) => (
              <FeatureCard
                key={s.title}
                icon={s.icon}
                title={s.title}
                description={s.desc}
              />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/solutions"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-leaf"
            >
              View all solutions <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Section>
      </div>

      {/* WASTE TO WEALTH FLOW */}
      <Section>
        <SectionHeading
          align="center"
          eyebrow="Waste → Wealth"
          title={
            <>
              The <span className="text-leaf">Ecosystem</span> Flow
            </>
          }
          description="From village collection center to carbon market — one continuous chain of value."
        />
        <div className="relative grid gap-8 grid-cols-1 lg:grid-cols-6">
          {FLOW.map((step, i) => (
            <div key={step} className="relative flex flex-col">
              <div className="relative flex flex-col bg-card border border-border rounded-2xl overflow-hidden transition-all duration-300 h-full">
                {/* Image Container (aspect-square) */}
                <div className="relative aspect-square overflow-hidden bg-white/10">
                  <img
                    src={FLOW_IMAGES[i].src}
                    alt={step}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                {/* Content */}
                <div className="p-4 flex items-center justify-center min-h-[60px] text-center">
                  <div className="font-display text-sm font-semibold">
                    {step}
                  </div>
                </div>
              </div>

              {/* Desktop Connecting Arrow (Right) */}
              {i < 5 && (
                <div className="absolute top-1/2 -translate-y-1/2 left-[calc(100%+6px)] w-5 h-5 hidden lg:flex items-center justify-center z-10 text-leaf">
                  <ArrowRight className="h-5 w-5 animate-pulse" />
                </div>
              )}

              {/* Mobile/Tablet Connecting Arrow (Down) */}
              {i < 5 && (
                <div className="absolute top-[calc(100%+6px)] left-1/2 -translate-x-1/2 w-5 h-5 flex lg:hidden items-center justify-center z-10 text-leaf">
                  <ArrowRight className="h-5 w-5 rotate-90 animate-pulse" />
                </div>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* PRODUCTS */}
      <section className="relative overflow-hidden bg-deep py-20 text-primary-foreground lg:py-28">
        <div className="absolute inset-0 opacity-30">
          <img
            src={productsImg.src}
            alt=""
            width={1600}
            height={1000}
            loading="lazy"
            className="h-full w-full object-cover mix-blend-overlay"
          />
        </div>
        <div className="container-x relative z-10">
          <div className="max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Our Products
            </div>
            <h2 className="mt-3 text-balance text-3xl font-bold sm:text-5xl">
              From bio-waste to <span className="text-accent">high-value</span>{" "}
              products
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/75">
              Eight product lines spanning agriculture, animal feed, energy and
              carbon markets — each traceable, certified and built for
              export-grade quality.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((p) => (
              <div
                key={p.title}
                className="bg-white/10 group rounded-2xl p-6 border border-white/10 transition hover:-translate-y-1"
              >
                <div className="mb-4 inline-grid h-12 w-12 place-items-center rounded-xl bg-accent">
                  <p.icon className="h-6 w-6 text-accent-foreground" />
                </div>
                <h3 className="font-display text-lg font-semibold">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-primary-foreground/70">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGY */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-leaf">
              Technology
            </div>
            <h2 className="mt-3 text-balance text-3xl font-bold sm:text-5xl">
              <span className="text-leaf">BioRefiners OS</span> — the operating
              system for circular economy
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              A unified platform connecting waste generators, collectors,
              processors and buyers — with real-time traceability, ESG
              reporting, AI forecasting and carbon intelligence.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                { icon: Cpu, label: "Waste Marketplace" },
                { icon: Globe2, label: "Carbon Platform" },
                { icon: BarChart3, label: "ESG Dashboard" },
                { icon: Target, label: "AI Forecasting" },
              ].map((m) => (
                <div
                  key={m.label}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card p-3"
                >
                  <m.icon className="h-5 w-5 text-leaf" />
                  <span className="text-sm font-medium">{m.label}</span>
                </div>
              ))}
            </div>
            <Link
              href="/technology"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background hover:bg-primary"
            >
              Explore the platform <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="relative flex justify-center items-center lg:justify-end">
            <div className="relative w-full max-w-[450px] overflow-hidden rounded-2xl border border-border bg-white p-4 aspect-[2/3]">
              <img
                src={techFlowchartImg.src}
                alt="BioRefiners OS Technology Flowchart"
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section className="pb-4">
        <div className="relative overflow-hidden rounded-3xl bg-primary p-10 text-primary-foreground sm:p-12">
          <div className="relative grid items-center gap-8 lg:grid-cols-[2fr_1fr]">
            <div>
              <h2 className="text-balance text-3xl font-bold sm:text-5xl">
                Let's build a{" "}
                <span className="text-accent">circular future</span> together.
              </h2>
              <p className="mt-4 max-w-xl text-primary-foreground/85">
                Partner with India's leading circular bioeconomy platform — for
                governments, corporates, FPOs and investors.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground"
              >
                Contact us <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/investors"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold backdrop-blur hover:bg-white/20"
              >
                Investor Brief
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
