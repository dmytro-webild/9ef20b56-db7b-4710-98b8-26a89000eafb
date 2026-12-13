"use client";
/* eslint-disable react-hooks/refs */

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Media from "@/components/kit/Media";
import { usePreloadImages } from "@/components/kit/kitMotion";
import { useFullBleed } from "@/components/kit/useFullBleed";

gsap.registerPlugin(Draggable, InertiaPlugin, CustomEase, ScrollTrigger);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const EASE = CustomEase.create("arc-carousel", "0.25, 0.1, 0, 1");
const DURATION = 1;

export type CardWheelSliderItem = {
  quote?: string;
  name?: string;
  role?: string;
  title?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  videoSrc?: string;
};

export type CardWheelControls = {
  prev: () => void;
  next: () => void;
  goTo: (index: number) => void;
  active: number;
  count: number;
};

interface CardWheelSliderProps {
  items: CardWheelSliderItem[];
  className?: string;
  renderItem?: (index: number) => ReactNode;
  renderControls?: (controls: CardWheelControls) => ReactNode;
  introStagger?: number;
  introStart?: string;
  controlsDelay?: number;
  carouselLabel?: string;
  slidesLabel?: string;
  previousLabel?: string;
  nextLabel?: string;
  maskControls?: boolean;
}

const mod = (value: number, total: number) => ((value % total) + total) % total;

const nearestDelta = (index: number, real: number, total: number) =>
  index - (real - Math.round((real - index) / total) * total);

