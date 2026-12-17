import { IoCloseOutline } from "react-icons/io5";
import { FiTag, FiCheckCircle } from "react-icons/fi";

const PromoModal = ({ isOpen, onClose, promoApplied, onClaimPromo }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-[#faf7f2] dark:bg-[#161311] text-[#1a1411] dark:text-[#f7f3ee] border border-black/10 dark:border-white/10 shadow-2xl p-6 text-center relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close offer"
          className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
        >
          <IoCloseOutline className="w-6 h-6" />
        </button>

        <div className="w-14 h-14 rounded-2xl bg-primary/15 text-primary flex items-center justify-center mx-auto mb-4">
          <FiTag className="w-7 h-7" />
        </div>

        <span className="text-xs font-bold uppercase tracking-widest text-primary">
          Seasonal Storewide Offer
        </span>
        <h3 className="text-2xl font-extrabold mt-1">
          30% Off Every Apparel &amp; Accessory
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
          Apply code{" "}
          <span className="font-mono font-bold text-[#1a1411] dark:text-white bg-black/5 dark:bg-white/10 px-2 py-0.5 rounded">
            VEYRONIX30
          </span>{" "}
          for an instant 30% discount across Men&apos;s, Women&apos;s, and
          Accessories at checkout.
        </p>

        <div className="mt-6">
          {promoApplied === "VEYRONIX30" ? (
            <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-500/15 text-emerald-500 font-semibold text-sm">
              <FiCheckCircle className="w-4 h-4" />
              30% Discount Applied to Your Bag!
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onClaimPromo("VEYRONIX30")}
              className="w-full py-3.5 rounded-full bg-primary text-white font-semibold text-sm hover:bg-secondary transition cursor-pointer shadow-lg shadow-primary/25"
            >
              Apply 30% Discount Automatically
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PromoModal;
