"use client";

import { useState, useEffect, useCallback, useRef } from "react";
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
  LucideIcon,
} from "lucide-react";
import heroImg from "@/assets/hero-biorefinery-natural.png";
import heroImpact from "@/assets/hero-impact-sustainability.png";
import heroFoodWaste from "@/assets/Food Wsate Management.png";
import heroProducts from "@/assets/products-natural.png";
import heroPlants from "@/assets/product-biostimulants.png";
import heroVillage from "@/assets/news-village-collection.png";
import heroCircular from "@/assets/circular-natural.png";
import heroBiochar from "@/assets/product-biochar.png";

const AUTOPLAY_MS = 5500;
const MANUAL_PAUSE_MS = 8000;
const SWIPE_THRESHOLD = 48;

const STATS = [
  { value: "10M+", label: "Tons Waste Processed", icon: Recycle },
  { value: "1M", label: "Farmers Impacted", icon: Users },
  { value: "500", label: "Processing Centers", icon: Factory },
  { value: "100", label: "BioRefineries", icon: Building2 },
  { value: "5M", label: "Carbon Credits", icon: Award },
  { value: "100K", label: "Green Jobs", icon: TrendingUp },
];

interface CarouselButton {
  text: string;
  href: string;
  primary?: boolean;
  blur?: boolean;
  link?: boolean;
  icon?: LucideIcon;
}

const DEFAULT_LINK_BTN: CarouselButton = {
  text: "Invest in BioRefiners",
  href: "/investors",
  link: true,
  icon: ChevronRight,
};

