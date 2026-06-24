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
import heroImg from "@/assets/hero-biorefinery-natural.png";
import circularImg from "@/assets/circular-natural.png";
import productsImg from "@/assets/products-natural.png";
import {
  Section,
  SectionHeading,
  FeatureCard,
} from "@/components/site/Section";

const STATS = [
  { value: "10M+", label: "Tons Waste Processed", icon: Recycle },
  { value: "1M", label: "Farmers Impacted", icon: Users },
  { value: "500", label: "Processing Centers", icon: Factory },
  { value: "100", label: "BioRefineries", icon: Building2 },
  { value: "5M", label: "Carbon Credits", icon: Award },
  { value: "100K", label: "Green Jobs", icon: TrendingUp },
];

const SOLUTIONS = [
  {
    icon: Wheat,
    title: "Agricultural Waste Processing",
    desc: "Village collection and regional hubs converting agricultural crop residue into valuable products and additional farmer income.",
  },
  {
    icon: Trash2,
    title: "Food Waste Management",
    desc: "Collection networks, BSF processing, and commercial composting programs for zero-waste cities.",
  },
  {
    icon: Beef,
    title: "Poultry & Dairy Waste Solutions",
    desc: "Sustainable litter and dairy effluent management with nutrient recovery and bio-energy generation.",
  },
  {
    icon: Building2,
    title: "Municipal Organic Waste Processing",
    desc: "Smart segregation, bio-CNG generation, and landfill redirection for municipal corporations.",
  },
  {
    icon: Award,
    title: "Carbon Credit Development",
    desc: "Registering, monitoring, and monetizing carbon removals and methane reduction credits.",
  },
  {
    icon: Leaf,
    title: "Biochar Production",
    desc: "Thermochemically converting crop residues into high-density carbon-rich soil amendments for water retention and sequestration.",
  },
  {
    icon: Recycle,
    title: "BSF Protein Production",
    desc: "Using Black Soldier Fly larvae to convert organic food waste into premium protein for feed and aquaculture.",
  },
  {
    icon: Zap,
    title: "Renewable Energy Generation",
    desc: "Biogas, bioelectricity, and process heat production from organic waste streams.",
  },
  {
    icon: ShieldCheck,
    title: "ESG Reporting & Sustainability Solutions",
    desc: "Traceability engine providing audit-grade ESG metrics and sustainability compliance reporting.",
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
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImg.src}
            alt="BioRefiners facility at golden hour"
            width={1920}
            height={1280}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/80" />
        </div>

        <div className="container-x relative z-10 flex min-h-[88vh] flex-col justify-center py-24 text-primary-foreground">
          <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-wider backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-glow-pulse" />
            India's Circular Bioeconomy Platform
          </div>
          <h1 className="max-w-4xl text-balance text-4xl font-bold leading-[1.02] sm:text-6xl lg:text-7xl">
            Transforming <span className="text-accent">Waste</span> into Wealth.
            <br className="hidden sm:block" />
            Building India's{" "}
            <span className="text-accent">Circular Bioeconomy</span> Future.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-primary-foreground/85">
            Converting agricultural waste, food waste, municipal waste, and
            industrial bio-residues into sustainable products, renewable energy,
            carbon assets, and economic opportunities.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/solutions"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition hover:-translate-y-0.5"
            >
              Explore Solutions <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/partners"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold backdrop-blur transition hover:bg-white/20"
            >
              Become a Partner
            </Link>
            <Link
              href="/investors"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-primary-foreground/90 hover:text-accent"
            >
              Invest in BioRefiners <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Stat strip */}
          <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/5 backdrop-blur sm:grid-cols-3 lg:grid-cols-6">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="bg-white/[0.02] px-4 py-5 text-center"
              >
                <div className="font-display text-2xl font-bold text-accent sm:text-3xl">
                  {s.value}
                </div>
                <div className="mt-1 text-[11px] uppercase tracking-wider text-primary-foreground/70">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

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
        <div className="relative">
          <div className="absolute left-0 right-0 top-1/2 hidden h-px -translate-y-1/2 bg-leaf lg:block" />
          <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {FLOW.map((step, i) => (
              <div
                key={step}
                className="relative flex flex-col items-center gap-3 p-5 text-center bg-card border border-border rounded-2xl"
              >
                <div className="grid h-10 w-10 place-items-center rounded-full bg-leaf font-display font-bold text-primary-foreground">
                  {i + 1}
                </div>
                <div className="font-display text-sm font-semibold">{step}</div>
              </div>
            ))}
          </div>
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
          <div className="relative">
            <div className="relative bg-card border border-border rounded-2xl aspect-square overflow-hidden p-8">
              <div className="absolute inset-8 rounded-full border border-dashed border-leaf/30 animate-spin-slow" />
              <div
                className="absolute inset-16 rounded-full border border-dashed border-accent/30 animate-spin-slow"
                style={{
                  animationDirection: "reverse",
                  animationDuration: "30s",
                }}
              />
              <div className="absolute left-1/2 top-1/2 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-leaf">
                <Cpu className="h-10 w-10 text-primary-foreground" />
              </div>
              {[Recycle, Leaf, Award, Zap, Sprout, Globe2].map((Icon, i) => {
                const angle = (i * 60 * Math.PI) / 180;
                const r = 38;
                return (
                  <div
                    key={i}
                    className="absolute grid h-12 w-12 place-items-center rounded-xl bg-card border border-border"
                    style={{
                      left: `calc(50% + ${Math.cos(angle) * r}% - 24px)`,
                      top: `calc(50% + ${Math.sin(angle) * r}% - 24px)`,
                    }}
                  >
                    <Icon className="h-5 w-5 text-leaf" />
                  </div>
                );
              })}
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
