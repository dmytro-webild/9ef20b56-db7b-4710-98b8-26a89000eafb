import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { usePreloadImages } from "@/components/kit/kitMotion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import { preventWidows } from "@/utils/textUtils";
import FilmPreviewLayers, { useFilmPreview } from "@/components/animation/FilmPreview";
import Media from "@/components/kit/Media";
import { triggerStripeBuyNow } from "@/utils/stripeCheckout";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Row = { title: string; description?: string; meta?: string; href?: string; imageSrc?: string; imageAlt?: string };

type FeaturesRideAlongRowsProps = {
  title: string;
  items: Row[];
  viewText?: string;
  ariaLabel?: string;
  className?: string;
};

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const FeaturesRideAlongRows = ({ title, items, viewText = "View", ariaLabel, className }: FeaturesRideAlongRowsProps) => {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef);
  const { listProps, enterRow, layers } = useFilmPreview<HTMLDivElement>();
  const hasImages = items.some((item) => item.imageSrc);

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? title} data-scene="" className={cn("relative overflow-clip bg-deep py-[var(--section-space)] text-deep-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <MaskedLineReveal tag="h2" text={preventWidows(title)} duration={0.6} stagger={0.04} ease={EXPO} className="mx-auto max-w-[32rem] text-balance text-center text-[length:var(--text-h1)] leading-[1.1]" />
        <div {...listProps} className="relative mt-[clamp(3rem,7vw,7.5rem)]">
          <ul className="flex flex-col">
            {items.map((item, index) => {
              const handleBuyNowClick = (e: React.MouseEvent) => {
                e.preventDefault();
                e.stopPropagation();
                triggerStripeBuyNow({
                  title: item.title,
                  price: item.meta || "$89.00",
                  imageSrc: item.imageSrc,
                  category: "Product Collection",
                  description: item.description,
                });
              };

              const body = (
                <div className="group flex flex-col gap-4 pb-[1.25rem] pt-[clamp(1.25rem,2.5vw,1.75rem)] sm:flex-row sm:items-center sm:justify-between sm:gap-[var(--gap)]">
                  <div className="flex items-center gap-4 sm:gap-5 min-w-0 flex-1">
                    {item.imageSrc && (
                      <div className="relative size-16 sm:size-20 lg:size-24 shrink-0 overflow-hidden rounded-[var(--radius-image)] border border-deep-foreground/20 bg-card/20 shadow-md transition-all duration-300 group-hover:scale-105 group-hover:border-accent">
                        <Media
                          src={item.imageSrc}
                          alt={item.imageAlt || item.title}
                          loading="lazy"
                          decoding="async"
                          className="size-full object-cover"
                        />
                      </div>
                    )}
                    <div className="flex min-w-0 flex-col gap-[0.375rem]">
                      <h3 className="text-[length:var(--text-h3)] leading-[1.15]">{preventWidows(item.title)}</h3>
                      {item.description && <p className="text-[length:var(--text-small)] leading-[1.4] opacity-80">{preventWidows(item.description)}</p>}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 shrink-0 sm:justify-end">
                    {item.meta && <p className="whitespace-nowrap text-[length:var(--text-small)] font-semibold leading-[1.4] tabular-nums text-accent">{item.meta}</p>}
                    <button
                      type="button"
                      onClick={handleBuyNowClick}
                      className="btn-primary text-xs py-1.5 px-3.5 shadow-md shrink-0"
                    >
                      Buy It Now
                    </button>
                  </div>
                </div>
              );
              return (
                <motion.li
                  key={index}
                  initial={reduce ? false : { opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 0.8, ease: EXPO, delay: Math.min(index, 3) * 0.06 }}
                  onMouseEnter={() => enterRow(index)}
                  className="border-b border-deep-foreground/20 text-deep-foreground transition-[color,border-color] duration-[600ms] ease-[cubic-bezier(0.45,0,0.55,1)] hover:border-accent hover:text-accent hover:duration-200 hover:ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
                >
                  {item.href ? (
                    <a href={item.href} className="block">
                      {body}
                    </a>
                  ) : (
                    body
                  )}
                </motion.li>
              );
            })}
          </ul>
          {hasImages && (
            <div className="hidden [@media(hover:hover)_and_(pointer:fine)]:contents">
              <FilmPreviewLayers
                layers={layers}
                count={items.length}
                viewText={viewText}
                frameClassName="w-[clamp(10rem,22vw,20rem)] rounded-[var(--radius-image)]"
                labelClassName="font-[family-name:var(--font-heading)] uppercase"
                renderSlide={(index) => (
                  <div key={index} className="relative aspect-square w-full bg-deep-foreground/10">
                    {items[index].imageSrc && <Media src={items[index].imageSrc} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />}
                  </div>
                )}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FeaturesRideAlongRows;
