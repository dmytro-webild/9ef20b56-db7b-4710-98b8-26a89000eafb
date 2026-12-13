import { Outlet } from "react-router-dom";
import NavbarYellowTile from "@/components/navbars/NavbarYellowTile";
import FooterColumnLines from "@/components/sections/footer/FooterColumnLines";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="ink" data-card="plain" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarYellowTile
          brand="JATEM"
          navItems={[
            {
              name: "Home",
              href: "#home"
            },
            {
              name: "Philosophy",
              href: "#statement-highlight-quote-1"
            },
            {
              name: "Staples",
              href: "#services"
            },
            {
              name: "Series",
              href: "#gallery"
            },
            {
              name: "Access",
              href: "#pricing-line-columns"
            }
          ]}
          cta={{
            text: "Early Access »",
            href: "#pricing-line-columns"
          }}
          socials={[
            {
              text: "Instagram",
              href: "#"
            },
            {
              text: "YouTube",
              href: "#"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="ink" data-card="plain" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterColumnLines
          brand="JATEM"
          columns={[
            {
              title: "Explore",
              links: [
                {
                  text: "Home",
                  href: "#home"
                },
                {
                  text: "Philosophy",
                  href: "#statement-highlight-quote-1"
                },
                {
                  text: "Staples",
                  href: "#services"
                },
                {
                  text: "Vanguard Series",
                  href: "#gallery"
                },
                {
                  text: "Tiered Access",
                  href: "#pricing-line-columns"
                },
                {
                  text: "FAQ",
                  href: "#faq-highlight-rows"
                }
              ]
            },
            {
              title: "Socials",
              links: [
                {
                  text: "Instagram",
                  href: "#"
                },
                {
                  text: "Lookbook Archive",
                  href: "#"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "care@jatemclothing.com",
                  href: "mailto:care@jatemclothing.com"
                },
                {
                  text: "452 Broome St, New York, NY 10013",
                  href: "#"
                }
              ]
            }
          ]}
          credit={{
            text: "© 2026 JATEM. All rights reserved.",
            href: "#home"
          }}
          legalLinks={[
            {
              text: "Privacy Policy",
              href: "#"
            },
            {
              text: "Terms of Service",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
