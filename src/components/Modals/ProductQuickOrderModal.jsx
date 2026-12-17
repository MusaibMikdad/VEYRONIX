import { useState, useEffect } from "react";
import { IoCloseOutline } from "react-icons/io5";
import { FaStar, FaHeart } from "react-icons/fa";
import { FiHeart, FiShoppingBag, FiZap, FiMinus, FiPlus } from "react-icons/fi";

const ProductQuickOrderModal = ({
  isOpen,
  onClose,
  product,
  isWished,
  onToggleWishlist,
  onAddToCart,
  onInstantCheckout,
}) => {
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors?.[0] || "Default");
      setSelectedSize(product.sizes?.[1] || product.sizes?.[0] || "M");
      setQuantity(1);
    }
  }, [product]);

  if (!isOpen || !product) return null;

  const buildCartItem = () => ({
    cartKey: `${product.id}-${selectedColor}-${selectedSize}`,
    id: product.id,
    title: product.title,
    img: product.img,
    unitPrice: product.price,
    quantity,
    configSummary: `${product.gender} · Color: ${selectedColor} · Size: ${selectedSize}`,
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-3xl bg-[#faf7f2] dark:bg-[#161311] text-[#1a1411] dark:text-[#f7f3ee] border border-black/10 dark:border-white/10 shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2">
          {/* Product Image */}
          <div className="relative bg-[#ebe4da] dark:bg-[#221d19] min-h-[280px]">
            <img
              src={product.img}
              alt={product.title}
              className="w-full h-full max-h-[420px] object-cover object-center"
            />
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#1a1411]/85 text-white text-[10px] font-bold uppercase tracking-wider">
              {product.gender} · {product.category}
            </span>
          </div>

          {/* Order Options */}
          <div className="p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                    <FaStar className="w-3.5 h-3.5 text-amber-500" />
                    <span className="font-semibold text-[#1a1411] dark:text-white">
                      {product.rating}
                    </span>
                    <span>({product.reviews} reviews)</span>
                  </div>
                  <h3 className="text-xl font-extrabold mt-1">
                    {product.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close quick order"
                  className="p-1 rounded-full hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
                >
                  <IoCloseOutline className="w-6 h-6" />
                </button>
              </div>

              <div className="flex items-baseline gap-2.5">
                <span className="text-2xl font-extrabold text-primary">
                  ${product.price}
                </span>
                <span className="text-sm text-gray-400 line-through">
                  ${product.originalPrice}
                </span>
              </div>

              <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                {product.description}
              </p>

              {/* Color Selector */}
              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Color:{" "}
                  <span className="text-primary">{selectedColor}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {(product.colors || ["Default"]).map((color) => (
                    <button
                      type="button"
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition cursor-pointer ${
                        selectedColor === color
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-black/15 dark:border-white/15 hover:border-primary/50"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Size: <span className="text-primary">{selectedSize}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {(product.sizes || ["M"]).map((size) => (
                    <button
                      type="button"
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[42px] px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                        selectedSize === size
                          ? "border-[#221610] bg-[#221610] text-white dark:border-primary dark:bg-primary"
                          : "border-black/15 dark:border-white/15 hover:border-primary/50"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity & Wishlist */}
              <div className="flex items-center justify-between pt-1">
                <div className="inline-flex items-center rounded-full border border-black/15 dark:border-white/20 bg-white dark:bg-[#221d19]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-2 hover:text-primary cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <FiMinus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 text-xs font-bold">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="p-2 hover:text-primary cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <FiPlus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold hover:text-primary transition cursor-pointer"
                >
                  {isWished ? (
                    <>
                      <FaHeart className="w-4 h-4 text-primary" />
                      <span className="text-primary">Saved</span>
                    </>
                  ) : (
                    <>
                      <FiHeart className="w-4 h-4" />
                      <span>Save to Wishlist</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  onInstantCheckout(buildCartItem());
                  onClose();
                }}
                className="w-full py-3 rounded-xl bg-primary hover:bg-secondary text-white font-semibold text-xs flex items-center justify-center gap-2 transition cursor-pointer shadow-lg shadow-primary/25"
              >
                <FiZap className="w-4 h-4" />
                <span>
                  Buy Now — ${(product.price * quantity).toLocaleString()}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onAddToCart(buildCartItem());
                  onClose();
                }}
                className="w-full py-3 rounded-xl border border-black/20 dark:border-white/20 font-semibold text-xs flex items-center justify-center gap-2 hover:border-primary hover:text-primary transition cursor-pointer"
              >
                <FiShoppingBag className="w-4 h-4" />
                <span>Add to Shopping Bag</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductQuickOrderModal;