const SLIDES: Array<{
  image: string;
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  buttons: CarouselButton[];
}> = [
  {
    image: heroImg.src,
    eyebrow: "India's Circular Bioeconomy Platform",
    title: (
      <>
        Transforming <span className="text-accent">Waste</span> into Wealth.{" "}
        <br className="hidden sm:block" />
        Building India&apos;s{" "}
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
      DEFAULT_LINK_BTN,
    ],
  },
  {
    image: heroFoodWaste.src,
    eyebrow: "Food Waste Processing",
    title: (
      <>
        Zero-Waste <span className="text-accent">Cities</span> Through{" "}
        <br className="hidden sm:block" />
        Advanced <span className="text-accent">Organic Processing</span>.
      </>
    ),
    description:
      "Hotels, restaurants, and municipal food waste streams are converted through composting and bioconversion — eliminating landfill methane and creating circular revenue.",
    buttons: [
      {
        text: "Food Waste Solutions",
        href: "/solutions",
        primary: true,
        icon: ArrowRight,
      },
      { text: "Become a Partner", href: "/partners", blur: true },
      DEFAULT_LINK_BTN,
    ],
  },
  {
    image: heroProducts.src,
    eyebrow: "High-Value By-Products",
    title: (
      <>
        Eight Product Lines from{" "}
        <span className="text-accent">Every Waste Stream</span>.
      </>
    ),
    description:
      "Organic fertilizers, insect protein, biochar, biogas, bio-CNG, carbon credits, and biomaterials — each traceable, certified, and built for global markets.",
    buttons: [
      {
        text: "Explore Products",
        href: "/products",
        primary: true,
        icon: ArrowRight,
      },
      { text: "Become a Partner", href: "/partners", blur: true },
      DEFAULT_LINK_BTN,
    ],
  },
  {
    image: heroPlants.src,
    eyebrow: "Regenerative Agriculture",
    title: (
      <>
        Restoring Soils with <span className="text-accent">Bio-Stimulants</span>{" "}
        & <br className="hidden sm:block" />
        <span className="text-accent">Organic Inputs</span>.
      </>
    ),
    description:
      "Premium compost, granular fertilizers, and plant growth enhancers produced from processed biomass — boosting yields, water retention, and long-term soil health for Indian farms.",
    buttons: [
      {
        text: "View Products",
        href: "/products",
        primary: true,
        icon: ArrowRight,
      },
      { text: "Partner with FPOs", href: "/partners", blur: true },
      DEFAULT_LINK_BTN,
    ],
  },
  {
    image: heroVillage.src,
    eyebrow: "Women & Rural Livelihoods",
    title: (
      <>
        Empowering <span className="text-accent">Women</span> &{" "}
        <br className="hidden sm:block" />
        <span className="text-accent">Village Communities</span> Nationwide.
      </>
    ),
    description:
      "Self-help groups, FPOs, and village collection networks create green jobs for women — connecting rural biomass supply chains to modern processing hubs and fair income.",
    buttons: [
      {
        text: "Our Impact",
        href: "/impact",
        primary: true,
        icon: ArrowRight,
      },
      { text: "Become a Partner", href: "/partners", blur: true },
      DEFAULT_LINK_BTN,
    ],
  },
  {
    image: heroCircular.src,
    eyebrow: "Circular Ecosystem Flow",
    title: (
      <>
        One Continuous Chain from <span className="text-accent">Waste</span> to{" "}
        <span className="text-accent">Wealth</span>.
      </>
    ),
    description:
      "Waste collection, processing, resource recovery, value-added products, carbon credits, and economic impact — all connected through BioRefiners OS for end-to-end traceability.",
    buttons: [
      {
        text: "Explore the Platform",
        href: "/technology",
        primary: true,
        icon: ArrowRight,
      },
      { text: "View Solutions", href: "/solutions", blur: true },
      DEFAULT_LINK_BTN,
    ],
  },
  {
    image: heroBiochar.src,
    eyebrow: "Carbon-Rich Biochar",
    title: (
      <>
        Long-Term <span className="text-accent">Carbon Sequestration</span>{" "}
        <br className="hidden sm:block" />
        Through <span className="text-accent">Biochar</span> Production.
      </>
    ),
    description:
      "High-density biochar from agricultural residues locks carbon in soil for centuries while improving water retention, nutrient cycling, and crop productivity for regenerative farms.",
    buttons: [
      {
        text: "Explore Biochar",
        href: "/products",
        primary: true,
        icon: ArrowRight,
      },
      { text: "Carbon Solutions", href: "/solutions", blur: true },
      DEFAULT_LINK_BTN,
    ],
  },
  {
    image: heroImpact.src,
    eyebrow: "Measurable ESG & SDG Impact",
    title: (
      <>
        Driving <span className="text-accent">Sustainable Development</span>.{" "}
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
      DEFAULT_LINK_BTN,
    ],
  },
];

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const pauseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const pauseAutoplay = useCallback(() => {
    setIsPaused(true);
    if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
    pauseTimerRef.current = setTimeout(
      () => setIsPaused(false),
      MANUAL_PAUSE_MS,
    );
  }, []);

  const scrollPrev = useCallback(() => {
    pauseAutoplay();
    setCurrentSlide((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  }, [pauseAutoplay]);

  const scrollNext = useCallback(() => {
    setCurrentSlide((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  }, []);

  const scrollNextManual = useCallback(() => {
    pauseAutoplay();
    scrollNext();
  }, [pauseAutoplay, scrollNext]);

  useEffect(() => {
    return () => {
      if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(media.matches);
    syncMotion();
    media.addEventListener("change", syncMotion);
    return () => media.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    if (isPaused || reducedMotion) return;

    const intervalId = window.setInterval(scrollNext, AUTOPLAY_MS);
    return () => window.clearInterval(intervalId);
  }, [scrollNext, isPaused, reducedMotion]);

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (touchStartX.current === null) return;

    const deltaX = event.changedTouches[0]?.clientX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(deltaX) < SWIPE_THRESHOLD) return;
    pauseAutoplay();
    if (deltaX > 0) {
      setCurrentSlide((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
    } else {
      setCurrentSlide((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
    }
  };

  const slideTransition = reducedMotion
    ? "duration-200"
    : "duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]";

  return (
    <section
      className="hero-carousel relative isolate flex w-full flex-col overflow-hidden bg-deep xl:min-h-[calc(100svh-4rem)]"
      aria-roledescription="carousel"
      aria-label="Featured highlights"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background layers */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        aria-hidden="true"
      >
        {SLIDES.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity ${slideTransition} ${
              currentSlide === idx ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={slide.image}
              alt=""
              width={1920}
              height={1080}
              fetchPriority={idx === 0 ? "high" : "auto"}
              loading={idx === 0 ? "eager" : "lazy"}
              className={`h-full w-full object-cover ${
                reducedMotion
                  ? ""
                  : `transition-transform duration-[6000ms] ease-out ${
                      currentSlide === idx ? "scale-100" : "scale-[1.04]"
                    }`
              }`}
            />
            <div className="hero-carousel__scrim-left absolute inset-0" />
            <div className="hero-carousel__scrim-bottom absolute inset-0" />
          </div>
        ))}
      </div>

      {/* Side navigation arrows */}
      <button
        type="button"
        onClick={scrollPrev}
        className="absolute left-3 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-sm transition hover:bg-black/45 active:scale-95 sm:left-5 md:h-12 md:w-12"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-5 w-5 md:h-6 md:w-6" />
      </button>
      <button
        type="button"
        onClick={scrollNextManual}
        className="absolute right-3 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-sm transition hover:bg-black/45 active:scale-95 sm:right-5 md:h-12 md:w-12"
        aria-label="Next slide"
      >
        <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
      </button>

      {/* Main content */}
      <div className="relative z-10 xl:flex xl:flex-1 xl:flex-col xl:justify-center">
        <div className="container-x py-8 sm:py-10 lg:py-14 lg:text-center xl:py-16">
          <div
            className="relative mx-auto w-full max-w-4xl text-primary-foreground"
            aria-live="polite"
          >
            {SLIDES.map((slide, idx) => (
              <div
                key={idx}
                id={`hero-slide-${idx}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${SLIDES.length}`}
                aria-hidden={currentSlide !== idx}
                className={`w-full min-w-0 transform transition-all ${slideTransition} ${
                  currentSlide === idx
                    ? "relative pointer-events-auto translate-y-0 opacity-100"
                    : "pointer-events-none absolute inset-x-0 top-0 translate-y-4 opacity-0"
                }`}
              >
                <div className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] backdrop-blur-sm sm:mb-5 sm:px-4 sm:text-xs lg:mx-auto">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent animate-glow-pulse" />
                  <span className="truncate">{slide.eyebrow}</span>
                </div>

                <h1 className="hero-carousel__text-shadow max-w-4xl text-balance text-[clamp(1.875rem,4.2vw+0.75rem,4.25rem)] font-bold leading-[1.06] tracking-[-0.025em] lg:mx-auto">
                  {slide.title}
                </h1>

                <p className="hero-carousel__text-shadow mt-4 max-w-2xl text-pretty text-[clamp(0.9375rem,1.1vw+0.65rem,1.125rem)] leading-relaxed text-primary-foreground/90 sm:mt-5 lg:mx-auto">
                  {slide.description}
                </p>

                <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 lg:justify-center">
                  {slide.buttons.map((btn, bIdx) => {
                    const Icon = btn.icon;
                    if (btn.primary) {
                      return (
                        <Link
                          key={bIdx}
                          href={btn.href}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition hover:bg-accent/90 sm:w-auto"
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
                          className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold backdrop-blur-sm transition hover:bg-white/20 sm:w-auto"
                        >
                          {btn.text}
                        </Link>
                      );
                    }
                    return (
                      <Link
                        key={bIdx}
                        href={btn.href}
                        className="inline-flex w-full items-center justify-center gap-2 py-2.5 text-sm font-semibold text-primary-foreground/90 transition hover:text-accent sm:w-auto sm:py-3"
                      >
                        {btn.text} {Icon && <Icon className="h-4 w-4" />}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="relative z-20 shrink-0 border-t border-white/10 bg-black/25 backdrop-blur-md xl:mt-auto">
        <div className="container-x py-4 sm:py-5">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/15 bg-white/5 backdrop-blur-sm sm:grid-cols-3 sm:rounded-2xl xl:grid-cols-6">
            {STATS.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className="flex flex-col items-center justify-center bg-white/[0.03] px-3 py-3 text-center sm:px-4 sm:py-4"
                >
                  <Icon
                    className="mb-1.5 h-3.5 w-3.5 text-accent/80 sm:mb-2 sm:h-4 sm:w-4"
                    aria-hidden="true"
                  />
                  <div className="font-display text-xl font-bold text-accent sm:text-2xl lg:text-3xl">
                    {s.value}
                  </div>
                  <div className="mt-0.5 text-[0.625rem] uppercase leading-tight tracking-wider text-primary-foreground/65 sm:mt-1 sm:text-[0.6875rem]">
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
