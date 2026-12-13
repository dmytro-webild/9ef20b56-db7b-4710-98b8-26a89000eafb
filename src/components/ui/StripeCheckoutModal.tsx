import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Media from "@/components/kit/Media";
import NickhoRollLabel from "@/components/kit/NickhoRollLabel";
import { preventWidows } from "@/utils/textUtils";
import { useStripeCheckout } from "@/utils/stripeCheckout";

export default function StripeCheckoutModal() {
  const { activeItem, isOpen, closeCheckout } = useStripeCheckout();
  const [quantity, setQuantity] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [customerEmail, setCustomerEmail] = useState("");

  useEffect(() => {
    if (isOpen) {
      setQuantity(1);
      setPaymentSuccess(false);
      setIsProcessing(false);
    }
  }, [isOpen, activeItem]);

  // Lock scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Parse price string to number for calculation
  const parsePrice = (priceStr: string): number => {
    const numeric = parseFloat(priceStr.replace(/[^0-9.]/g, ""));
    return isNaN(numeric) ? 0 : numeric;
  };

  const unitPrice = activeItem ? parsePrice(activeItem.price) : 0;
  const subtotal = unitPrice * quantity;
  const formattedSubtotal = subtotal > 0 ? `$${subtotal.toFixed(2)}` : activeItem?.price || "$0.00";

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (activeItem?.stripeUrl) {
      window.location.href = activeItem.stripeUrl;
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentSuccess(true);
    }, 1200);
  };

  return (
    <AnimatePresence>
      {isOpen && activeItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCheckout}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-[var(--radius-card)] border border-border bg-card text-card-foreground shadow-[0_24px_48px_rgba(0,0,0,0.8)] p-6 sm:p-8 z-10"
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkout-title"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeCheckout}
              aria-label="Close modal"
              className="absolute top-4 right-4 size-8 rounded-[var(--radius-button)] border border-border bg-card/80 text-muted-foreground hover:bg-muted hover:text-foreground flex items-center justify-center transition-colors shadow-sm"
            >
              ✕
            </button>

            {paymentSuccess ? (
              /* Success View */
              <div className="flex flex-col items-center text-center py-6 gap-4">
                <div className="size-14 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center text-accent text-2xl font-bold">
                  ✓
                </div>
                <h3 id="checkout-title" className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] uppercase text-foreground">
                  Order Ready for Stripe
                </h3>
                <p className="text-[length:var(--text-body)] text-muted-foreground max-w-md">
                  Thank you! Your order for <strong className="text-foreground">{activeItem.title}</strong> ({formattedSubtotal}) is configured and ready to execute via Stripe.
                </p>
                <div className="mt-2 p-3.5 rounded-[var(--radius-card)] bg-muted/40 border border-border text-left text-xs font-mono text-foreground space-y-1 w-full">
                  <p className="font-bold text-accent font-[family-name:var(--font-heading)] uppercase tracking-wider text-xs">⚡ Stripe Payment Ready Status:</p>
                  <p>Item ID: {activeItem.id || "stripe-prod-item"}</p>
                  <p>Amount: {formattedSubtotal} ({quantity}x @ {activeItem.price})</p>
                  <p>Stripe Price ID: {activeItem.stripePriceId || "price_stripe_pending"}</p>
                  {customerEmail && <p>Customer Email: {customerEmail}</p>}
                </div>
                <button
                  type="button"
                  onClick={closeCheckout}
                  className="btn-primary mt-4 w-full justify-center text-center"
                >
                  <NickhoRollLabel text="Return to Store" />
                </button>
              </div>
            ) : (
              /* Checkout Form View */
              <div className="flex flex-col gap-6">
                {/* Top Header & Stripe Badge */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-[family-name:var(--font-heading)] uppercase tracking-wider text-accent">
                      <span className="size-2 rounded-full bg-accent animate-pulse" />
                      Stripe Express Checkout
                    </span>
                    <h2 id="checkout-title" className="text-[length:var(--text-h2)] font-[family-name:var(--font-heading)] uppercase text-foreground leading-tight mt-0.5">
                      Buy It Now
                    </h2>
                  </div>
                  <div className="self-start sm:self-auto inline-flex items-center gap-1.5 rounded-[var(--radius-button)] bg-background border border-border px-3 py-1 text-[11px] font-mono text-muted-foreground shadow-sm">
                    <span>💳 Powered by</span>
                    <strong className="text-foreground font-semibold">Stripe</strong>
                  </div>
                </div>

                {/* Product Details Card */}
                <div className="flex gap-4 items-center rounded-[var(--radius-card)] border border-border/80 bg-muted/30 p-3.5 sm:p-4">
                  {activeItem.imageSrc && (
                    <div className="relative size-20 sm:size-24 shrink-0 overflow-hidden rounded-[var(--radius-image)] border border-border/60 bg-card">
                      <Media src={activeItem.imageSrc} alt={activeItem.imageAlt || activeItem.title} className="size-full object-cover" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    {activeItem.category && (
                      <span className="text-xs uppercase font-[family-name:var(--font-heading)] tracking-wider text-accent block">
                        {activeItem.category}
                      </span>
                    )}
                    <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase text-foreground truncate">
                      {preventWidows(activeItem.title)}
                    </h3>
                    <p className="text-[length:var(--text-body)] font-[family-name:var(--font-heading)] text-accent mt-1">
                      {activeItem.price}
                    </p>

                    {/* Quantity Selector */}
                    {unitPrice > 0 && (
                      <div className="flex items-center gap-3 mt-3">
                        <span className="text-xs text-muted-foreground font-sans">Qty:</span>
                        <div className="flex items-center border border-border rounded-[var(--radius-button)] bg-card overflow-hidden">
                          <button
                            type="button"
                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                            className="px-2.5 py-1 text-sm font-bold text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                          >
                            -
                          </button>
                          <span className="px-3 text-xs font-semibold font-mono text-foreground">{quantity}</span>
                          <button
                            type="button"
                            onClick={() => setQuantity(quantity + 1)}
                            className="px-2.5 py-1 text-sm font-bold text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Checkout Form */}
                <form onSubmit={handleCheckoutSubmit} className="flex flex-col gap-4">
                  <div>
                    <label htmlFor="stripe-email" className="block text-xs font-[family-name:var(--font-heading)] uppercase tracking-wider text-muted-foreground mb-1.5">
                      Email Address for Receipt
                    </label>
                    <input
                      id="stripe-email"
                      type="email"
                      required
                      placeholder=""
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full rounded-[var(--radius-button)] border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors"
                    />
                  </div>

                  {/* Order Summary Line */}
                  <div className="flex justify-between items-center border-t border-b border-border py-3 font-[family-name:var(--font-heading)]">
                    <span className="text-muted-foreground uppercase text-sm">Total Amount:</span>
                    <span className="text-xl text-accent font-bold tabular-nums">{formattedSubtotal}</span>
                  </div>

                  {/* Stripe Notice */}
                  <div className="rounded-[var(--radius-card)] bg-accent/5 border border-accent/20 p-3.5 text-xs text-muted-foreground leading-relaxed">
                    🔒 <strong className="text-foreground">Stripe Payment Connection:</strong> This buy button is pre-configured for Stripe checkout integration. Connect your Stripe Secret Key / Price API in settings to collect live credit card payments directly.
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="btn-primary w-full justify-center text-center py-3.5 text-base shadow-lg hover:shadow-accent/20"
                  >
                    {isProcessing ? (
                      <span className="inline-flex items-center gap-2">
                        <span className="size-4 border-2 border-accent-foreground border-t-transparent rounded-full animate-spin" />
                        Connecting to Stripe...
                      </span>
                    ) : (
                      <NickhoRollLabel text={`Buy Now with Stripe • ${formattedSubtotal}`} />
                    )}
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
