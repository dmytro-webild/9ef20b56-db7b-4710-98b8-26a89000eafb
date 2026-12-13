import { useEffect, useRef, useState } from "react";
import Media from "@/components/kit/Media";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import { preventWidows } from "@/utils/textUtils";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { triggerStripeBuyNow } from "@/utils/stripeCheckout";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type TiltPathProject = {
  title?: string;
  description?: string;
  meta?: string;
  imageSrc: string;
  imageAlt?: string;
  videoSrc?: string;
  href?: string;
};

export type TiltPathProjectsProps = {
  items?: TiltPathProject[];
  title?: string;
  linkText?: string;
  linkHref?: string;
  className?: string;
  ariaLabel?: string;
};

const ASPECT = 16 / 9;
const PACE = 1.6;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const TiltPathProjects = ({
  items = [],
  title = "Boutique Designs Showcase",
  linkText = "",
  linkHref = "#",
  className = "",
  ariaLabel,
}: TiltPathProjectsProps) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const faceRefs = useRef<(HTMLDivElement | null)[]>([]);
  const shadeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(reduceQuery.matches);
    sync();
    reduceQuery.addEventListener("change", sync);
    return () => reduceQuery.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const body = bodyRef.current;
    if (!track || !stage || !body || !items.length) return;
    const n = items.length;
    const step = (2 * Math.PI) / Math.max(n, 3);
    let apothem = 0;
    let run = 1;
    let stickyTop = 0;

    const update = () => {
      if (reduce) {
        body.style.transform = "none";
        faceRefs.current.forEach((face) => {
          if (face) {
            face.style.transform = "none";
            face.style.pointerEvents = "auto";
          }
        });
        shadeRefs.current.forEach((shade) => {
          if (shade) shade.style.opacity = "0";
        });
        return;
      }

      const progress = clamp01((stickyTop - track.getBoundingClientRect().top) / run);
      const rot = progress * (n - 1) * step;
      body.style.transform = `translateZ(${(-apothem).toFixed(2)}px) rotateX(${rot.toFixed(5)}rad)`;
      faceRefs.current.forEach((face, index) => {
        if (!face) return;
        const facing = Math.cos(rot - index * step);
        const shade = shadeRefs.current[index];
        if (shade) shade.style.opacity = clamp01((1 - facing) * 1.15).toFixed(3);
        face.style.pointerEvents = facing > Math.cos(step / 2) ? "auto" : "none";
      });
    };

    const resize = () => {
      const w = stage.clientWidth || window.innerWidth;
      const h = stage.clientHeight || window.innerHeight;
      const portrait = h > w;
      const faceW = Math.min((portrait ? 0.92 : 0.82) * w, 0.48 * h * ASPECT);
      body.style.width = `${faceW.toFixed(1)}px`;
      let faceH = 0;
      for (const face of faceRefs.current) {
        if (!face) continue;
        face.style.height = "";
        faceH = Math.max(faceH, face.offsetHeight);
      }
      apothem = faceH / (2 * Math.tan(step / 2));
      body.style.height = `${faceH}px`;
      faceRefs.current.forEach((face, index) => {
        if (!face) return;
        face.style.height = `${faceH}px`;
        face.style.transform = reduce
          ? "none"
          : `rotateX(${(-index * step).toFixed(5)}rad) translateZ(${apothem.toFixed(2)}px)`;
      });
      stage.style.perspective = `${Math.round(Math.max(h * 1.6, faceH * 3))}px`;
      run = Math.max(1, (n - 1) * faceH * PACE);
      stickyTop = parseFloat(getComputedStyle(stage).top) || 0;
      track.style.height = reduce ? "auto" : `${Math.round(run + h)}px`;
      update();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);
    window.addEventListener("scroll", update, { passive: true });
    resize();
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", update);
      if (track) track.style.height = "";
    };
  }, [items, reduce]);

  if (!items.length) return null;

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative w-full bg-background text-foreground py-[var(--section-space)] overflow-clip", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center justify-between gap-4 pb-8 lg:flex-row lg:items-end lg:pb-12">
        <MaskedLineReveal
          tag="h2"
          text={preventWidows(title)}
          duration={0.6}
          stagger={0.04}
          ease={[0.16, 1, 0.3, 1]}
          className="max-w-[32rem] text-balance text-center lg:text-left text-[length:var(--text-h1)] leading-[1.1] font-[family-name:var(--font-heading)]"
        />
        {linkText ? (
          <a href={linkHref} className="btn-secondary shrink-0">
            {linkText}
          </a>
        ) : null}
      </div>

      <div ref={trackRef} className={cn("relative w-full", reduce ? "h-auto" : "h-[250vh]")}>
        <div ref={stageRef} className={cn("w-full items-center justify-center overflow-hidden [contain:paint] [perspective-origin:50%_50%]", reduce ? "relative flex flex-col gap-6" : "sticky top-0 flex h-svh portrait:top-[15svh] portrait:h-[65svh]")}>
          <div ref={bodyRef} className={cn("relative shrink-0", !reduce && "[transform-style:preserve-3d]")}>
            {items.map((item, index) => {
              const displayTitle = item.title || item.imageAlt || "";
              const content = (
                <div className="overflow-hidden rounded-[var(--radius-card)] border border-border/40 bg-card text-card-foreground shadow-2xl transition-shadow duration-300">
                  <div className="relative aspect-video w-full overflow-hidden bg-muted/20">
                    <Media
                      src={item.imageSrc}
                      alt={item.imageAlt || displayTitle || "Boutique showcase image"}
                      loading={index < 2 ? "eager" : "lazy"}
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  {(displayTitle || item.description || item.meta) && (
                    <div className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:p-5">
                      <div className="flex-1 min-w-0">
                        {displayTitle && (
                          <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.15] text-foreground">
                            {preventWidows(displayTitle)}
                          </h3>
                        )}
                        {item.description && (
                          <p className="mt-1 text-[length:var(--text-small)] leading-[1.4] text-muted-foreground">
                            {preventWidows(item.description)}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-3 shrink-0 self-start lg:self-center">
                        {item.meta && (
                          <p className="text-[length:var(--text-small)] font-bold text-accent">
                            {item.meta}
                          </p>
                        )}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            triggerStripeBuyNow({
                              title: displayTitle || "Boutique Showcase Item",
                              price: item.meta || "$89.00",
                              imageSrc: item.imageSrc,
                              category: "Showcase Collection",
                              description: item.description,
                            });
                          }}
                          className="btn-primary text-xs py-1.5 px-3.5 shadow-md"
                        >
                          Buy It Now
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );

              return (
                <div
                  key={`${item.imageSrc}-${index}`}
                  ref={(el) => {
                    faceRefs.current[index] = el;
                  }}
                  className={cn("top-0 [perspective:1600px]", reduce ? "relative w-full my-4" : "absolute inset-x-0 [backface-visibility:hidden]")}
                >
                  <div className="h-full">
                    {item.href ? (
                      <a href={item.href} className="block h-full cursor-pointer">
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </div>
                  {!reduce && (
                    <div
                      ref={(el) => {
                        shadeRefs.current[index] = el;
                      }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[var(--radius-card)] bg-black opacity-0 transition-opacity duration-150"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TiltPathProjects;
