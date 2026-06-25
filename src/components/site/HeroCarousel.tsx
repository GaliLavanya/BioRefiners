"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  Award,
  Recycle,
  Users,
  Factory,
  Building2,
  TrendingUp,
} from "lucide-react";
import heroImg from "@/assets/hero-biorefinery-natural.png";
import heroImpact from "@/assets/hero-impact-sustainability.png";
import heroAgri from "@/assets/Agriculture.png";
import heroESG from "@/assets/esg andd sustainabulity.png";

const STATS = [
  { value: "10M+", label: "Tons Waste Processed", icon: Recycle },
  { value: "1M", label: "Farmers Impacted", icon: Users },
  { value: "500", label: "Processing Centers", icon: Factory },
  { value: "100", label: "BioRefineries", icon: Building2 },
  { value: "5M", label: "Carbon Credits", icon: Award },
  { value: "100K", label: "Green Jobs", icon: TrendingUp },
];

const SLIDES = [
  {
    image: heroImg.src,
    eyebrow: "India's Circular Bioeconomy Platform",
    title: (
      <>
        Transforming <span className="text-accent">Waste</span> into Wealth.
        <br className="hidden sm:block" />
        Building India's{" "}
        <span className="text-accent">Circular Bioeconomy</span> Future.
      </>
    ),
    description:
      "Converting agricultural waste, food waste, municipal waste, and industrial bio-residues into sustainable products, renewable energy, carbon assets, and economic opportunities.",
    buttons: [
      {
        text: "Explore Solutions",
        href: "/solutions",
        primary: true,
        icon: ArrowRight,
      },
      { text: "Become a Partner", href: "/partners", blur: true },
      {
        text: "Invest in BioRefiners",
        href: "/investors",
        link: true,
        icon: ChevronRight,
      },
    ],
  },
  {
    image: heroImpact.src,
    eyebrow: "Measurable ESG & SDG Impact",
    title: (
      <>
        Driving <span className="text-accent">Sustainable Development</span>.
        <br className="hidden sm:block" />
        Contributing to <span className="text-accent">8 UN SDGs</span> for
        Planet & People.
      </>
    ),
    description:
      "Our integrated biorefining platform directly advances key global goals, including Zero Hunger, Clean Water, Clean Energy, Climate Action, and Responsible Consumption.",
    buttons: [
      {
        text: "View Our Impact",
        href: "/impact",
        primary: true,
        icon: ArrowRight,
      },
      { text: "Become a Partner", href: "/partners", blur: true },
      {
        text: "Invest in BioRefiners",
        href: "/investors",
        link: true,
        icon: ChevronRight,
      },
    ],
  },
  {
    image: heroAgri.src,
    eyebrow: "Empowering Rural Livelihoods",
    title: (
      <>
        Enriching <span className="text-accent">Farmer Communities</span>.
        <br className="hidden sm:block" />
        Converting crop residues into{" "}
        <span className="text-accent">valuable biochar</span>.
      </>
    ),
    description:
      "Bridging the village collection network to modern processing hubs, producing high-density carbon-rich soil amendments to restore agricultural soils and boost farmer yields.",
    buttons: [
      {
        text: "Explore Products",
        href: "/products",
        primary: true,
        icon: ArrowRight,
      },
      { text: "Partner with FPOs", href: "/partners", blur: true },
      {
        text: "Invest in BioRefiners",
        href: "/investors",
        link: true,
        icon: ChevronRight,
      },
    ],
  },
  {
    image: heroESG.src,
    eyebrow: "Audit-Grade ESG Compliance",
    title: (
      <>
        Traceable <span className="text-accent">Carbon Solutions</span>.
        <br className="hidden sm:block" />
        Providing verified data for{" "}
        <span className="text-accent">Global Brands</span>.
      </>
    ),
    description:
      "Our BioRefiners OS software provides end-to-end traceability from biomass sources to final products, generating certified carbon removals and auditable ESG reports.",
    buttons: [
      {
        text: "Explore OS Tech",
        href: "/technology",
        primary: true,
        icon: ArrowRight,
      },
      { text: "Become a Partner", href: "/partners", blur: true },
      {
        text: "Invest in BioRefiners",
        href: "/investors",
        link: true,
        icon: ChevronRight,
      },
    ],
  },
];

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const scrollPrev = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  }, []);

  const scrollNext = useCallback(() => {
    setCurrentSlide((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  }, []);

  const scrollTo = useCallback((index: number) => {
    setCurrentSlide(index);
  }, []);

  useEffect(() => {
    // Autoplay logic (6 seconds interval)
    const intervalId = setInterval(() => {
      scrollNext();
    }, 6000);

    return () => {
      clearInterval(intervalId);
    };
  }, [scrollNext]);

  return (
    <section className="relative isolate overflow-hidden bg-primary h-[95vh] min-h-[750px] lg:h-[88vh]">
      {/* Background Images Cross-Fade */}
      <div className="absolute inset-0 z-0">
        {SLIDES.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              currentSlide === idx
                ? "opacity-100"
                : "opacity-0 pointer-events-none"
            }`}
          >
            <img
              src={slide.image}
              alt=""
              className={`h-full w-full object-cover transition-transform duration-[6000ms] ease-out ${
                currentSlide === idx ? "scale-100" : "scale-105"
              }`}
            />
            <div className="absolute inset-0 bg-primary/85" />
          </div>
        ))}
      </div>

      {/* Content Slides Fade/Slide-Up */}
      <div className="container-x relative z-10 flex h-full flex-col justify-center pt-24 pb-36 text-primary-foreground">
        {SLIDES.map((slide, idx) => (
          <div
            key={idx}
            className={`w-full transition-all duration-[800ms] ease-in-out transform ${
              currentSlide === idx
                ? "opacity-100 translate-y-0 relative z-10 pointer-events-auto"
                : "opacity-0 translate-y-8 absolute pointer-events-none"
            }`}
          >
            <div>
              <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-wider backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-accent animate-glow-pulse" />
                {slide.eyebrow}
              </div>
            </div>

            <h1 className="max-w-4xl text-balance text-4xl font-bold leading-[1.02] sm:text-6xl lg:text-7xl">
              {slide.title}
            </h1>

            <p className="mt-6 max-w-2xl text-lg text-primary-foreground/85">
              {slide.description}
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              {slide.buttons.map((btn, bIdx) => {
                const Icon = btn.icon;
                if (btn.primary) {
                  return (
                    <Link
                      key={bIdx}
                      href={btn.href}
                      className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition hover:-translate-y-0.5 hover:shadow-soft"
                    >
                      {btn.text} {Icon && <Icon className="h-4 w-4" />}
                    </Link>
                  );
                }
                if (btn.blur) {
                  return (
                    <Link
                      key={bIdx}
                      href={btn.href}
                      className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold backdrop-blur transition hover:bg-white/20 hover:-translate-y-0.5"
                    >
                      {btn.text}
                    </Link>
                  );
                }
                return (
                  <Link
                    key={bIdx}
                    href={btn.href}
                    className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-primary-foreground/90 hover:text-accent transition hover:-translate-y-0.5"
                  >
                    {btn.text} {Icon && <Icon className="h-4 w-4" />}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows (Hidden on mobile) */}
      <button
        onClick={scrollPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 hidden md:flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white backdrop-blur transition hover:bg-white/15 hover:scale-105 active:scale-95 cursor-pointer"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={scrollNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 hidden md:flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white backdrop-blur transition hover:bg-white/15 hover:scale-105 active:scale-95 cursor-pointer"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-32 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => scrollTo(idx)}
            className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
              currentSlide === idx
                ? "w-8 bg-accent"
                : "w-2.5 bg-white/30 hover:bg-white/50"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Stat strip (Positioned absolutely over the bottom of the section) */}
      <div className="absolute bottom-0 left-0 right-0 z-20 bg-gradient-to-t from-primary via-primary/50 to-transparent pt-6 pb-6">
        <div className="container-x">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/5 backdrop-blur sm:grid-cols-3 lg:grid-cols-6">
            {STATS.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className="bg-white/[0.02] px-4 py-4 text-center flex flex-col items-center justify-center"
                >
                  <div className="font-display text-2xl font-bold text-accent sm:text-3xl flex items-center gap-1.5">
                    {s.value}
                  </div>
                  <div className="mt-1 text-[10px] uppercase tracking-wider text-primary-foreground/70 text-center">
                    {s.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
