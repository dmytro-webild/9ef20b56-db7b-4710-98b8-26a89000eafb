import HeroStatsTakeover from "@/components/sections/hero/HeroStatsTakeover";
import StatementHighlightQuote from "@/components/sections/statement/StatementHighlightQuote";
import FeaturesRideAlongRows from "@/components/sections/features/FeaturesRideAlongRows";
import GalleryRadialArc from "@/components/sections/gallery/GalleryRadialArc";
import PricingLineColumns from "@/components/sections/pricing/PricingLineColumns";
import TestimonialHighlightSkip from "@/components/sections/testimonial/TestimonialHighlightSkip";
import FaqHighlightRows from "@/components/sections/faq/FaqHighlightRows";

export default function HomePage() {
  return (
    <>
      <div id="home" data-webild-section="HeroStatsTakeover" data-webild-section-id="HeroStatsTakeover-1" data-section="home">
        <HeroStatsTakeover
          title="JATEM Minimalist Streetwear"
          description="Streetwear distilled to clean lines, heavy fabrics, and architectural cuts for modern daily wear."
          stats={[
            {
              value: "10k+",
              label: "Members"
            },
            {
              value: "98%",
              label: "Quality Score"
            },
            {
              value: "100%",
              label: "Ethical Origin"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/workshop-is-full-work-by-tailors_329181-14375.jpg"
          imageAlt="tailors working in a studio"
          primaryButton={{
            text: "Explore series",
            href: "#gallery"
          }}
          secondaryButton={{
            text: "Our philosophy",
            href: "#statement-highlight-quote-1"
          }}
        />
      </div>

      <div id="statement-highlight-quote-1" data-webild-section="StatementHighlightQuote" data-webild-section-id="StatementHighlightQuote-1" data-section="statement-highlight-quote-1">
        <StatementHighlightQuote
          parts={[
            {
              text: "We cut away excess noise to let custom textiles and precise architectural proportions speak."
            },
            {
              text: "Raw urban utility meets restraint.",
              highlight: true
            },
            {
              text: "We craft substantial garments that remain completely effortless from the very first wear."
            },
            {
              text: "Pure minimalist structure.",
              highlight: true
            }
          ]}
          author={{
            name: "Jordan Foster",
            role: "Creative Director"
          }}
          photos={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-with-classic-shirts_23-2150828621.jpg",
              imageAlt: "Still life with classic shirts"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/school-scene-with-queer-teens_23-2150379366.jpg",
              imageAlt: "three friends standing in a doorway"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesRideAlongRows" data-webild-section-id="FeaturesRideAlongRows-1" data-section="services" data-scene>
        <FeaturesRideAlongRows
          title="Rotational staples"
          items={[
            {
              title: "Essential Tee",
              description: "280 GSM combed organic cotton with a slight drop shoulder.",
              meta: "280 GSM Cotton",
              imageSrc: "https://img.b2bpic.net/free-photo/little-girl-holding-fingers-head-as-bull-horns-black-t-shirt-mask-looking-funny-front-view_176474-33730.jpg",
              imageAlt: "Little girl holding fingers over head as bull horns in black t-shirt, mask and looking funny , front view."
            },
            {
              title: "Utility Joggers",
              description: "Tapered dense fleece with concealed side zip pockets.",
              meta: "Dense Fleece",
              imageSrc: "https://img.b2bpic.net/free-photo/grunge-scratch-texture-aged-paint_1194-9473.jpg",
              imageAlt: "grunge scratch texture on paint"
            },
            {
              title: "Oversized Hoodie",
              description: "500 GSM double-lined hood fleece engineered without drawstrings.",
              meta: "500 GSM Fleece",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-smiley-woman-with-earphones_23-2149429040.jpg",
              imageAlt: "Side view smiley woman with earphones"
            },
            {
              title: "Tailored Jacket",
              description: "Architectural wool blend cut with concealed front snap closures.",
              meta: "Wool Blend",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-tie-dye-textile_23-2148778221.jpg",
              imageAlt: "top view of tie-dye textile"
            },
            {
              title: "Minimalist Cap",
              description: "Unstructured six-panel crown made from matte water-resistant nylon.",
              meta: "Matte Nylon",
              imageSrc: "https://img.b2bpic.net/free-photo/photo-wall-texture-pattern_58702-14994.jpg",
              imageAlt: "photo of wall texture pattern"
            }
          ]}
          viewText="Explore"
        />
      </div>

      <div id="gallery" data-webild-section="GalleryRadialArc" data-webild-section-id="GalleryRadialArc-1" data-section="gallery" data-gallery>
        <GalleryRadialArc
          title="Vanguard"
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/non-binary-person-looking-away_23-2148757515.jpg",
              imageAlt: "Non binary person looking away"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/woman-black-sweater-threatens_140725-7577.jpg",
              imageAlt: "Woman in black sweater threatens"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/lifestyle-young-friends-outdoors_23-2148140852.jpg",
              imageAlt: "three friends sitting outdoors"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/sad-looking-young-bearded-man-blank-black-longsleeve-cotton-sweatshirt-felt-mountain-hat-with-white-brick-walls_346278-932.jpg",
              imageAlt: "Sad looking young bearded man in blank black longsleeve cotton sweatshirt and felt mountain hat with white brick walls"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/man-putting-sneaker-studio-shoot_53876-97145.jpg",
              imageAlt: "Man putting on sneaker studio shoot"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/we-have-new-order-this-dress_329181-14379.jpg",
              imageAlt: "tailors reviewing dress design"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-fashion-designer-s-office_23-2150543700.jpg",
              imageAlt: "fashion designer workspace"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/fashion-portrait-young-businessman-handsome-model-man-dressed-elegant-brown-suit-with-accessories_158538-11181.jpg",
              imageAlt: "Fashion portrait of young businessman handsome model man dressed in elegant brown suit with accessories"
            }
          ]}
        />
      </div>

      <div id="pricing-line-columns" data-webild-section="PricingLineColumns" data-webild-section-id="PricingLineColumns-1" data-section="pricing-line-columns">
        <PricingLineColumns
          title="Tiered Release Access"
          ariaLabel="Membership access tiers"
          items={[
            {
              name: "Core Access",
              price: "$99/yr",
              description: "Guaranteed access to main seasonal drops before general launch.",
              features: [
                "24-hour priority drop window",
                "Complimentary global standard shipping",
                "Private seasonal lookbook access"
              ],
              cta: {
                text: "Reserve Access",
                href: "#faq-highlight-rows"
              },
              featured: false
            },
            {
              name: "Elite Access",
              price: "$199/yr",
              description: "Full access to limited capsule releases, sample sales, and studio events.",
              features: [
                "48-hour priority reservation",
                "Private studio showroom invites",
                "Dedicated client concierge",
                "Complimentary global express shipping"
              ],
              cta: {
                text: "Reserve Access",
                href: "#faq-highlight-rows"
              },
              featured: true
            }
          ]}
        />
      </div>

      <div id="testimonial-highlight-skip" data-webild-section="TestimonialHighlightSkip" data-webild-section-id="TestimonialHighlightSkip-1" data-section="testimonial-highlight-skip">
        <TestimonialHighlightSkip
          title="From the community"
          ariaLabel="Client testimonials"
          interval={5000}
          items={[
            {
              quote: "The structural drape and heavy organic cotton make the heavy hoodie an essential *daily wardrobe centerpiece*.",
              name: "Jordan Foster",
              role: "Creative Director"
            },
            {
              quote: "Precision tailoring meets clean urban lines. The oversized blazer has become my *go-to gallery uniform*.",
              name: "Natalie Morales",
              role: "Architect"
            },
            {
              quote: "Uncompromising fabric weight and clean seam alignment. JATEM balances *architectural form with comfort* perfectly.",
              name: "Ryan Bennett",
              role: "Industrial Designer"
            },
            {
              quote: "Minimalist aesthetics done right. The subtle texture of their drop-shoulder tees brings *tactile depth to layering*.",
              name: "Leah Webb",
              role: "Fashion Stylist"
            },
            {
              quote: "Clean lines and immaculate construction. These trousers hold their silhouette *through long creative shoots* effortlessly.",
              name: "Tyler Turner",
              role: "Photographer"
            },
            {
              quote: "Understated elegance with sharp proportions. JATEM redefined what *high-fashion streetwear* should feel like.",
              name: "Rachel Ramirez",
              role: "Visual Artist"
            }
          ]}
        />
      </div>

      <div id="faq-highlight-rows" data-webild-section="FaqHighlightRows" data-webild-section-id="FaqHighlightRows-1" data-section="faq-highlight-rows">
        <FaqHighlightRows
          title="Common questions"
          ariaLabel="Frequently asked questions about JATEM"
          items={[
            {
              title: "How long does global shipping take?",
              description: "Orders ship worldwide from our warehouse via express courier within 3 to 5 business days."
            },
            {
              title: "What is the return and exchange policy?",
              description: "Unworn garments with original tags attached can be returned or exchanged within 30 days of delivery."
            },
            {
              title: "How should I care for my garments?",
              description: "We recommend cold machine washing inside out and flat air drying to preserve garment structure."
            },
            {
              title: "How do JATEM garments fit?",
              description: "All items feature a relaxed contemporary fit. Consult exact shoulder and chest measurements provided on each item page."
            },
            {
              title: "What fabrics and materials are used?",
              description: "We use 100% GOTS-certified organic cotton, recycled polyester blends, and custom Japanese technical fabrics."
            },
            {
              title: "How do I reach customer support?",
              description: "Reach our support team at care@jatemclothing.com for order inquiries and sizing assistance."
            }
          ]}
        />
      </div>
    </>
  );
}
