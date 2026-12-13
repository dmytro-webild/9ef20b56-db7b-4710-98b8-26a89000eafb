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
          title="WHAT MAKES YOU UNIQUE?"
          badgeText="JATEM BOUTIQUE • DIGITAL RUNWAY & LUXURY COLLECTION"
          description="A digital runway where every detail reflects your brand. Discover refined aesthetics, timeless fashion, and a seamless shopping journey with exclusive casual and evening wear."
          products={[
            {
              title: "Tiarre Hawaii Flower Dress",
              price: "$89.00",
              imageSrc: "https://jatemclothing.com/cdn/shop/files/IMG_5673_360x.jpg?v=1754510163&_wi=2",
              imageAlt: "Tiarre Hawaii Flower Pattern Dress",
              href: "/product/tiarre-hawaii-flower-pattern-dress",
              badge: "BESTSELLER"
            },
            {
              title: "Hombre Tye Dye Mini",
              price: "$89.00",
              imageSrc: "https://jatemclothing.com/cdn/shop/files/IMG_9287_1512x.jpg?v=1732917849&_wi=1",
              imageAlt: "Hombre Tye Dye Mini Tiarre Hawaii",
              href: "/product/hombre-tye-dye-mini-tiarre-hawaii",
              badge: "NEW ARRIVAL"
            },
            {
              title: "Tiarre Hawaii Ombre Dress",
              price: "$129.00",
              imageSrc: "https://jatemclothing.com/cdn/shop/files/IMG_5667_360x.jpg?v=1754506401&_wi=2",
              imageAlt: "Tiarre Hawaii Ombre Pink White Beige Dress",
              href: "/product/tiarre-hawaii-ombre-pink-white-beige",
              badge: "POPULAR"
            },
            {
              title: "Jelly Sandals Gold Studs",
              price: "$29.00",
              imageSrc: "https://jatemclothing.com/cdn/shop/products/Jelly_Sandals_Gold_Studs_300x300.jpg?v=1754510694&_wi=1",
              imageAlt: "Jelly Sandals Gold Studs",
              href: "/product/jelly-sandals-black-and-nude",
              badge: "MUST HAVE"
            }
          ]}
          stats={[
            {
              value: "15%",
              label: "OFF 1st Order"
            },
            {
              value: "Weekly",
              label: "New Arrivals"
            },
            {
              value: "Coral Springs",
              label: "Retail Store & Online"
            }
          ]}
          imageSrc="https://jatemclothing.com/cdn/shop/files/IMG_9287_1512x.jpg?v=1732917849&_wi=1"
          imageAlt="Jatem Boutique fashion store display"
          primaryButton={{
            text: "Shop Featured Items",
            href: "#products"
          }}
          secondaryButton={{
            text: "Store Location & Hours",
            href: "#pricing-line-columns"
          }}
        />
      </div>

      <div id="about" data-webild-section="StatementHighlightQuote" data-webild-section-id="StatementHighlightQuote-1" data-section="about">
        <StatementHighlightQuote
          parts={[
            {
              text: "This is what a luxury fashion experience should feel like — not just a storefront, but a "
            },
            {
              text: "digital runway where every detail reflects your brand.",
              highlight: true
            },
            {
              text: " Refined aesthetics, timeless typography, cinematic motion, and a seamless shopping journey — because luxury is never explained, it's experienced."
            }
          ]}
          author={{
            name: "JATEM BOUTIQUE • DIGITAL RUNWAY",
            role: "6240 Coral Ridge Drive #108, Coral Springs, FL & Online"
          }}
          photos={[
            {
              imageSrc: "https://jatemclothing.com/cdn/shop/files/Jatem_Boutique_Womens_Fashion_Store_Coral_Springs_FL_530x530.png?v=1754578759&_wi=1",
              imageAlt: "Jatem Boutique Women's Fashion Store Coral Springs FL"
            },
            {
              imageSrc: "https://jatemclothing.com/cdn/shop/files/2015-12-19_18.55.24_1600x.jpg?v=1613663286&_wi=1",
              imageAlt: "Jatem Boutique clothing display"
            }
          ]}
        />
      </div>

      <div id="products" data-webild-section="FeaturesRideAlongRows" data-webild-section-id="FeaturesRideAlongRows-1" data-section="products" data-scene>
        <FeaturesRideAlongRows
          title="Designs & Product Collections"
          items={[
            {
              title: "Tiarre Hawaii One Size Flower Pattern Dress",
              description: "Beautiful summer flower pattern dress with a relaxed, comfortable silhouette in vibrant floral print.",
              meta: "$89.00",
              href: "/product/tiarre-hawaii-flower-pattern-dress",
              imageSrc: "https://jatemclothing.com/cdn/shop/files/IMG_5673_360x.jpg?v=1754510163&_wi=2",
              imageAlt: "Tiarre Hawaii One Size Flower Pattern Dress"
            },
            {
              title: "Hombre Tye Dye Mini One Size Tiarre Hawaii",
              description: "Signature Tiarre Hawaii mini dress crafted with soft ombre tie-dye coloring.",
              meta: "$89.00",
              href: "/product/hombre-tye-dye-mini-tiarre-hawaii",
              imageSrc: "https://jatemclothing.com/cdn/shop/files/IMG_9287_1512x.jpg?v=1732917849&_wi=1",
              imageAlt: "Hombre Tye Dye Mini One Size Tiarre Hawaii"
            },
            {
              title: "Tiarre Hawaii One Size Ombre Pink, White & Beige",
              description: "Elegant full-length Tiarre Hawaii dress featuring a gradient of soft pink, white, and beige tones.",
              meta: "$129.00",
              href: "/product/tiarre-hawaii-ombre-pink-white-beige",
              imageSrc: "https://jatemclothing.com/cdn/shop/files/IMG_5667_360x.jpg?v=1754506401&_wi=2",
              imageAlt: "Tiarre Hawaii One Size Ombre Pink, White & Beige Dress"
            },
            {
              title: "Black and White Flower Pattern Set",
              description: "Flowered pattern black and white matching top and bottom set (Small, Medium, Large).",
              meta: "$65.00",
              href: "/product/black-and-white-flower-pattern-set",
              imageSrc: "https://jatemclothing.com/cdn/shop/files/IMG_5660_360x.jpg?v=1754507005&_wi=1",
              imageAlt: "Black and White Flower Pattern Set"
            },
            {
              title: "Jelly Sandals - Black and Nude Colors",
              description: "Chic waterproof jelly sandals detailed with pyramid gold studs, available in black and nude.",
              meta: "$29.00",
              href: "/product/jelly-sandals-black-and-nude",
              imageSrc: "https://jatemclothing.com/cdn/shop/products/Jelly_Sandals_Gold_Studs_300x300.jpg?v=1754510694&_wi=1",
              imageAlt: "Jelly Sandals Gold Studs in Black and Nude"
            },
            {
              title: "Casual Wear & Everyday Essentials",
              description: "Weekly arrivals of casual tops, shorts, jeans, laid-back dresses, and comfortable daywear.",
              meta: "New Arrivals Weekly",
              href: "/product/casual-wear-everyday-essentials",
              imageSrc: "https://jatemclothing.com/cdn/shop/files/IMG_9287_1512x.jpg?v=1732917849",
              imageAlt: "Casual Wear & Tops Collection"
            },
            {
              title: "Evening Wear & Formal Dresses",
              description: "Glamorous evening dresses, cocktail gowns, and special holiday event attire.",
              meta: "In-Store & Online",
              href: "/product/evening-wear-formal-dresses",
              imageSrc: "https://jatemclothing.com/cdn/shop/files/2015-12-19_18.55.24_1600x.jpg?v=1613663286&_wi=2",
              imageAlt: "Evening Wear & Formal Dresses Collection"
            },
            {
              title: "Handbags, Purses & Clutches",
              description: "Trendy handbags, woven totes, chic clutches, and stylish purses to complete any look.",
              meta: "Boutique Exclusive",
              href: "/product/handbags-purses-clutches",
              imageSrc: "https://jatemclothing.com/cdn/shop/files/Jatem_Boutique_Womens_Fashion_Store_Coral_Springs_FL_530x530.png?v=1754578759&_wi=1",
              imageAlt: "Handbags & Accessories Collection"
            },
            {
              title: "Jatem Store Gift Card",
              description: "The ideal gift for brick and mortar store shopping at our Coral Springs, FL retail location.",
              meta: "From $25.00",
              href: "/product/jatem-store-gift-card",
              imageSrc: "https://jatemclothing.com/cdn/shop/files/JatemLogoPNG_540x.png?v=1613695260",
              imageAlt: "Jatem Store Gift Card"
            }
          ]}
          viewText="Explore"
        />
      </div>

      <div id="gallery" data-webild-section="GalleryRadialArc" data-webild-section-id="GalleryRadialArc-1" data-section="gallery" data-gallery>
        <GalleryRadialArc
          title="Boutique Designs Showcase"
          items={[
            {
              title: "Tiarre Hawaii One Size Flower Pattern Dress",
              description: "Vibrant watercolor summer floral pattern dress with relaxed silhouette.",
              meta: "$89.00",
              href: "/product/tiarre-hawaii-flower-pattern-dress",
              imageSrc: "https://jatemclothing.com/cdn/shop/files/IMG_5673_360x.jpg?v=1754510163&_wi=2",
              imageAlt: "Tiarre Hawaii Flower Pattern Dress"
            },
            {
              title: "Hombre Tye Dye Mini One Size Tiarre Hawaii",
              description: "Signature Tiarre Hawaii mini dress with soft ombre tie-dye.",
              meta: "$89.00",
              href: "/product/hombre-tye-dye-mini-tiarre-hawaii",
              imageSrc: "https://jatemclothing.com/cdn/shop/files/IMG_9287_1512x.jpg?v=1732917849&_wi=1",
              imageAlt: "Hombre Tye Dye Mini Tiarre Hawaii"
            },
            {
              title: "Black and White Flower Pattern Set",
              description: "Flowered pattern black and white matching top & bottom set.",
              meta: "$65.00",
              href: "/product/black-and-white-flower-pattern-set",
              imageSrc: "https://jatemclothing.com/cdn/shop/files/IMG_5660_360x.jpg?v=1754507005&_wi=2",
              imageAlt: "Black and White Matching Set"
            },
            {
              title: "Tiarre Hawaii One Size Ombre Pink, White & Beige",
              description: "Elegant full-length Tiarre Hawaii dress in soft gradient tones.",
              meta: "$129.00",
              href: "/product/tiarre-hawaii-ombre-pink-white-beige",
              imageSrc: "https://jatemclothing.com/cdn/shop/files/IMG_5667_360x.jpg?v=1754506401&_wi=2",
              imageAlt: "Tiarre Hawaii Ombre Pink White Beige Dress"
            },
            {
              title: "Jelly Sandals - Black and Nude Colors",
              description: "Chic waterproof jelly sandals with pyramid gold studs.",
              meta: "$29.00",
              href: "/product/jelly-sandals-black-and-nude",
              imageSrc: "https://jatemclothing.com/cdn/shop/products/Jelly_Sandals_Gold_Studs_300x300.jpg?v=1754510694&_wi=1",
              imageAlt: "Jelly Sandals Gold Studs Black and Nude"
            },
            {
              title: "Colorful Watercolor Tropical Pattern Design",
              description: "Vibrant watercolor tropical floral motif on luxury resort fabric.",
              meta: "$95.00",
              href: "/product/colorful-watercolor-tropical-pattern",
              imageSrc: "https://jatemclothing.com/cdn/shop/files/IMG_5673_360x.jpg?v=1754510163",
              imageAlt: "Colorful watercolor tropical pattern design"
            },
            {
              title: "Jatem Boutique Coral Springs Store Display",
              description: "Our Coral Springs boutique retail store and display.",
              meta: "Visit In-Store",
              href: "/product/jatem-boutique-coral-springs-store-display",
              imageSrc: "https://jatemclothing.com/cdn/shop/files/2015-12-19_18.55.24_1600x.jpg?v=1613663286",
              imageAlt: "Jatem Boutique Coral Springs Store Display"
            }
          ]}
        />
      </div>

      <div id="pricing-line-columns" data-webild-section="PricingLineColumns" data-webild-section-id="PricingLineColumns-1" data-section="pricing-line-columns">
        <PricingLineColumns
          title="Visit Us & Exclusive Perks"
          ariaLabel="Boutique information and newsletter offers"
          items={[
            {
              name: "Coral Springs Boutique",
              price: "Visit Us",
              description: "Spoil yourself or get that special someone a unique gift in our Coral Springs retail store.",
              imageSrc: "https://jatemclothing.com/cdn/shop/files/Jatem_Boutique_Womens_Fashion_Store_Coral_Springs_FL_530x530.png?v=1754578759&_wi=2",
              imageAlt: "Coral Springs Boutique store display",
              features: [
                "6240 Coral Ridge Drive #108, Coral Springs, FL 33076",
                "Support Phone: 954.755.7375",
                "Support Email: jatemboutique@yahoo.com",
                "Mon - Fri: 10am - 8pm | Sat: 10am - 8pm | Sun: 11am - 5pm"
              ],
              cta: {
                text: "Get Directions",
                href: "https://maps.google.com/?q=6240+Coral+Ridge+Drive+%23108,+Coral+Springs,+FL+33076"
              },
              featured: false
            },
            {
              name: "Newsletter Subscriber",
              price: "15% OFF",
              description: "Subscribe to our newsletter and get 15% OFF your first online purchase plus VIP event invites.",
              imageSrc: "https://jatemclothing.com/cdn/shop/files/IMG_9287_1512x.jpg?v=1732917849&_wi=1",
              imageAlt: "Exclusive discount on clothing collection",
              features: [
                "15% OFF discount on first online store purchase",
                "Weekly updates on brand new clothing arrivals",
                "Invites to Jatem girls fashion show events & parties",
                "Exclusive social media promotions (@JatemFashion)"
              ],
              cta: {
                text: "Subscribe for 15% OFF",
                href: "mailto:jatemboutique@yahoo.com?subject=Newsletter%2015%25%20OFF%20Subscribe"
              },
              featured: true
            }
          ]}
        />
      </div>

      <div id="testimonial-highlight-skip" data-webild-section="TestimonialHighlightSkip" data-webild-section-id="TestimonialHighlightSkip-1" data-section="testimonial-highlight-skip">
        <TestimonialHighlightSkip
          title="What Our Shoppers Say"
          ariaLabel="Client testimonials"
          interval={5000}
          items={[
            {
              quote: "Jatem Boutique is my absolute favorite store in Coral Springs! The team styled me for a wedding and I got so many compliments.",
              name: "Sarah Jenkins",
              role: "Coral Springs Shopper",
              imageSrc: "https://jatemclothing.com/cdn/shop/files/IMG_5673_360x.jpg?v=1754510163&_wi=3",
              imageAlt: "Tiarre Hawaii Flower Dress"
            },
            {
              quote: "I love the warm and homey atmosphere at Jatem. Their Tiarre Hawaii dresses are so lightweight, flattering, and beautiful!",
              name: "Elena Martinez",
              role: "Verified Buyer",
              imageSrc: "https://jatemclothing.com/cdn/shop/files/IMG_5667_360x.jpg?v=1754506401&_wi=3",
              imageAlt: "Tiarre Hawaii Ombre Dress"
            },
            {
              quote: "Found the cutiest black and white set and jelly sandals here. Subscribing to the newsletter gave me 15% OFF right away!",
              name: "Michelle Brooks",
              role: "Online Customer",
              imageSrc: "https://jatemclothing.com/cdn/shop/files/IMG_5660_360x.jpg?v=1754507005&_wi=3",
              imageAlt: "Black and White Set"
            }
          ]}
        />
      </div>

      <div id="faq-highlight-rows" data-webild-section="FaqHighlightRows" data-webild-section-id="FaqHighlightRows-1" data-section="faq-highlight-rows">
        <FaqHighlightRows
          title="Frequently Asked Questions"
          ariaLabel="Frequently asked questions about Jatem Boutique"
          items={[
            {
              title: "Where is Jatem Boutique located?",
              description: "We are located at 6240 Coral Ridge Drive Ste #108, Coral Springs, FL 33076. Stop by our retail store or shop online anytime!"
            },
            {
              title: "What are your store hours?",
              description: "Our Coral Springs store is open Monday through Friday 10:00 AM - 8:00 PM, Saturday 10:00 AM - 8:00 PM, and Sunday 11:00 AM - 5:00 PM."
            },
            {
              title: "How can I reach customer support?",
              description: "You can reach us by phone at 954.755.7375 or email us at jatemboutique@yahoo.com."
            },
            {
              title: "How do I get 15% OFF my first purchase?",
              description: "Sign up for our newsletter with your email address to get 15% OFF your first online store purchase."
            },
            {
              title: "What items do you carry at Jatem Boutique?",
              description: "We carry women's casual and evening wear, dresses (including Tiarre Hawaii), tie-dye sets, jelly sandals, footwear, handbags, accessories, and store gift cards."
            },
            {
              title: "Do you host special events and fashion shows?",
              description: "Yes! We host holiday events and parties featuring Jatem girls fashion shows and food from local restaurants. Follow us on Instagram @JatemFashion for upcoming events."
            }
          ]}
        />
      </div>
    </>
  );
}
