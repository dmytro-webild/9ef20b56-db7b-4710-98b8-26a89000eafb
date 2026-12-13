import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { animate, motion, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import NickhoRollLabel from "@/components/kit/NickhoRollLabel";
import NickhoOdometer from "@/components/kit/NickhoOdometer";
import Media from "@/components/kit/Media";
import { triggerStripeBuyNow } from "@/utils/stripeCheckout";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const expoOut = [0.16, 1, 0.3, 1] as const;
const expoInOut = [0.87, 0, 0.13, 1] as const;
const power3InOut = [0.65, 0, 0.35, 1] as const;
const power3Out = [0.215, 0.61, 0.355, 1] as const;

const LIGHT_STEP = 0.17;
const LIGHTS_OUT = 1.0;
const WIPE = 1.08;
const WIPE_DUR = 1.0;
const REVEAL = WIPE + WIPE_DUR * 0.45;
const TEXT_AT = 1.75;
const DONE_AT = 2.2;
const LINE_DELAYS = [0.18, 0.06, 0.3, 0, 0.24, 0.12];

type Button = { text: string; href: string };

type Stat = { value: string; label: string };

export type HeroProductItem = {
  title: string;
  price: string;
  imageSrc: string;
  imageAlt?: string;
  href: string;
  badge?: string;
};

type HeroStatsTakeoverProps = {
  title: string;
  badgeText?: string;
  description?: string;
  stats?: Stat[];
  imageSrc: string;
  imageAlt?: string;
  products?: HeroProductItem[];
  highlight?: { label: string; value?: string; date?: string };
  primaryButton?: Button;
  secondaryButton?: Button;
  loader?: boolean;
  ariaLabel?: string;
  className?: string;
};

const pad = (value: number) => String(value).padStart(2, "0");

const DEFAULT_PRODUCTS: HeroProductItem[] = [
  {
    title: "Tiarre Hawaii Flower Dress",
    price: "$89.00",
    imageSrc: "https://jatemclothing.com/cdn/shop/files/IMG_5673_360x.jpg?v=1754510163&_wi=1",
    imageAlt: "Tiarre Hawaii Flower Pattern Dress",
    href: "/product/tiarre-hawaii-flower-pattern-dress",
    badge: "BESTSELLER",
  },
  {
    title: "Hombre Tye Dye Mini",
    price: "$89.00",
    imageSrc: "https://jatemclothing.com/cdn/shop/files/IMG_9287_1512x.jpg?v=1732917849&_wi=1",
    imageAlt: "Hombre Tye Dye Mini Tiarre Hawaii",
    href: "/product/hombre-tye-dye-mini-tiarre-hawaii",
    badge: "NEW ARRIVAL",
  },
  {
    title: "Tiarre Hawaii Ombre Dress",
    price: "$129.00",
    imageSrc: "https://jatemclothing.com/cdn/shop/files/IMG_5667_360x.jpg?v=1754506401&_wi=1",
    imageAlt: "Tiarre Hawaii Ombre Pink White Beige Dress",
    href: "/product/tiarre-hawaii-ombre-pink-white-beige",
    badge: "POPULAR",
  },
  {
    title: "Jelly Sandals Gold Studs",
    price: "$29.00",
    imageSrc: "https://jatemclothing.com/cdn/shop/products/Jelly_Sandals_Gold_Studs_300x300.jpg?v=1754510694&_wi=1",
    imageAlt: "Jelly Sandals Gold Studs",
    href: "/product/jelly-sandals-black-and-nude",
    badge: "MUST HAVE",
  },
];

const HeroStatsTakeover = ({
  title,
  badgeText = "JATEM BOUTIQUE • FEATURED COLLECTION",
  description,
  stats = [],
  imageSrc,
  imageAlt = "",
  products = DEFAULT_PRODUCTS,
  highlight,
  primaryButton,
  secondaryButton,
  loader = true,
  ariaLabel,
  className,
}: HeroStatsTakeoverProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = Boolean(useReducedMotion());
  const lenis = useLenis();
  const play = loader && !reduce;
  const [loading, setLoading] = useState(play);
  const [left, setLeft] = useState<string | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [entryZoomKey, setEntryZoomKey] = useState(0);
  const [isMobileZoomed, setIsMobileZoomed] = useState(false);
  const [showZoomBanner, setShowZoomBanner] = useState(true);
  const count = useMotionValue(0);
  const countText = useTransform(count, (v) => pad(Math.round(v)));

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  const base = play ? REVEAL : 0;
  const textAt = play ? TEXT_AT : 0.25;

  const locked = loading && play;

  const displayProducts = products.length > 0 ? products : DEFAULT_PRODUCTS;

  // Auto hide initial entry zoom banner after zoom finishes
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowZoomBanner(false);
    }, (textAt + 3.2) * 1000);
    return () => clearTimeout(timer);
  }, [textAt, entryZoomKey]);

  // Auto cycle products in 3D deck every 4.5s unless hovered
  useEffect(() => {
    if (displayProducts.length <= 1 || isHovered) return;
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % displayProducts.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [displayProducts.length, isHovered]);

  useEffect(() => {
    if (!play) return;
    const controls = animate(count, 100, { duration: LIGHTS_OUT - 0.1, ease: power3InOut, delay: 0.05 });
    const timer = window.setTimeout(() => setLoading(false), DONE_AT * 1000);
    return () => {
      controls.stop();
      window.clearTimeout(timer);
    };
  }, [play, count]);

  useEffect(() => {
    if (!locked) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    lenis?.stop();
    return () => {
      root.style.overflow = previous;
      lenis?.start();
    };
  }, [locked, lenis]);

  useEffect(() => {
    const target = highlight?.date ? new Date(highlight.date).getTime() : NaN;
    if (!Number.isFinite(target)) return;
    const tick = () => {
      const ms = target - Date.now();
      if (ms <= 0) {
        setLeft(null);
        return false;
      }
      const s = Math.floor(ms / 1000);
      setLeft(`${pad(Math.floor(s / 86400))}:${pad(Math.floor((s % 86400) / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`);
      return true;
    };
    if (!tick()) return;
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [highlight?.date]);

  const rise = (delay: number) => ({
    initial: reduce ? false : { y: "110%" },
    animate: { y: "0%" },
    transition: { duration: 0.7, ease: expoOut, delay },
  });

  const hasButtons = Boolean(primaryButton || secondaryButton);
  const shown = stats.slice(0, 3);

  return (
    <section
      ref={sectionRef}
      data-surface="deep"
      aria-label={ariaLabel || "Hero section"}
      className={cn("relative flex min-h-svh flex-col overflow-hidden bg-deep text-foreground py-[var(--section-space)] lg:py-0 lg:h-svh lg:min-h-[46rem]", className)}
    >
      {/* Background Media with Parallax (Desktop) & Entry Zoom into Dress Model (Mobile) */}
      <motion.div aria-hidden="true" style={reduce ? undefined : ({ y: photoY, scale: photoScale } as unknown as MotionStyle)} className="absolute inset-0">
        {/* Desktop View */}
        <motion.div
          initial={reduce ? false : { scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.3, ease: expoOut, delay: base }}
          className="hidden lg:block relative size-full"
        >
          <Media src={imageSrc} alt="" decoding="async" fetchPriority="high" className="absolute inset-0 size-full object-cover lg:brightness-[0.88]" />
        </motion.div>

        {/* Mobile View with Entry Zoom into Featured Model wearing Dress */}
        <motion.div
          key={`mobile-hero-bg-${entryZoomKey}`}
          initial={reduce ? false : { scale: 1.0, objectPosition: "50% 0%" }}
          animate={
            reduce
              ? false
              : isMobileZoomed
              ? { scale: 1.85, objectPosition: "50% 25%" }
              : { scale: [1.0, 1.48], objectPosition: ["50% 0%", "50% 22%"] }
          }
          transition={{
            duration: isMobileZoomed ? 0.8 : 2.5,
            ease: expoOut,
            delay: isMobileZoomed ? 0 : textAt,
          }}
          className="lg:hidden relative size-full origin-top"
        >
          <Media src={imageSrc} alt="" decoding="async" fetchPriority="high" className="absolute inset-0 size-full object-cover brightness-[0.88] transition-all duration-700" />
        </motion.div>
      </motion.div>
      {imageAlt && <p className="sr-only">{imageAlt}</p>}

      {/* Mobile Entry Camera Viewfinder / Zoom Indicator Overlay */}
      {!reduce && (
        <motion.div
          key={`zoom-frame-${entryZoomKey}`}
          initial={{ opacity: 0, scale: 1.25 }}
          animate={
            showZoomBanner
              ? { opacity: [0, 0.95, 0.95, 0], scale: [1.25, 1, 1, 0.96] }
              : { opacity: 0 }
          }
          transition={{ duration: 2.5, times: [0, 0.2, 0.8, 1], ease: expoOut, delay: textAt }}
          aria-hidden="true"
          className="pointer-events-none lg:hidden absolute inset-x-4 top-14 bottom-28 rounded-2xl border border-accent/40 shadow-[0_0_40px_rgba(255,92,77,0.3)] flex flex-col justify-between p-3.5 z-20"
        >
          {/* Viewfinder corner ticks */}
          <div className="flex justify-between items-center text-[10px] font-mono uppercase tracking-widest text-accent bg-card/80 px-2.5 py-1 rounded backdrop-blur-md border border-accent/30 self-start shadow-md">
            <span className="flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-accent animate-ping" />
              FOCUSING DRESS MODEL • 1.5X ZOOM
            </span>
          </div>

          <div className="self-center bg-card/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-accent text-xs font-[family-name:var(--font-heading)] uppercase text-foreground tracking-wider shadow-xl flex items-center gap-2">
            <span className="text-accent animate-pulse">✨</span>
            Entry Zoom into Featured Model
          </div>
        </motion.div>
      )}

      {/* High-Contrast Backdrop Overlays matching theme */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,92,77,0.18)_0%,transparent_60%),linear-gradient(180deg,rgba(19,17,17,0.78)_0%,rgba(19,17,17,0.45)_40%,rgba(19,17,17,0.92)_100%)]"
      />

      {/* Vertical grid line overlays */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {LINE_DELAYS.map((delay, i) => (
          <motion.div
            key={i}
            initial={reduce ? false : { scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.1, ease: power3InOut, delay: base + 0.05 + delay / 2 }}
            style={{ left: `${((i + 1) * 100) / 7}%` }}
            className={cn("absolute inset-y-0 w-px origin-top bg-foreground/10", (i === 1 || i === 4) && "hidden md:block")}
          />
        ))}
      </div>

      <div className="relative mx-auto flex w-[var(--container)] flex-1 flex-col gap-[clamp(1.5rem,3vh,2.5rem)] pb-[clamp(2rem,4vh,3.5rem)] pt-[clamp(4.5rem,10vh,7rem)] justify-between z-10">
        <div className="flex-1" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Bold Typography & Content */}
          <div className="lg:col-span-7 flex flex-col gap-5 text-left">
            {/* High-Contrast Pill Badge */}
            {badgeText && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: expoOut, delay: textAt }}
                className="self-start"
              >
                <span className="inline-flex items-center gap-2 rounded-full bg-card/90 border border-accent/60 px-3.5 py-1.5 text-xs font-[family-name:var(--font-heading)] uppercase tracking-widest text-accent shadow-[0_0_18px_rgba(255,92,77,0.35)] backdrop-blur-md">
                  <span className="size-2 rounded-full bg-accent animate-pulse" />
                  {badgeText}
                </span>
              </motion.div>
            )}

            {/* Bold High-Contrast Title */}
            <h1 aria-label={title} className="font-[family-name:var(--font-heading)] text-[clamp(2.75rem,7.5vw,5.5rem)] leading-[0.98] tracking-tight uppercase text-foreground drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
              <div aria-hidden="true" className="flex flex-wrap gap-x-[0.3em] gap-y-[0.08em]">
                {title.split(" ").map((word, i) => {
                  const isHighlighted = ["UNIQUE", "BOUTIQUE", "WOMEN'S", "DESIGNS", "COLLECTION"].includes(word.toUpperCase());
                  return (
                    <div key={`${i}-${word}`} className="inline-block overflow-hidden py-[0.15em] -my-[0.15em] align-top">
                      <motion.span
                        {...rise(textAt + 0.15 + i * 0.05)}
                        className={cn("inline-block", isHighlighted && "text-accent drop-shadow-[0_0_20px_rgba(255,92,77,0.5)]")}
                      >
                        {word}
                      </motion.span>
                    </div>
                  );
                })}
              </div>
            </h1>

            {/* Mobile 3D Product Deck with Entry Zoom into Featured Model */}
            <motion.div
              key={`mobile-deck-${entryZoomKey}`}
              initial={reduce ? false : { opacity: 0, scale: 0.88, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: expoOut, delay: textAt + 0.2 }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="lg:hidden my-2 w-full max-w-sm mx-auto flex flex-col gap-2"
            >
              {/* Mobile Entry Zoom Header & Controls */}
              <div className="flex items-center justify-between px-1 text-xs font-[family-name:var(--font-heading)] uppercase tracking-wider">
                <span className="flex items-center gap-1.5 text-accent font-semibold drop-shadow-sm">
                  <span className="inline-block size-2 rounded-full bg-accent animate-pulse" />
                  Featured Model Zoom
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileZoomed((prev) => !prev);
                    setShowZoomBanner(true);
                    setEntryZoomKey((k) => k + 1);
                  }}
                  className="inline-flex items-center gap-1 rounded-full bg-card/90 border border-accent/50 px-3 py-1 text-[11px] font-bold text-foreground hover:bg-accent hover:text-accent-foreground transition-all shadow-md active:scale-95"
                >
                  {isMobileZoomed ? "🔍 Zoom Out" : "🔍 Replay Entry Zoom"}
                </button>
              </div>

              <div className="relative aspect-[4/3] w-full [perspective:1000px] flex items-center justify-center">
                {displayProducts.map((prod, idx) => {
                  const isCurrent = idx === activeIdx;
                  const offset = (idx - activeIdx + displayProducts.length) % displayProducts.length;

                  const zIndex = displayProducts.length - offset;
                  const scale = 1 - offset * 0.08;
                  const translateY = offset * 12;
                  const rotateY = offset === 0 ? 0 : offset % 2 === 1 ? 6 : -6;
                  const opacity = offset > 2 ? 0 : 1 - offset * 0.25;

                  return (
                    <motion.div
                      key={prod.title + idx}
                      onClick={() => setActiveIdx(idx)}
                      animate={
                        reduce
                          ? { opacity }
                          : isCurrent
                          ? {
                              y: [translateY, translateY - 6, translateY],
                              rotateZ: [-1, 1, -1],
                              scale: 1,
                              opacity: 1,
                              rotateY: 0,
                            }
                          : {
                              y: translateY,
                              scale,
                              opacity,
                              rotateY,
                            }
                      }
                      transition={
                        isCurrent && !reduce
                          ? {
                              y: { duration: 3.5, repeat: Infinity, ease: "easeInOut" },
                              rotateZ: { duration: 3.5, repeat: Infinity, ease: "easeInOut" },
                              opacity: { duration: 0.4 },
                              scale: { duration: 0.4 },
                            }
                          : { duration: 0.5, ease: expoOut }
                      }
                      style={{ zIndex }}
                      className="absolute inset-0 cursor-pointer rounded-[var(--radius-card)] border border-border bg-card/90 backdrop-blur-md p-3 shadow-[0_16px_36px_rgba(0,0,0,0.6)] group transition-all"
                    >
                      <div className="relative size-full overflow-hidden rounded-[calc(var(--radius-card)-2px)] bg-black/40">
                        {/* Smooth Entry Zoom motion into featured model wearing dress */}
                        <motion.div
                          animate={
                            reduce
                              ? { scale: 1 }
                              : isCurrent
                              ? {
                                  scale: isMobileZoomed ? 1.45 : [1.0, 1.25],
                                  objectPosition: ["50% 0%", "50% 20%"],
                                }
                              : { scale: 1 }
                          }
                          transition={
                            isCurrent && !reduce
                              ? { duration: isMobileZoomed ? 0.6 : 2.4, ease: expoOut, delay: textAt + 0.3 }
                              : { duration: 0.5 }
                          }
                          className="size-full overflow-hidden"
                        >
                          <Media src={prod.imageSrc} alt={prod.imageAlt || prod.title} className="size-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        </motion.div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

                        {/* Card Top Badges */}
                        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                          {prod.badge && (
                            <span className="rounded-[var(--radius-button)] bg-accent px-2 py-0.5 text-[10px] font-bold text-accent-foreground uppercase tracking-wider shadow-md">
                              {prod.badge}
                            </span>
                          )}
                          <span className="ml-auto rounded-[var(--radius-button)] bg-card/90 border border-border px-2 py-0.5 text-xs font-[family-name:var(--font-heading)] text-foreground shadow-md">
                            {prod.price}
                          </span>
                        </div>

                        {/* Card Bottom Details */}
                        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                          <div className="min-w-0 flex-1">
                            <p className="font-[family-name:var(--font-heading)] text-base uppercase text-foreground truncate drop-shadow-md">
                              {prod.title}
                            </p>
                            <p className="text-[11px] text-muted-foreground font-sans">Tap to view collection</p>
                          </div>
                          <div className="flex gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                triggerStripeBuyNow({
                                  title: prod.title,
                                  price: prod.price,
                                  imageSrc: prod.imageSrc,
                                  category: "Featured Item",
                                });
                              }}
                              className="rounded-[var(--radius-button)] bg-accent px-2.5 py-1.5 text-xs font-bold text-accent-foreground hover:bg-accent/90 transition-all shadow-lg active:scale-95"
                            >
                              Buy It Now
                            </button>
                            <a
                              href={prod.href}
                              onClick={(e) => e.stopPropagation()}
                              className="rounded-[var(--radius-button)] bg-card border border-border px-2 py-1.5 text-xs font-bold text-foreground hover:bg-muted transition-colors shadow-md"
                            >
                              Shop →
                            </a>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Mobile Carousel Indicators */}
              <div className="mt-3 flex items-center justify-center gap-2">
                {displayProducts.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIdx(i)}
                    aria-label={`View product ${i + 1}`}
                    className={cn(
                      "h-2 rounded-full transition-all duration-300",
                      i === activeIdx ? "w-7 bg-accent shadow-[0_0_10px_rgba(255,92,77,0.6)]" : "w-2 bg-foreground/40 hover:bg-foreground/70"
                    )}
                  />
                ))}
              </div>
            </motion.div>

            {/* Description Paragraph with Glass Card */}
            {description && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: expoOut, delay: textAt + 0.3 }}
                className="rounded-[var(--radius-card)] bg-card/60 lg:bg-transparent border border-border lg:border-none p-4 lg:p-0 backdrop-blur-md lg:backdrop-blur-none shadow-xl lg:shadow-none"
              >
                <p className="text-[length:var(--text-body-lg)] leading-[1.6] text-foreground/95 text-left font-sans font-medium text-pretty drop-shadow-md">
                  {description}
                </p>
              </motion.div>
            )}

            {/* Action Buttons */}
            {hasButtons && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: "1rem" }}
                animate={{ opacity: 1, y: "0rem" }}
                transition={{ duration: 0.7, ease: expoOut, delay: textAt + 0.4 }}
                className="flex flex-wrap gap-3 pt-1"
              >
                {primaryButton && (
                  <a href={primaryButton.href} className="btn-primary group shadow-[0_0_20px_rgba(255,92,77,0.35)] hover:shadow-[0_0_28px_rgba(255,92,77,0.55)] transition-shadow">
                    <NickhoRollLabel text={primaryButton.text} />
                  </a>
                )}
                {secondaryButton && (
                  <a href={secondaryButton.href} className="btn-secondary group backdrop-blur-md border border-border bg-card/60 hover:bg-card">
                    <NickhoRollLabel text={secondaryButton.text} />
                  </a>
                )}
              </motion.div>
            )}
          </div>

          {/* Right Column (Desktop): Interactive 3D Motion Deck */}
          <div className="hidden lg:col-span-5 lg:block">
            <motion.div
              initial={reduce ? false : { opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: expoOut, delay: textAt + 0.2 }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="relative w-full max-w-md ml-auto"
            >
              {/* Header Label */}
              <div className="mb-3 flex items-center justify-between text-xs uppercase tracking-widest text-muted-foreground font-[family-name:var(--font-heading)]">
                <span>Featured Collection</span>
                <span className="text-accent">{activeIdx + 1} / {displayProducts.length}</span>
              </div>

              {/* 3D Stack Container */}
              <div className="relative aspect-[4/5] w-full [perspective:1200px]">
                {displayProducts.map((prod, idx) => {
                  const isCurrent = idx === activeIdx;
                  const offset = (idx - activeIdx + displayProducts.length) % displayProducts.length;

                  const zIndex = displayProducts.length - offset;
                  const scale = 1 - offset * 0.07;
                  const translateY = offset * 18;
                  const translateX = offset * 14;
                  const rotateY = offset === 0 ? 0 : offset % 2 === 1 ? -8 : 8;
                  const opacity = offset > 2 ? 0 : 1 - offset * 0.2;

                  return (
                    <motion.div
                      key={prod.title + idx}
                      onClick={() => setActiveIdx(idx)}
                      animate={
                        reduce
                          ? { opacity }
                          : isCurrent
                          ? {
                              y: [translateY, translateY - 10, translateY],
                              rotateZ: [-1.2, 1.2, -1.2],
                              scale: 1,
                              opacity: 1,
                              rotateY: 0,
                              x: 0,
                            }
                          : {
                              y: translateY,
                              x: translateX,
                              scale,
                              opacity,
                              rotateY,
                            }
                      }
                      transition={
                        isCurrent && !reduce
                          ? {
                              y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                              rotateZ: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                              opacity: { duration: 0.5 },
                              scale: { duration: 0.5 },
                            }
                          : { duration: 0.6, ease: expoOut }
                      }
                      style={{ zIndex }}
                      className="absolute inset-0 cursor-pointer rounded-[var(--radius-card)] border border-border bg-card/90 backdrop-blur-lg p-4 shadow-[0_24px_48px_rgba(0,0,0,0.7)] group hover:border-accent/60 transition-colors"
                    >
                      <div className="relative size-full overflow-hidden rounded-[calc(var(--radius-card)-2px)] bg-black/40">
                        <Media src={prod.imageSrc} alt={prod.imageAlt || prod.title} className="size-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/25 to-transparent" />

                        {/* Top Badges */}
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                          {prod.badge && (
                            <span className="rounded-[var(--radius-button)] bg-accent px-2.5 py-1 text-xs font-bold text-accent-foreground uppercase tracking-wider shadow-lg">
                              {prod.badge}
                            </span>
                          )}
                          <span className="ml-auto rounded-[var(--radius-button)] bg-card/90 border border-border px-2.5 py-1 text-sm font-[family-name:var(--font-heading)] text-foreground shadow-lg">
                            {prod.price}
                          </span>
                        </div>

                        {/* Bottom Overlay Details */}
                        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <p className="font-[family-name:var(--font-heading)] text-xl uppercase text-foreground drop-shadow-md truncate">
                              {prod.title}
                            </p>
                            <p className="text-xs text-muted-foreground font-sans mt-0.5">Tap to view collection</p>
                          </div>
                          <div className="flex gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                triggerStripeBuyNow({
                                  title: prod.title,
                                  price: prod.price,
                                  imageSrc: prod.imageSrc,
                                  category: "Featured Item",
                                });
                              }}
                              className="rounded-[var(--radius-button)] bg-accent px-3.5 py-2 text-xs font-bold text-accent-foreground hover:bg-accent/90 transition-all shadow-xl hover:scale-105 active:scale-95"
                            >
                              Buy It Now
                            </button>
                            <a
                              href={prod.href}
                              onClick={(e) => e.stopPropagation()}
                              className="rounded-[var(--radius-button)] bg-card border border-border px-3 py-2 text-xs font-bold text-foreground hover:bg-muted transition-colors shadow-lg"
                            >
                              Explore →
                            </a>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Desktop Dots Navigation */}
              <div className="mt-4 flex items-center justify-between">
                <div className="flex gap-2">
                  {displayProducts.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveIdx(i)}
                      aria-label={`View product ${i + 1}`}
                      className={cn(
                        "h-2.5 rounded-full transition-all duration-300",
                        i === activeIdx ? "w-8 bg-accent shadow-[0_0_12px_rgba(255,92,77,0.7)]" : "w-2.5 bg-foreground/40 hover:bg-foreground/70"
                      )}
                    />
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setActiveIdx((prev) => (prev - 1 + displayProducts.length) % displayProducts.length)}
                    className="size-8 rounded-full border border-border bg-card/80 text-foreground flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
                    aria-label="Previous product"
                  >
                    ←
                  </button>
                  <button
                    onClick={() => setActiveIdx((prev) => (prev + 1) % displayProducts.length)}
                    className="size-8 rounded-full border border-border bg-card/80 text-foreground flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
                    aria-label="Next product"
                  >
                    →
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Bar: Stats & Highlight Countdowns */}
        <div className="pt-4 border-t border-border grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {shown.length > 0 && (
            <ul className="md:col-span-8 grid grid-cols-3 gap-3">
              {shown.map((stat, i) => (
                <li key={`${i}-${stat.label}`} className="flex min-w-0 flex-col rounded-[var(--radius-card)] bg-card/80 border border-border p-3 backdrop-blur-md shadow-lg">
                  <NickhoOdometer
                    value={stat.value}
                    delay={textAt + i * 0.12}
                    duration={1.2}
                    ease={power3Out}
                    stagger={0.07}
                    className="font-[family-name:var(--font-heading)] text-[clamp(1.5rem,1rem+2vw,3rem)] uppercase text-accent drop-shadow-md"
                  />
                  <div className="overflow-hidden">
                    <motion.p {...rise(textAt + 0.15 + i * 0.12)} className="text-xs leading-[1.3] text-foreground/90 font-medium">
                      {stat.label}
                    </motion.p>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {highlight && (left || highlight.value) && (
            <div className="md:col-span-4 flex flex-col md:items-end md:text-right rounded-[var(--radius-card)] bg-card/80 border border-accent/40 p-3 backdrop-blur-md shadow-lg">
              <div className="overflow-hidden">
                <motion.p {...rise(textAt + 0.4)} className="text-xs leading-[1.3] text-muted-foreground uppercase font-sans">
                  {highlight.label}
                </motion.p>
              </div>
              {left ? (
                <NickhoOdometer value={left} delay={0} duration={1} ease={power3Out} stagger={0.02} className="font-[family-name:var(--font-heading)] text-xl uppercase text-accent" />
              ) : (
                <div className="overflow-hidden">
                  <motion.p {...rise(textAt + 0.45)} className="whitespace-nowrap font-[family-name:var(--font-heading)] text-xl uppercase text-accent leading-[1.1]">
                    {highlight.value}
                  </motion.p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Screen Load Animation */}
      {loading && play && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[63] overflow-hidden">
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.01, delay: REVEAL }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-[clamp(1.5rem,5vh,3rem)] bg-background text-foreground"
          >
            <div className="flex gap-[clamp(0.75rem,2vw,1.25rem)]">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="relative size-[clamp(1.75rem,4vw,3rem)] overflow-hidden rounded-[calc(var(--radius)/2)] bg-border">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{ opacity: [0, 1, 1, 0], scale: [0.4, 1, 1, 1] }}
                    transition={{
                      duration: LIGHTS_OUT + 0.05 - (0.05 + i * LIGHT_STEP),
                      times: [0, 0.12 / (LIGHTS_OUT - i * LIGHT_STEP), 0.99, 1],
                      ease: expoOut,
                      delay: 0.05 + i * LIGHT_STEP,
                    }}
                    className="absolute inset-0 bg-accent"
                  />
                </div>
              ))}
            </div>
            <motion.p
              initial={{ y: "0%" }}
              animate={{ y: "-30%" }}
              transition={{ duration: 0.6, ease: expoInOut, delay: WIPE }}
              className="font-[family-name:var(--font-heading)] text-[length:var(--text-display)] uppercase leading-[0.9] tabular-nums"
            >
              {countText}
            </motion.p>
          </motion.div>
          <motion.div
            initial={{ y: "101%" }}
            animate={{ y: ["101%", "0%", "0%", "-101%"] }}
            transition={{ duration: WIPE_DUR, times: [0, 0.42, 0.5, 1], ease: [expoInOut, "linear", expoInOut], delay: WIPE }}
            className="absolute inset-0 bg-accent"
          />
        </div>
      )}
    </section>
  );
};

export default HeroStatsTakeover;
