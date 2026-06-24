import { PageHeader, Section, SectionHeading } from "@/components/site/Section";
import {
  Wrench,
  Microscope,
  Brain,
  Cog,
  Sprout,
  Leaf,
  CloudRain,
  Briefcase,
} from "lucide-react";

export const metadata = {
  title: "Careers — BioRefiners",
  description:
    "Join India's circular economy revolution. Roles across engineering, biotechnology, AI, operations, agriculture and climate.",
  openGraph: {
    title: "Careers at BioRefiners",
  },
};

const ROLES = [
  { icon: Wrench, title: "Engineering" },
  { icon: Microscope, title: "Biotechnology" },
  { icon: Brain, title: "AI & Data Science" },
  { icon: Cog, title: "Operations" },
  { icon: Sprout, title: "Agriculture" },
  { icon: Leaf, title: "Sustainability" },
  { icon: CloudRain, title: "Climate Projects" },
  { icon: Briefcase, title: "Business Development" },
];

export default function Careers() {
  return (
    <>
      <PageHeader
        eyebrow="Careers"
        title={
          <>
            Join India's <span className="text-accent">circular economy</span>{" "}
            revolution
          </>
        }
        description="We're hiring across eight disciplines — engineers, scientists, operators and builders ready to turn waste into wealth at national scale."
      />
      <Section>
        <SectionHeading eyebrow="Opportunities" title="Where do you fit in?" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ROLES.map((r) => (
            <div
              key={r.title}
              className="relative overflow-hidden group p-6 text-center bg-card border border-border rounded-2xl"
            >
              <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-leaf transition-transform group-hover:scale-110 text-primary-foreground">
                <r.icon className="h-7 w-7" />
              </div>
              <h3 className="font-display text-base font-semibold">
                {r.title}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">Open roles</p>
            </div>
          ))}
        </div>
        <p className="mt-12 text-center text-sm text-muted-foreground">
          Send your CV to{" "}
          <a
            href="mailto:careers@biorefiners.com"
            className="font-semibold text-leaf hover:underline"
          >
            careers@biorefiners.com
          </a>
        </p>
      </Section>
    </>
  );
}
