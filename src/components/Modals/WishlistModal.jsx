import { IoCloseOutline } from "react-icons/io5";
import { FiHeart, FiShoppingBag, FiTrash2 } from "react-icons/fi";

const WishlistModal = ({
  isOpen,
  onClose,
  wishlistProducts,
  onRemoveWishlist,
  onMoveToCart,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-3xl bg-[#faf7f2] dark:bg-[#161311] text-[#1a1411] dark:text-[#f7f3ee] border border-black/10 dark:border-white/10 shadow-2xl p-6 max-h-[82vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <FiHeart className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-bold">
              Saved Wishlist ({wishlistProducts.length})
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
          >
            <IoCloseOutline className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-3">
          {wishlistProducts.length === 0 ? (
            <div className="text-center py-10 space-y-3">
              <FiHeart className="w-10 h-10 text-gray-400 mx-auto" />
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Your wishlist is empty. Tap the heart on any men&apos;s or
                women&apos;s item to save it here.
              </p>
            </div>
          ) : (
            wishlistProducts.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3.5 p-3 rounded-2xl bg-white dark:bg-[#211c19] border border-black/10 dark:border-white/10"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-16 h-20 rounded-xl object-cover object-center shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                    {item.gender} · {item.category}
                  </span>
                  <h4 className="font-bold text-sm truncate">{item.title}</h4>
                  <p className="font-extrabold text-sm mt-0.5">${item.price}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      onMoveToCart(item);
                      onClose();
                    }}
                    className="px-3 py-2 rounded-xl bg-primary text-white text-xs font-semibold inline-flex items-center gap-1 hover:bg-secondary cursor-pointer"
                  >
                    <FiShoppingBag className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveWishlist(item.id)}
                    aria-label="Remove from wishlist"
                    className="p-2 text-gray-400 hover:text-primary cursor-pointer"
                  >
                    <FiTrash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default WishlistModal;

