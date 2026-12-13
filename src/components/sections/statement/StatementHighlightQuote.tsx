import { Fragment, useRef, useState } from "react";
import { motion, type MotionStyle, useInView, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";
import { groupWordsMinTwo } from "@/utils/textUtils";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Part = { text: string; highlight?: boolean };
type Photo = { imageSrc: string; imageAlt?: string };

type StatementHighlightQuoteProps = {
  parts: Part[];
  photos?: Photo[];
  author?: { name: string; role?: string };
  ariaLabel?: string;
  className?: string;
};

const StatementHighlightQuote = ({ parts, photos = [], author, ariaLabel, className }: StatementHighlightQuoteProps) => {
  const blockRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const inView = useInView(titleRef, { once: true, margin: "0px 0px -15% 0px" });
  const [lit, setLit] = useState(false);

  const { scrollYProgress } = useScroll({ target: blockRef, offset: ["start end", "end start"] });
  const { scrollYProgress: centre } = useScroll({ target: blockRef, offset: ["start center", "end center"] });
  useMotionValueEvent(centre, "change", (value) => setLit(value > 0.25));

  const leftTop = useTransform(scrollYProgress, [0, 1], ["-8%", "36%"]);
  const rightTop = useTransform(scrollYProgress, [0, 1], ["104%", "60%"]);

  const segments = parts.map((part) => ({
    text: part.text,
    highlight: Boolean(part.highlight),
    groups: groupWordsMinTwo(part.text),
  }));

  const totalGroups = segments.reduce((sum, seg) => sum + seg.groups.length, 0);
  let globalIndex = 0;

  const shown = reduce || inView;
  const coloured = lit || Boolean(reduce);
  const step = Math.min(0.04, 0.9 / Math.max(totalGroups, 1));
  const [left, right] = photos;

  return (
    <section aria-label={ariaLabel ?? "Statement"} className={cn("relative overflow-hidden py-[var(--section-space)] text-foreground", className)}>
      <div ref={blockRef} className="relative mx-auto w-[var(--container)] lg:py-[clamp(5rem,11vw,10rem)]">
        <h2 ref={titleRef} className="relative z-10 mx-auto w-full max-w-[48rem] text-balance text-center text-[length:var(--text-h1)] leading-[1.15]">
          {segments.map((segment, segmentIndex) => (
            <Fragment key={segmentIndex}>
              <div className="sr-only">{segment.text}</div>
              <div aria-hidden="true" className="contents">
                {segment.groups.map((group, groupIndex) => {
                  const currentIndex = globalIndex++;
                  return (
                    <Fragment key={groupIndex}>
                      <div className="inline-flex overflow-hidden py-[0.15em] -my-[0.15em] align-top">
                        <motion.div
                          initial={reduce ? false : { y: "110%" }}
                          animate={{ y: shown ? "0%" : "110%" }}
                          transition={{ duration: kit.base, ease: kit.ease, delay: currentIndex * step }}
                          className={cn("whitespace-nowrap", segment.highlight && "text-accent")}
                        >
                          {group}
                        </motion.div>
                      </div>
                      {groupIndex < segment.groups.length - 1 || segmentIndex < segments.length - 1 ? " " : null}
                    </Fragment>
                  );
                })}
              </div>
            </Fragment>
          ))}
        </h2>
        {author && (
          <div className="relative z-10 mt-[clamp(1.75rem,3vw,2.5rem)] flex flex-col items-center gap-[1rem] text-center">
            <motion.div
              initial={reduce ? false : { scaleY: 0 }}
              animate={{ scaleY: shown ? 1 : 0 }}
              transition={{ duration: kit.base, ease: kit.ease, delay: totalGroups * step + 0.1 }}
              className="h-[clamp(2rem,4vw,3rem)] w-px origin-top bg-foreground/20"
            />
            <div className="overflow-hidden">
              <motion.div
                initial={reduce ? false : { y: "110%" }}
                animate={{ y: shown ? "0%" : "110%" }}
                transition={{ duration: kit.base, ease: kit.ease, delay: totalGroups * step + 0.25 }}
              >
                <p className="text-[length:var(--text-small)] font-bold leading-[1.4]">{author.name}</p>
                {author.role && <p className="text-[length:var(--text-small)] leading-[1.4] text-muted-foreground">{author.role}</p>}
              </motion.div>
            </div>
          </div>
        )}
        {left && (
          <motion.div
            style={(reduce ? { top: "10%" } : { top: leftTop }) as MotionStyle}
            className="absolute left-0 hidden w-[14%] lg:block xl:w-[18.75%]"
          >
            <Media
              src={left.imageSrc}
              alt={left.imageAlt ?? ""}
              loading="lazy"
              decoding="async"
              className={cn(
                "aspect-[3/2] w-full rounded-[var(--radius-image)] object-cover transition-[filter] duration-[600ms] ease-[var(--ease-out)]",
                coloured ? "saturate-100" : "saturate-0",
              )}
            />
          </motion.div>
        )}
        {right && (
          <motion.div
            style={(reduce ? { top: "82%", y: "-100%" } : { top: rightTop, y: "-100%" }) as MotionStyle}
            className="absolute right-0 hidden w-[14%] lg:block xl:w-[18.75%]"
          >
            <Media
              src={right.imageSrc}
              alt={right.imageAlt ?? ""}
              loading="lazy"
              decoding="async"
              className={cn(
                "aspect-[3/2] w-full rounded-[var(--radius-image)] object-cover transition-[filter] duration-[600ms] ease-[var(--ease-out)]",
                coloured ? "saturate-100" : "saturate-0",
              )}
            />
          </motion.div>
        )}
        {photos.length > 0 && (
          <div className={cn("mt-[clamp(2.5rem,8vw,4rem)] grid gap-[var(--gap)] lg:hidden", photos.length > 1 ? "grid-cols-2" : "grid-cols-1")}>
            {photos.slice(0, 2).map((photo, index) => (
              <Media
                key={index}
                src={photo.imageSrc}
                alt={photo.imageAlt ?? ""}
                loading="lazy"
                decoding="async"
                className={cn(
                  "aspect-[3/2] w-full rounded-[var(--radius-image)] object-cover transition-[filter] duration-[600ms] ease-[var(--ease-out)]",
                  coloured ? "saturate-100" : "saturate-0",
                )}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default StatementHighlightQuote;
