import { useState, useEffect, type ReactNode } from "react";
import { type PayableItem, StripeCheckoutContext } from "@/utils/stripeCheckout";

export function StripeCheckoutProvider({ children }: { children: ReactNode }) {
  const [activeItem, setActiveItem] = useState<PayableItem | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const openCheckout = (item: PayableItem) => {
    setActiveItem(item);
    setIsOpen(true);
  };

  const closeCheckout = () => {
    setIsOpen(false);
    setTimeout(() => {
      setActiveItem(null);
    }, 300);
  };

  useEffect(() => {
    const handleGlobalBuyNow = (e: Event) => {
      const customEvent = e as CustomEvent<PayableItem>;
      if (customEvent.detail) {
        openCheckout(customEvent.detail);
      }
    };
    window.addEventListener("stripe-buy-now", handleGlobalBuyNow);
    return () => {
      window.removeEventListener("stripe-buy-now", handleGlobalBuyNow);
    };
  }, []);

  return (
    <StripeCheckoutContext.Provider value={{ openCheckout, closeCheckout, activeItem, isOpen }}>
      {children}
    </StripeCheckoutContext.Provider>
  );
}
