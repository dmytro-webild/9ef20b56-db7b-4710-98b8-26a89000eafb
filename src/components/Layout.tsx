import { Outlet } from "react-router-dom";
import NavbarYellowTile from "@/components/navbars/NavbarYellowTile";
import FooterColumnLines from "@/components/sections/footer/FooterColumnLines";
import StripeCheckoutModal from "@/components/ui/StripeCheckoutModal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="ink" data-card="plain" data-pattern="none">
      <StripeCheckoutModal />
      <header data-webild-section="Header">
        <NavbarYellowTile
          brand="JATEM BOUTIQUE"
          logoSrc="https://jatemclothing.com/cdn/shop/files/JatemLogoPNG_540x.png?v=1613695260"
          navItems={[
            {
              name: "Home",
              href: "/#home"
            },
            {
              name: "About Us",
              href: "/#about"
            },
            {
              name: "Products",
              href: "/#products"
            },
            {
              name: "Gallery",
              href: "/#gallery"
            },
            {
              name: "Location",
              href: "/#pricing-line-columns"
            },
            {
              name: "Reviews",
              href: "/#testimonial-highlight-skip"
            },
            {
              name: "FAQ",
              href: "/#faq-highlight-rows"
            }
          ]}
          cta={{
            text: "Get Directions »",
            href: "https://maps.google.com/?q=6240+Coral+Ridge+Drive+%23108,+Coral+Springs,+FL+33076"
          }}
          socials={[
            {
              text: "Instagram",
              href: "https://instagram.com/jatemboutique"
            },
            {
              text: "Facebook",
              href: "https://facebook.com/jatemboutique"
            },
            {
              text: "Pinterest",
              href: "https://pinterest.com/jatemboutique"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="ink" data-card="plain" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterColumnLines
          brand="JATEM BOUTIQUE"
          logoSrc="https://jatemclothing.com/cdn/shop/files/JatemLogoPNG_540x.png?v=1613695260"
          columns={[
            {
              title: "Store Location & Hours",
              links: [
                {
                  text: "6240 Coral Ridge Drive #108, Coral Springs, FL 33076",
                  href: "https://maps.google.com/?q=6240+Coral+Ridge+Drive+%23108,+Coral+Springs,+FL+33076"
                },
                {
                  text: "Mon - Fri: 10:00 AM - 8:00 PM",
                  href: "/#pricing-line-columns"
                },
                {
                  text: "Saturday: 10:00 AM - 8:00 PM",
                  href: "/#pricing-line-columns"
                },
                {
                  text: "Sunday: 11:00 AM - 5:00 PM",
                  href: "/#pricing-line-columns"
                }
              ]
            },
            {
              title: "Contact & Support",
              links: [
                {
                  text: "Phone: 954.755.7375",
                  href: "tel:9547557375"
                },
                {
                  text: "Email: jatemboutique@yahoo.com",
                  href: "mailto:jatemboutique@yahoo.com"
                },
                {
                  text: "Click for Google Maps Directions",
                  href: "https://maps.google.com/?q=6240+Coral+Ridge+Drive+%23108,+Coral+Springs,+FL+33076"
                }
              ]
            },
            {
              title: "Follow Us",
              links: [
                {
                  text: "Instagram @JatemFashion",
                  href: "https://instagram.com/jatemboutique"
                },
                {
                  text: "Facebook @jatemboutique",
                  href: "https://facebook.com/jatemboutique"
                },
                {
                  text: "Twitter @jatemboutique",
                  href: "https://twitter.com/jatemboutique"
                },
                {
                  text: "Pinterest @jatemboutique",
                  href: "https://pinterest.com/jatemboutique"
                }
              ]
            }
          ]}
          credit={{
            text: "© 2026 Jatem Boutique. All rights reserved.",
            href: "/#home"
          }}
          legalLinks={[
            {
              text: "Refund Policy",
              href: "/#products"
            },
            {
              text: "Privacy Policy",
              href: "/#products"
            },
            {
              text: "Terms of Service",
              href: "/#products"
            }
          ]}
        />
      </footer>
    </div>
  );
}
