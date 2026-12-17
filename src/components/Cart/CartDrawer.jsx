import { useState } from "react";
import { IoCloseOutline } from "react-icons/io5";
import {
  FiMinus,
  FiPlus,
  FiTrash2,
  FiCheckCircle,
  FiTag,
  FiShield,
  FiArrowRight,
  FiShoppingBag,
} from "react-icons/fi";

const VALID_PROMOS = {
  VEYRONIX30: 0.3,
  VEYRONIX20: 0.2,
  WELCOME10: 0.1,
};

const CartDrawer = ({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  promoCode,
  onApplyPromo,
  onPlaceOrder,
}) => {
  const [step, setStep] = useState("cart"); // "cart" | "checkout" | "success"
  const [promoInput, setPromoInput] = useState(promoCode || "");
  const [promoError, setPromoError] = useState("");
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    payment: "Card",
  });
  const [formError, setFormError] = useState("");

  if (!isOpen) return null;

  const subtotal = cart.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const discountRate = promoCode ? VALID_PROMOS[promoCode] || 0 : 0;
  const discountAmount = Math.round(subtotal * discountRate);
  const total = Math.max(0, subtotal - discountAmount);

  const handlePromoSubmit = (e) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (!cleaned) {
      onApplyPromo("");
      setPromoError("");
      return;
    }
    if (VALID_PROMOS[cleaned]) {
      onApplyPromo(cleaned);
      setPromoError("");
    } else {
      setPromoError("Invalid code. Try VEYRONIX30 for 30% off.");
    }
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.address.trim()) {
      setFormError("Please fill in your name, email, and delivery address.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      setFormError("Please enter a valid email address.");
      return;
    }
    setFormError("");
    const orderRecord = {
      id: `VRX-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      customer: { ...form },
      items: [...cart],
      subtotal,
      discountAmount,
      promoCode,
      total,
      status: "Confirmed — Preparing Dispatch",
    };
    onPlaceOrder(orderRecord);
    setConfirmedOrder(orderRecord);
    onClearCart();
    setStep("success");
  };

  const handleClose = () => {
    if (step === "success") {
      setStep("cart");
      setConfirmedOrder(null);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-md h-full bg-[#faf7f2] dark:bg-[#14110f] text-[#1a1411] dark:text-[#f7f3ee] shadow-2xl border-l border-black/10 dark:border-white/10 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-black/10 dark:border-white/10">
          <div className="flex items-center gap-2.5">
            <FiShoppingBag className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-bold">
              {step === "cart" &&
                `Shopping Bag (${cart.reduce((s, i) => s + i.quantity, 0)})`}
              {step === "checkout" && "Express Checkout"}
              {step === "success" && "Order Confirmed"}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close bag"
            className="p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition cursor-pointer"
          >
            <IoCloseOutline className="w-6 h-6" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === "success" && confirmedOrder ? (
            <div className="text-center py-6 space-y-5">
              <div className="w-16 h-16 rounded-full bg-emerald-500/15 text-emerald-500 flex items-center justify-center mx-auto">
                <FiCheckCircle className="w-9 h-9" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-primary font-semibold">
                  Thank you, {confirmedOrder.customer.name}
                </p>
                <h3 className="text-2xl font-bold mt-1">
                  Order {confirmedOrder.id}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                  Receipt sent to{" "}
                  <span className="font-medium text-[#1a1411] dark:text-white">
                    {confirmedOrder.customer.email}
                  </span>
                  . Express delivery arrives in 2–4 business days.
                </p>
              </div>

              <div className="text-left rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#1d1815] p-4 space-y-2.5">
                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                  <span>Payment Method</span>
                  <span className="font-medium text-[#1a1411] dark:text-white">
                    {confirmedOrder.customer.payment}
                  </span>
                </div>
                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                  <span>Delivery Address</span>
                  <span className="font-medium text-[#1a1411] dark:text-white text-right max-w-[200px]">
                    {confirmedOrder.customer.address}
                    {confirmedOrder.customer.city
                      ? `, ${confirmedOrder.customer.city}`
                      : ""}
                  </span>
                </div>
                <div className="border-t border-black/10 dark:border-white/10 pt-2.5 flex justify-between font-bold text-base">
                  <span>Total Paid</span>
                  <span className="text-primary">
                    ${confirmedOrder.total.toLocaleString()}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="w-full py-3 rounded-full bg-[#221610] text-white dark:bg-white dark:text-[#1a1411] font-semibold text-sm hover:opacity-90 transition cursor-pointer"
              >
                Continue Shopping Veyronix
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-black/5 dark:bg-white/5 flex items-center justify-center">
                <FiShoppingBag className="w-7 h-7 text-gray-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Your bag is empty</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 max-w-xs">
                  Add Men&apos;s or Women&apos;s apparel and accessories to
                  checkout in seconds.
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="px-6 py-2.5 rounded-full bg-[#221610] text-white dark:bg-white dark:text-[#1a1411] text-sm font-semibold hover:opacity-90 transition cursor-pointer"
              >
                Explore Collection
              </button>
            </div>
          ) : step === "cart" ? (
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.cartKey}
                  className="flex gap-3.5 p-3.5 rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#1c1815]"
                >
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-16 h-20 rounded-xl object-cover object-center shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-semibold text-sm truncate">
                        {item.title}
                      </h4>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.cartKey)}
                        aria-label={`Remove ${item.title}`}
                        className="text-gray-400 hover:text-primary transition cursor-pointer"
                      >
                        <FiTrash2 className="w-4 h-4" />
                      </button>
                    </div>
                    {item.configSummary && (
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-2">
                        {item.configSummary}
                      </p>
                    )}
                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center rounded-full border border-black/15 dark:border-white/15 bg-[#faf7f2] dark:bg-black/30">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQty(item.cartKey, item.quantity - 1)
                          }
                          className="p-1.5 hover:text-primary cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <FiMinus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQty(item.cartKey, item.quantity + 1)
                          }
                          className="p-1.5 hover:text-primary cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <FiPlus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="font-bold text-sm">
                        ${(item.unitPrice * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Promo Code */}
              <form onSubmit={handlePromoSubmit} className="pt-2">
                <label className="text-xs font-medium text-gray-500 dark:text-gray-400 flex items-center gap-1.5 mb-1.5">
                  <FiTag className="w-3.5 h-3.5 text-primary" />
                  Promo Code (tap{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setPromoInput("VEYRONIX30");
                      onApplyPromo("VEYRONIX30");
                      setPromoError("");
                    }}
                    className="text-primary underline font-semibold cursor-pointer"
                  >
                    VEYRONIX30
                  </button>{" "}
                  for 30% off)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Enter promo code"
                    className="flex-1 rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#1c1815] px-3 py-2 text-sm focus:outline-none focus:border-primary"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-[#221610] text-white dark:bg-white/15 hover:bg-primary text-xs font-semibold transition cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoError && (
                  <p className="text-xs text-primary mt-1">{promoError}</p>
                )}
                {promoCode && (
                  <p className="text-xs text-emerald-500 mt-1 font-medium">
                    Code {promoCode} applied ({Math.round(discountRate * 100)}%
                    off)
                  </p>
                )}
              </form>
            </div>
          ) : (
            <form
              id="veyronix-checkout-form"
              onSubmit={handleCheckoutSubmit}
              className="space-y-4"
            >
              <button
                type="button"
                onClick={() => setStep("cart")}
                className="text-xs text-primary font-semibold hover:underline cursor-pointer"
              >
                &larr; Back to bag
              </button>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium mb-1 text-gray-600 dark:text-gray-300">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Nadia Rahman"
                    className="w-full rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#1c1815] px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium mb-1 text-gray-600 dark:text-gray-300">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="nadia@example.com"
                      className="w-full rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#1c1815] px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1 text-gray-600 dark:text-gray-300">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      placeholder="+880 1711-000000"
                      className="w-full rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#1c1815] px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1 text-gray-600 dark:text-gray-300">
                    Delivery Street Address *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.address}
                    onChange={(e) =>
                      setForm({ ...form, address: e.target.value })
                    }
                    placeholder="House 14, Road 11, Banani"
                    className="w-full rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#1c1815] px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1 text-gray-600 dark:text-gray-300">
                    City &amp; Postal Code
                  </label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="Dhaka 1213"
                    className="w-full rounded-xl border border-black/15 dark:border-white/15 bg-white dark:bg-[#1c1815] px-3.5 py-2.5 text-sm focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1.5 text-gray-600 dark:text-gray-300">
                    Payment Method
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      "Card",
                      "Apple / Google Pay",
                      "bKash / Mobile Pay",
                      "Cash on Delivery",
                    ].map((method) => (
                      <button
                        type="button"
                        key={method}
                        onClick={() => setForm({ ...form, payment: method })}
                        className={`px-3 py-2 rounded-xl border text-xs font-medium text-left transition cursor-pointer ${
                          form.payment === method
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-black/15 dark:border-white/15 hover:border-primary/50"
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {formError && (
                <p className="text-xs text-primary font-medium">{formError}</p>
              )}
            </form>
          )}
        </div>

        {/* Footer Totals */}
        {cart.length > 0 && step !== "success" && (
          <div className="px-6 py-4 border-t border-black/10 dark:border-white/10 bg-white dark:bg-[#191513] space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-gray-500 dark:text-gray-400">
                <span>Subtotal</span>
                <span>${subtotal.toLocaleString()}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-500 font-medium">
                  <span>Promo ({promoCode})</span>
                  <span>-${discountAmount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-500 dark:text-gray-400">
                <span>Express Shipping</span>
                <span className="text-emerald-500 font-medium">FREE</span>
              </div>
              <div className="flex justify-between font-bold text-base pt-1.5 border-t border-black/10 dark:border-white/10">
                <span>Total</span>
                <span>${total.toLocaleString()}</span>
              </div>
            </div>

            {step === "cart" ? (
              <button
                type="button"
                onClick={() => setStep("checkout")}
                className="w-full py-3.5 rounded-full bg-[#221610] text-white dark:bg-white dark:text-[#1a1411] font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition cursor-pointer"
              >
                <span>Proceed to Easy Checkout</span>
                <FiArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                form="veyronix-checkout-form"
                className="w-full py-3.5 rounded-full bg-primary text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-secondary transition cursor-pointer shadow-lg shadow-primary/25"
              >
                <FiShield className="w-4 h-4" />
                <span>Place Order — ${total.toLocaleString()}</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
