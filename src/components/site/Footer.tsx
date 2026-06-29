import Link from "next/link";
import { Mail, MapPin, Phone, Linkedin, Twitter, Youtube } from "lucide-react";
import { Logo } from "./Logo";

const COLUMNS = [
  {
    title: "Solutions",
    links: [
      ["Agricultural Waste", "/solutions"],
      ["Food Waste", "/solutions"],
      ["Municipal Waste", "/solutions"],
      ["Carbon Solutions", "/solutions"],
    ],
  },
  {
    title: "Products",
    links: [
      ["Organic Fertilizers", "/products"],
      ["Insect Protein", "/products"],
      ["Biochar", "/products"],
      ["Carbon Credits", "/products"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About Us", "/about"],
      ["Investors", "/investors"],
      ["Careers", "/careers"],
      ["News & Insights", "/news"],
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="relative mt-10 overflow-hidden bg-[#0e1f18] text-primary-foreground">
      <div className="container-x relative z-10 py-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_3fr]">
          <div>
            <div className="[&_span]:text-primary-foreground">
              <Logo />
            </div>
            <p className="mt-4 max-w-sm text-sm text-primary-foreground/70">
              Transforming waste into wealth. Building India's circular
              bioeconomy across agriculture, municipalities, and industry.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-accent">
                  {col.title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map(([label, href]) => (
                    <li key={label}>
                      <Link
                        href={href}
                        className="text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-primary-foreground/60 sm:flex-row sm:items-center">
          <div>
            Copyright © {new Date().getFullYear()} ReatchAll. All rights
            reserved.
          </div>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-primary-foreground">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-primary-foreground">
              Terms
            </Link>
            <a href="#" className="hover:text-primary-foreground">
              ESG Report
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
