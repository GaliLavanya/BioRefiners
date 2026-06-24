import { PageHeader, Section } from "@/components/site/Section";
import newsBioeconomy from "@/assets/news-bioeconomy.png";
import newsBiochar from "@/assets/news-biochar.png";
import newsVillageCollection from "@/assets/news-village-collection.png";
import newsBiostimulants from "@/assets/news-biostimulants.png";
import newsBioCng from "@/assets/sdg-clean-energy.png";
import newsBsf from "@/assets/products-natural.png";

export const metadata = {
  title: "News & Insights — BioRefiners",
  description:
    "Insights on circular economy, climate change, carbon markets, waste to wealth and the bioeconomy.",
  openGraph: {
    title: "News & Insights — BioRefiners",
  },
};

const CATEGORIES = [
  "Circular Economy",
  "Climate Change",
  "Carbon Markets",
  "Waste to Wealth",
  "Agriculture Innovation",
  "Renewable Energy",
  "Bioeconomy",
  "Government Policies",
  "Research & Innovation",
];

const POSTS = [
  {
    cat: "Circular Economy",
    title: "Why India's bioeconomy is the next trillion-dollar opportunity",
    date: "Jun 2026",
    read: "6 min",
    img: newsBioeconomy,
  },
  {
    cat: "Carbon Markets",
    title: "Inside the voluntary carbon market for biochar projects",
    date: "May 2026",
    read: "8 min",
    img: newsBiochar,
  },
  {
    cat: "Waste to Wealth",
    title: "How village collection centers turn crop residue into income",
    date: "Apr 2026",
    read: "5 min",
    img: newsVillageCollection,
  },
  {
    cat: "Agriculture Innovation",
    title: "Bio-stimulants and the future of regenerative farming",
    date: "Mar 2026",
    read: "7 min",
    img: newsBiostimulants,
  },
  {
    cat: "Renewable Energy",
    title: "Bio-CNG: the cleanest fuel India isn't talking about enough",
    date: "Feb 2026",
    read: "6 min",
    img: newsBioCng,
  },
  {
    cat: "Research & Innovation",
    title: "Black soldier fly: the protein revolution from food waste",
    date: "Jan 2026",
    read: "9 min",
    img: newsBsf,
  },
];

export default function News() {
  return (
    <>
      <PageHeader
        eyebrow="News & Insights"
        title={
          <>
            Ideas powering the{" "}
            <span className="text-accent">circular transition</span>
          </>
        }
        description="Research, perspectives and updates from the front lines of India's bioeconomy."
      />
      <Section>
        <div className="mb-8 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              className="rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-muted-foreground transition hover:border-leaf hover:text-leaf"
            >
              {c}
            </button>
          ))}
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((p) => (
            <article
              key={p.title}
              className="relative overflow-hidden group cursor-pointer bg-card border border-border rounded-2xl"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-primary">
                <img
                  src={p.img.src}
                  alt={p.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/15" />
                <div className="absolute left-4 top-4 rounded-full bg-white/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground backdrop-blur">
                  {p.cat}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-semibold leading-snug group-hover:text-leaf">
                  {p.title}
                </h3>
                <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{p.date}</span>
                  <span>·</span>
                  <span>{p.read} read</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
