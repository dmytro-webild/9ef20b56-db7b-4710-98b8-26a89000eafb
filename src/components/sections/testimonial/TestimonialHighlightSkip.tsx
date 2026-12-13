import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import CardWheelSlider, { type CardWheelSliderItem } from "@/components/animation/CardWheelSlider";
import Media from "@/components/kit/Media";
import { preventWidows } from "@/utils/textUtils";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type Testimonial = {
  quote: string;
  name: string;
  role?: string;
  imageSrc?: string;
  imageAlt?: string;
};

export type TestimonialHighlightSkipProps = {
  title: string;
  items: Testimonial[];
  interval?: number;
  ariaLabel?: string;
  className?: string;
};

const TestimonialHighlightSkip = ({
  title,
  items,
  ariaLabel,
  className,
}: TestimonialHighlightSkipProps) => {
  const wheelItems: CardWheelSliderItem[] = items.map((item) => ({
    quote: item.quote,
    name: item.name,
    role: item.role,
    imageSrc: item.imageSrc,
    imageAlt: item.imageAlt,
  }));

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn("relative bg-background py-[var(--section-space)] text-foreground overflow-hidden", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col items-center gap-[clamp(2.5rem,5vw,4.5rem)]">
        <MaskedLineReveal
          tag="h2"
          text={preventWidows(title)}
          from="110%"
          duration={0.6}
          stagger={0.04}
          ease={[0.16, 1, 0.3, 1]}
          className="max-w-[32rem] text-balance text-center text-[length:var(--text-h1)] leading-[1.1]"
        />

        <div className="w-full">
          <CardWheelSlider
            items={wheelItems}
            carouselLabel="Shopper reviews wheel"
            slidesLabel="Shopper reviews"
            previousLabel="Previous review"
            nextLabel="Next review"
            renderItem={(activeIndex) => {
              const item = items[activeIndex];
              if (!item) return null;
              return (
                <div className="flex w-72 md:w-88 flex-col gap-4 p-5 md:p-6">
                  {item.imageSrc && (
                    <div className="relative aspect-4/3 w-full overflow-hidden rounded-[var(--radius-image)] border border-border/40">
                      <Media
                        src={item.imageSrc}
                        alt={item.imageAlt || item.name}
                        draggable={false}
                        className="absolute inset-0 size-full object-cover"
                      />
                    </div>
                  )}
                  <blockquote className="font-[family-name:var(--font-body)] text-[length:var(--text-body)] leading-relaxed text-muted-foreground text-pretty">
                    "{preventWidows(item.quote)}"
                  </blockquote>
                  <div className="mt-auto flex flex-col gap-0.5 border-t border-border/40 pt-3">
                    <p className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase tracking-[var(--heading-tracking)] text-foreground">
                      {preventWidows(item.name)}
                    </p>
                    {item.role && (
                      <p className="text-[length:var(--text-small)] leading-[1.4] text-muted-foreground">
                        {item.role}
                      </p>
                    )}
                  </div>
                </div>
              );
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default TestimonialHighlightSkip;
