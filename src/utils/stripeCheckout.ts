import { createContext, useContext } from "react";

export interface PayableItem {
  id?: string;
  title: string;
  price: string;
  category?: string;
  imageSrc?: string;
  imageAlt?: string;
  description?: string;
  stripePriceId?: string;
  stripeUrl?: string;
}

export interface StripeCheckoutContextType {
  openCheckout: (item: PayableItem) => void;
  closeCheckout: () => void;
  activeItem: PayableItem | null;
  isOpen: boolean;
}

export const StripeCheckoutContext = createContext<StripeCheckoutContextType | undefined>(undefined);

export function useStripeCheckout() {
  const context = useContext(StripeCheckoutContext);
  if (!context) {
    throw new Error("useStripeCheckout must be used within a StripeCheckoutProvider");
  }
  return context;
}

export function triggerStripeBuyNow(item: PayableItem) {
  const event = new CustomEvent<PayableItem>("stripe-buy-now", { detail: item });
  window.dispatchEvent(event);
}
