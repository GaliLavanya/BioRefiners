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
import careersBanner from "@/assets/careers-banner.png";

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
        {/* Careers Banner */}
        <div className="relative mb-12 max-w-4xl mx-auto aspect-[16/6] w-full overflow-hidden rounded-3xl border border-border group hover:shadow-soft transition-all duration-300">
          <img
            src={careersBanner.src}
            alt="Careers Banner"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.01]"
          />
        </div>

        {/* Culture / Introduction Text */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-display text-2xl font-bold mb-4">
            Why BioRefiners?
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground">
            At BioRefiners, we are on a mission to build a sustainable,
            zero-waste future by transforming agricultural, municipal, and
            organic waste into valuable bio-products and clean energy. We
            believe that solving the world&apos;s greatest environmental
            challenges requires a collaborative, innovative, and mission-driven
            team.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Whether you are a researcher in the lab, an engineer in the field,
            or a project manager coordinating village supply chains, you will
            find a culture that values curiosity, action, and real-world impact.
            Join us to build the circular economy from the ground up.
          </p>
        </div>

        <SectionHeading eyebrow="Opportunities" title="Where do you fit in?" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ROLES.map((r) => (
            <div
              key={r.title}
              className="group relative overflow-hidden p-6 text-center bg-card border border-border rounded-2xl hover:shadow-soft hover:-translate-y-1 cursor-pointer transition-all duration-300"
            >
              <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-leaf/10 text-leaf transition-transform duration-300 group-hover:scale-110">
                <r.icon className="h-7 w-7" />
              </div>
              <h3 className="font-display text-base font-semibold transition-colors duration-300 group-hover:text-leaf">
                {r.title}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">Open roles</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center text-sm text-muted-foreground space-y-2">
          <p>
            Send your CV to{" "}
            <a
              href="mailto:careers@biorefiners.com"
              className="font-semibold text-leaf hover:underline"
            >
              careers@biorefiners.com
            </a>
          </p>
          <p className="text-xs">
            For general inquiries:{" "}
            <a
              href="mailto:info@biorefiners.com"
              className="text-leaf hover:underline"
            >
              info@biorefiners.com
            </a>{" "}
            |{" "}
            <a href="tel:+919676563991" className="text-leaf hover:underline">
              +91 9676563991
            </a>
          </p>
        </div>
      </Section>
    </>
  );
}
