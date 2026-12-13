import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { getProductById, productsData, type Product } from "@/data/products";
import Media from "@/components/kit/Media";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import NickhoRollLabel from "@/components/kit/NickhoRollLabel";
import { preventWidows } from "@/utils/textUtils";
import { useStripeCheckout } from "@/utils/stripeCheckout";

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product: Product | undefined = getProductById(slug || "");
  const [selectedImage, setSelectedImage] = useState<string>("");
  const reduce = useReducedMotion();
  const { openCheckout } = useStripeCheckout();

  useEffect(() => {
    if (product) {
      setSelectedImage(product.imageSrc);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [product, slug]);

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center py-[var(--section-space)] px-4 text-center bg-background text-foreground">
        <h1 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] uppercase mb-4 tracking-normal">
          Item Not Found
        </h1>
        <p className="text-muted-foreground text-[length:var(--text-body)] mb-8 max-w-md leading-[1.6]">
          The requested product or design item could not be found in our current catalog.
        </p>
        <Link to="/#products" className="btn-primary">
          <NickhoRollLabel text="Back to Collections" />
        </Link>
      </div>
    );
  }

  const relatedProducts = productsData.filter((p) => p.id !== product.id).slice(0, 3);
  const images =
    product.additionalImages && product.additionalImages.length > 0
      ? product.additionalImages
      : [product.imageSrc];

  return (
    <article className="pt-[clamp(6rem,10vh,8rem)] pb-[var(--section-space)] bg-background text-foreground">
      <div className="mx-auto w-[var(--container)]">
        {/* Navigation / Breadcrumb */}
        <div className="mb-8 flex items-center justify-between border-b border-foreground/10 pb-4">
          <Link
            to="/#products"
            className="btn-link inline-flex items-center gap-2 text-[length:var(--text-small)] font-normal text-muted-foreground hover:text-foreground transition-colors"
          >
            <span aria-hidden="true">&larr;</span> Back to Designs & Products
          </Link>
          <span className="text-[length:var(--text-small)] uppercase font-[family-name:var(--font-heading)] tracking-wider text-muted-foreground">
            {product.category}
          </span>
        </div>

        {/* Product Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[clamp(2.5rem,5vw,4.5rem)] items-start">
          {/* Left Column: Image Showcase */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EXPO }}
            className="flex flex-col gap-4"
          >
            <div className="relative aspect-square w-full overflow-hidden rounded-[var(--radius-image)] border border-border/40 bg-card shadow-xl">
              <Media
                src={selectedImage || product.imageSrc}
                alt={product.imageAlt}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            {images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2 pt-1">
                {images.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSelectedImage(img)}
                    className={`relative aspect-square w-20 shrink-0 overflow-hidden rounded-[var(--radius)] border transition-all ${
                      selectedImage === img
                        ? "border-accent scale-105 shadow-md"
                        : "border-border/40 opacity-70 hover:opacity-100 hover:border-foreground/40"
                    }`}
                  >
                    <Media
                      src={img}
                      alt={`${product.title} view ${i + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Right Column: Detail Information */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EXPO, delay: 0.15 }}
            className="flex flex-col gap-6"
          >
            <div className="border-b border-foreground/10 pb-6 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span className="inline-block rounded-[var(--radius)] border border-accent/30 bg-accent/10 px-3 py-1 text-[length:var(--text-small)] font-[family-name:var(--font-heading)] uppercase tracking-wider text-accent">
                  {product.category}
                </span>
                {product.meta && (
                  <span className="text-[length:var(--text-small)] text-muted-foreground uppercase tracking-wider font-[family-name:var(--font-heading)]">
                    {product.meta}
                  </span>
                )}
              </div>
              <h1 className="text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] uppercase leading-[1.1] text-foreground">
                {preventWidows(product.title)}
              </h1>
              <p className="font-[family-name:var(--font-heading)] text-[length:min(calc(var(--text-h1)*1.2),2.5rem)] text-accent uppercase leading-none tabular-nums">
                {product.price}
              </p>
            </div>

            <div className="border-b border-foreground/10 pb-6 flex flex-col gap-3">
              <h2 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] uppercase leading-[1.1]">
                Description
              </h2>
              <p className="text-[length:var(--text-body)] leading-[1.6] text-muted-foreground text-pretty">
                {preventWidows(product.fullDescription)}
              </p>
            </div>

            {product.details && product.details.length > 0 && (
              <div className="border-b border-foreground/10 pb-6 flex flex-col gap-4">
                <h2 className="text-[length:var(--text-h3)] font-[family-name:var(--font-heading)] uppercase leading-[1.1]">
                  Features & Details
                </h2>
                <ul className="flex flex-col gap-2.5">
                  {product.details.map((detail, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 border-t border-foreground/10 pt-2.5 text-[length:var(--text-body)] text-foreground"
                    >
                      <div
                        aria-hidden="true"
                        className="mt-[0.55em] size-1.5 shrink-0 bg-accent"
                      />
                      <span className="min-w-0 leading-[1.4]">{preventWidows(detail)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => openCheckout(product)}
                className="btn-primary text-center justify-center w-full text-base py-3.5 shadow-xl hover:shadow-accent/20"
              >
                <NickhoRollLabel text={`Buy It Now • ${product.price}`} />
              </button>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://maps.google.com/?q=6240+Coral+Ridge+Drive+%23108,+Coral+Springs,+FL+33076"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary text-center justify-center flex-1"
                >
                  <NickhoRollLabel text="Visit Store in Coral Springs" />
                </a>
                <a
                  href="tel:9547557375"
                  className="btn-secondary text-center justify-center flex-1"
                >
                  <NickhoRollLabel text="Call Boutique: 954.755.7375" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Related Items Section */}
        {relatedProducts.length > 0 && (
          <section className="mt-[clamp(4rem,8vh,6rem)] border-t border-foreground/10 pt-[clamp(2.5rem,5vw,4rem)]">
            <MaskedLineReveal
              tag="h2"
              text="Explore More Designs & Collections"
              duration={0.6}
              stagger={0.04}
              ease={EXPO}
              className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] uppercase mb-8 text-center lg:text-left text-foreground leading-[1.1]"
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={reduce ? false : { opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 0.6, ease: EXPO, delay: index * 0.1 }}
                  className="h-full"
                >
                  <div className="group flex flex-col h-full overflow-hidden rounded-[var(--radius-card)] border border-border/40 bg-card text-card-foreground shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-accent">
                    <Link to={item.href} className="relative aspect-[4/3] w-full overflow-hidden bg-muted/20">
                      <Media
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>
                    <div className="p-5 flex flex-col flex-grow gap-2">
                      <span className="text-[length:var(--text-small)] text-accent font-[family-name:var(--font-heading)] uppercase tracking-wider">
                        {item.category}
                      </span>
                      <Link to={item.href}>
                        <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase leading-[1.2] group-hover:text-accent transition-colors">
                          {preventWidows(item.title)}
                        </h3>
                      </Link>
                      <p className="text-[length:var(--text-small)] text-muted-foreground line-clamp-2 leading-[1.4]">
                        {preventWidows(item.description)}
                      </p>
                      <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-border/40">
                        <span className="text-[length:var(--text-body)] font-[family-name:var(--font-heading)] uppercase text-foreground font-bold">
                          {item.price}
                        </span>
                        <button
                          type="button"
                          onClick={() => openCheckout(item)}
                          className="btn-primary text-xs py-1.5 px-3"
                        >
                          Buy It Now
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