const CardWheelSlider = ({
  items,
  className = "",
  renderItem,
  renderControls,
  introStagger = 0.08,
  introStart = "top 80%",
  controlsDelay = 0.9,
  carouselLabel = "Shopper reviews wheel",
  slidesLabel = "Shopper reviews",
  previousLabel = "Previous review",
  nextLabel = "Next review",
  maskControls = false,
}: CardWheelSliderProps) => {
  const bleedRef = useRef<HTMLDivElement>(null);
  useFullBleed(bleedRef);
  const containerRef = useRef<HTMLDivElement>(null);
  usePreloadImages(containerRef, "150%");
  const trackRef = useRef<HTMLDivElement>(null);
  const proxyRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const introPlayed = useRef(false);
  const indexRef = useRef(0);
  const goRef = useRef<(target: "prev" | "next" | number) => void>(() => {});
  const go = useCallback((target: "prev" | "next" | number) => goRef.current(target), []);
  const [active, setActive] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [layout, setLayout] = useState({ width: 0, step: 18 });

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    let timer: ReturnType<typeof setTimeout>;
    const update = () =>
      setLayout((prev) => (prev.width === window.innerWidth ? prev : { width: window.innerWidth, step: query.matches ? 12 : 18 }));
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(update, 200);
    };
    update();
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const count = items.length;
  const total = count > 0 ? Math.ceil(Math.floor(360 / layout.step) / count) * count : 0;

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    const proxy = proxyRef.current;
    const controls = controlsRef.current;
    if (!container || !track || !proxy || !controls || !layout.width || total === 0) return;

    const ctx = gsap.context(() => {
      const step = layout.step;
      const cards = Array.from(track.children) as HTMLElement[];
      if (!cards.length) return;
      const itemWidth = cards[0].offsetWidth;
      const itemHeight = cards[0].offsetHeight;
      const originY = parseFloat(getComputedStyle(cards[0]).transformOrigin.split(" ")[1]) || itemHeight * 3.75;
      const proxyRadius = Math.max(0, originY - itemHeight / 2) + Math.max(itemWidth, itemHeight) * 0.525;
      const containerRect = container.getBoundingClientRect();
      const trackRect = track.getBoundingClientRect();

      gsap.set(proxy, {
        width: proxyRadius * 2,
        height: proxyRadius * 2,
        left: trackRect.left + trackRect.width / 2 - containerRect.left,
        top: trackRect.top - containerRect.top + originY - proxyRadius,
        xPercent: -50,
        rotation: -indexRef.current * step,
      });

      const setters = cards.map((card) => gsap.quickSetter(card, "rotation", "deg"));
      const getIndex = () => -(gsap.getProperty(proxy, "rotation") as number) / step;
      const spread = { value: introPlayed.current ? 1 : 0 };

      let settled = indexRef.current;
      setActive(mod(settled, count));

      const commit = (index: number) => {
        if (index === settled) return;
        settled = index;
        indexRef.current = index;
        setActive(mod(index, count));
      };

      const render = () => {
        const real = getIndex();
        setters.forEach((set, index) => set(nearestDelta(index, real, total) * step * spread.value));
      };

      const onDrag = () => {
        render();
        const real = getIndex();
        if (Math.abs(real - settled) > 0.6) commit(Math.round(real));
      };

      const tweenTo = (index: number) => {
        commit(index);
        gsap.to(proxy, { rotation: -index * step, duration: DURATION, ease: EASE, onUpdate: render, overwrite: true });
      };

      goRef.current = (target) => {
        if (spread.value < 1 || draggable.isPressed) return;
        if (target === "prev" || target === "next") {
          tweenTo(settled + (target === "next" ? 1 : -1));
          return;
        }
        const delta = mod(target - settled, count);
        tweenTo(settled + (delta > count / 2 ? delta - count : delta));
      };

      const [draggable] = Draggable.create(proxy, {
        type: "rotation",
        trigger: [proxy, ...cards],
        inertia: true,
        throwResistance: 2000,
        dragResistance: 0.05,
        maxDuration: 1,
        minDuration: 0.5,
        edgeResistance: 0.75,
        overshootTolerance: 0,
        snap: (value: number) => Math.round(value / step) * step,
        onDrag,
        onThrowUpdate: () => {
          render();
          commit(Math.round(-draggable.endRotation / step));
        },
        onThrowComplete: () => {
          render();
          commit(Math.round(getIndex()));
        },
        onPress: () => setIsDragging(true),
        onRelease: () => {
          setIsDragging(false);
          if (!draggable.isThrowing) tweenTo(settled);
        },
      });

      render();

      if (!introPlayed.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const panels = cards.map((card) => card.firstElementChild);
        draggable.disable();
        gsap.set(cards, { autoAlpha: 0 });
        gsap.set(panels, { scale: 0.85 });
        gsap.set(controls, { autoAlpha: 0, y: 20 });
        gsap
          .timeline({
            scrollTrigger: { trigger: container, start: introStart, toggleActions: "play none none none" },
            defaults: { ease: "expo.out" },
            onComplete: () => {
              introPlayed.current = true;
              draggable.enable();
            },
          })
          .to(spread, { value: 1, duration: 1.6, ease: "expo.inOut", onUpdate: render })
          .to(cards, { autoAlpha: 1, duration: 0.6, stagger: (index) => Math.abs(nearestDelta(index, 0, total)) * introStagger }, 0)
          .to(panels, { scale: 1, duration: 1.2, stagger: (index) => Math.abs(nearestDelta(index, 0, total)) * introStagger }, 0)
          .to(controls, { autoAlpha: 1, y: 0, duration: 0.8 }, controlsDelay);
      } else {
        spread.value = 1;
        introPlayed.current = true;
        render();
      }

      return () => draggable.kill();
    }, container);

    return () => {
      gsap.killTweensOf(proxy);
      ctx.revert();
    };
  }, [layout, total, count, introStagger, introStart, controlsDelay]);

  if (count === 0) return null;

  const controlsNode = (
    <div ref={controlsRef} className="relative flex items-center justify-center gap-4 pt-2">
      {renderControls ? (
        renderControls({ prev: () => go("prev"), next: () => go("next"), goTo: (index) => go(index), active, count })
      ) : (
        <>
          <button
            type="button"
            aria-label={previousLabel}
            onClick={() => go("prev")}
            className="btn-secondary flex size-10 min-h-0 items-center justify-center p-0"
          >
            <ArrowLeft className="size-4 text-secondary-foreground" strokeWidth={1.5} />
          </button>
          <div className="flex h-10 items-center gap-2 rounded-[var(--radius-card)] border border-border bg-card px-4">
            {items.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === active}
                onClick={() => go(index)}
                className={cn(
                  "size-2.5 cursor-pointer rounded-full transition-all duration-200",
                  index === active ? "scale-125 bg-accent" : "bg-foreground/20 hover:bg-foreground/40",
                )}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label={nextLabel}
            onClick={() => go("next")}
            className="btn-primary flex size-10 min-h-0 items-center justify-center p-0"
          >
            <ArrowRight className="size-4 text-primary-foreground" strokeWidth={1.5} />
          </button>
        </>
      )}
    </div>
  );

  const wheel = (
    <div
      ref={containerRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={carouselLabel}
      className={cn(
        "relative flex w-full flex-col items-center gap-8 overflow-hidden py-8 md:py-16 antialiased [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] md:[mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent),linear-gradient(to_bottom,black_85%,transparent)] [mask-composite:intersect]",
        isDragging ? "cursor-grabbing" : "cursor-grab",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div ref={proxyRef} className="pointer-events-auto absolute rounded-full opacity-0" />
      </div>
      <div
        ref={trackRef}
        role="group"
        aria-label={slidesLabel}
        className="relative flex max-w-full select-none items-center justify-center touch-pan-y"
      >
        {Array.from({ length: total }, (_, index) => {
          const item = items[index % count];
          const isItemActive = index % count === active;
          return (
            <div
              key={index}
              aria-hidden={index >= count}
              className={cn(
                "origin-[50%_475%] md:origin-[50%_375%] flex-none will-change-transform",
                index === 0 ? "relative" : "absolute",
              )}
            >
              {renderItem ? (
                <div className="rounded-[var(--radius-card)] overflow-hidden border border-border bg-card">{renderItem(index % count)}</div>
              ) : (
                <div
                  className={cn(
                    "flex w-72 md:w-84 flex-col gap-4 rounded-[var(--radius-card)] border p-4 md:p-5 shadow-xl transition-all duration-300",
                    isItemActive ? "border-accent/60 bg-card text-card-foreground ring-1 ring-accent/30" : "border-border bg-card/90 text-card-foreground/80",
                  )}
                >
                  {item.imageSrc && (
                    <div className="relative aspect-4/3 w-full overflow-hidden rounded-[var(--radius-image)] border border-border/40">
                      {item.videoSrc ? (
                        <video src={item.videoSrc} className="absolute inset-0 size-full object-cover" autoPlay loop muted playsInline />
                      ) : (
                        <Media src={item.imageSrc} alt={item.imageAlt || item.name || ""} draggable={false} className="absolute inset-0 size-full object-cover" />
                      )}
                    </div>
                  )}
                  <div className="flex flex-col gap-3">
                    {item.quote && (
                      <blockquote className="font-[family-name:var(--font-body)] text-[length:var(--text-body)] leading-relaxed text-muted-foreground text-pretty">
                        "{item.quote}"
                      </blockquote>
                    )}
                    {item.title && !item.quote && (
                      <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase tracking-[var(--heading-tracking)] text-foreground">
                        {item.title}
                      </h3>
                    )}
                    {item.description && !item.quote && (
                      <p className="font-[family-name:var(--font-body)] text-[length:var(--text-body)] text-muted-foreground">
                        {item.description}
                      </p>
                    )}
                    {(item.name || item.role) && (
                      <div className="flex flex-col gap-0.5 border-t border-border/40 pt-3">
                        {item.name && (
                          <p className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase tracking-[var(--heading-tracking)] text-foreground">
                            {item.name}
                          </p>
                        )}
                        {item.role && <p className="text-[length:var(--text-small)] text-muted-foreground">{item.role}</p>}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {maskControls && controlsNode}
    </div>
  );

  return (
    <div ref={bleedRef} className="relative mx-[calc(50%-50vw+var(--sbw,0px)/2)] w-[calc(100vw-var(--sbw,0px))] max-w-none">
      {maskControls ? (
        wheel
      ) : (
        <div className="relative flex w-full flex-col items-center">
          {wheel}
          {controlsNode}
        </div>
      )}
    </div>
  );
};

export default CardWheelSlider;
