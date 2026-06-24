import { PageHeader, Section } from "@/components/site/Section";
import {
  Sprout,
  Beaker,
  Bug,
  Droplets,
  Leaf,
  Zap,
  Award,
  Layers,
} from "lucide-react";
import productsImg from "@/assets/products-natural.png";

export const metadata = {
  title: "Products — BioRefiners",
  description:
    "Organic fertilizers, bio-stimulants, insect protein, BSF oil, biochar, renewable energy, carbon credits and biomaterials.",
  openGraph: {
    title: "BioRefiners Products",
    images: [{ url: productsImg.src }],
  },
};

const PRODUCTS = [
  {
    icon: Sprout,
    title: "Organic Fertilizers",
    tagline: "Improve soil health naturally",
    items: [
      "Enriched Compost",
      "Granular Organic Fertilizer",
      "Vermicompost",
      "Soil Conditioners",
    ],
  },
  {
    icon: Beaker,
    title: "Bio-Stimulants",
    tagline: "Plant growth, the natural way",
    items: [
      "Microbial Inoculants",
      "Seaweed Extracts",
      "Humic Acid Blends",
      "Root Boosters",
    ],
  },
  {
    icon: Bug,
    title: "Insect Protein",
    tagline: "Sustainable feed protein",
    items: ["Aquaculture Feed", "Poultry Feed", "Pet Food", "Livestock Feed"],
  },
  {
    icon: Droplets,
    title: "BSF Oil",
    tagline: "Premium lipid co-product",
    items: [
      "Animal Nutrition",
      "Industrial Applications",
      "Biofuels",
      "Cosmetics",
    ],
  },
  {
    icon: Leaf,
    title: "Biochar",
    tagline: "Carbon-rich soil amendment",
    items: [
      "Higher Yields",
      "Water Retention",
      "Carbon Sequestration",
      "Long-term Soil Health",
    ],
  },
  {
    icon: Zap,
    title: "Renewable Energy",
    tagline: "Clean fuels from waste",
    items: ["Bio-CNG", "Biogas", "Bioelectricity", "Process Heat"],
  },
  {
    icon: Award,
    title: "Carbon Credits",
    tagline: "Sustainability as revenue",
    items: [
      "Carbon Removal",
      "Methane Reduction",
      "Regenerative Agriculture",
      "Biochar Projects",
    ],
  },
  {
    icon: Layers,
    title: "Biomaterials",
    tagline: "Next-gen sustainable inputs",
    items: ["Bio-Plastics", "Packaging", "Building Materials", "Composites"],
  },
];

export default function Products() {
  return (
    <>
      <PageHeader
        eyebrow="Products"
        title={
          <>
            From bio-waste to <span className="text-accent">high-value</span>{" "}
            outputs
          </>
        }
        description="Eight product lines spanning agriculture, animal feed, energy and carbon markets — traceable, certified and built for export-grade quality."
      />

      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((p, i) => (
            <div
              key={p.title}
              className="relative overflow-hidden p-6 bg-card border border-border rounded-2xl"
            >
              <div className="relative">
                <div
                  className={`mb-4 inline-grid h-12 w-12 place-items-center rounded-xl ${i % 2 === 0 ? "bg-leaf text-primary-foreground" : "bg-accent text-accent-foreground"}`}
                >
                  <p.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-bold">{p.title}</h3>
                <p className="text-xs font-medium uppercase tracking-wider text-leaf">
                  {p.tagline}
                </p>
                <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                  {p.items.map((it) => (
                    <li key={it} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-leaf" /> {it}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
