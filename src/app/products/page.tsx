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

// Import product-specific unique images
import prodFert from "@/assets/product-fertilizers.png";
import prodStim from "@/assets/product-biostimulants.png";
import prodProt from "@/assets/product-protein.png";
import prodOil from "@/assets/product-oil.png";
import prodChar from "@/assets/product-biochar.png";
import prodEnergy from "@/assets/product-energy.png";
import prodCarbon from "@/assets/product-carbon.png";
import prodMaterial from "@/assets/product-biomaterials.png";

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
    image: prodFert,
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
    image: prodStim,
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
    image: prodProt,
    items: ["Aquaculture Feed", "Poultry Feed", "Pet Food", "Livestock Feed"],
  },
  {
    icon: Droplets,
    title: "BSF Oil",
    tagline: "Premium lipid co-product",
    image: prodOil,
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
    image: prodChar,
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
    image: prodEnergy,
    items: ["Bio-CNG", "Biogas", "Bioelectricity", "Process Heat"],
  },
  {
    icon: Award,
    title: "Carbon Credits",
    tagline: "Sustainability as revenue",
    image: prodCarbon,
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
    image: prodMaterial,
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
              className="group relative overflow-hidden bg-card border border-border rounded-2xl hover:shadow-soft hover:-translate-y-1 cursor-pointer transition-all duration-300"
            >
              {/* Cover Image (Fully Visible, aspect matching diagram) */}
              <div className="relative aspect-[3/2] overflow-hidden bg-white/20">
                <img
                  src={p.image.src}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className={`inline-grid h-9 w-9 place-items-center rounded-xl shrink-0 ${i % 2 === 0 ? "bg-leaf/10 text-leaf" : "bg-accent/15 text-accent"}`}
                  >
                    <p.icon className="h-4 w-4" />
                  </div>
                  <h3 className="font-display text-lg font-bold transition-colors duration-300 group-hover:text-leaf">
                    {p.title}
                  </h3>
                </div>
                <p className="text-xs font-semibold uppercase tracking-wider text-leaf mb-4 pl-0.5">
                  {p.tagline}
                </p>
                <ul className="space-y-1.5 text-sm text-muted-foreground pl-0.5">
                  {p.items.map((it) => (
                    <li key={it} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-leaf shrink-0" />{" "}
                      <span>{it}</span>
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
