import { useState } from "react";
import {
  FiSearch,
  FiUser,
  FiHeart,
  FiShoppingBag,
  FiMenu,
  FiX,
  FiVolume2,
} from "react-icons/fi";
import VeyronixLogo from "../Logo/VeyronixLogo";
import DarkMode from "./DarkMode";

const Navbar = ({
  theme,
  setTheme,
  cartCount,
  wishlistCount,
  onSelectFilter,
  onOpenCart,
  onOpenWishlist,
  onOpenAccount,
  onOpenPromo,
  onReplayWelcome,
  searchQuery,
  setSearchQuery,
}) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigateAndFilter = (filterValue, targetId = "shop") => {
    setMobileMenuOpen(false);
    if (filterValue) {
      onSelectFilter(filterValue);
    }
    const el = document.getElementById(targetId);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-colors duration-300">
      {/* Top Utility Bar (No phone/email, clean ZERON-style bar) */}
      <div className="bg-[#14100e] dark:bg-[#070605] text-white text-[11px] sm:text-xs border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenPromo}
              className="hover:opacity-85 transition cursor-pointer flex items-center gap-1"
            >
              <span className="text-primary font-bold">30%</span>
              <span>Discount Every Product</span>
            </button>
          </div>

          <div className="flex items-center gap-3 sm:gap-5 text-gray-300">
            <button
              type="button"
              onClick={onOpenAccount}
              className="hidden sm:inline hover:text-white transition cursor-pointer"
            >
              Track Order
            </button>
            <button
              type="button"
              onClick={() => navigateAndFilter(null, "about")}
              className="hidden sm:inline hover:text-white transition cursor-pointer"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => navigateAndFilter(null, "contact")}
              className="hidden md:inline hover:text-white transition cursor-pointer"
            >
              Help
            </button>
            <button
              type="button"
              onClick={() => navigateAndFilter(null, "contact")}
              className="px-3 py-1 rounded bg-primary hover:bg-secondary text-white font-semibold text-[11px] transition cursor-pointer"
            >
              Contact
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="backdrop-blur-md bg-[#faf7f2]/95 dark:bg-[#120f0d]/95 border-b border-black/10 dark:border-white/10 text-[#1a1411] dark:text-[#f7f3ee]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          {/* Left Categories */}
          <nav className="hidden lg:flex items-center gap-6 text-[13px] font-medium">
            <button
              type="button"
              onClick={() => navigateAndFilter("New Arrivals", "new-arrivals")}
              className="hover:text-primary transition cursor-pointer"
            >
              New Arrivals
            </button>
            <button
              type="button"
              onClick={() => navigateAndFilter("Men", "shop")}
              className="hover:text-primary transition cursor-pointer"
            >
              Men
            </button>
            <button
              type="button"
              onClick={() => navigateAndFilter("Women", "shop")}
              className="hover:text-primary transition cursor-pointer"
            >
              Women
            </button>
            <button
              type="button"
              onClick={() => navigateAndFilter("Accessories", "shop")}
              className="hover:text-primary transition cursor-pointer"
            >
              Accessories
            </button>
            <button
              type="button"
              onClick={() => navigateAndFilter("All", "trending")}
              className="hover:text-primary transition cursor-pointer"
            >
              Collection
            </button>
          </nav>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <FiX className="w-5 h-5" />
            ) : (
              <FiMenu className="w-5 h-5" />
            )}
          </button>

          {/* Center Brand */}
          <a
            href="#top"
            className="hover:opacity-80 transition"
            aria-label="Veyronix Home"
          >
            <VeyronixLogo />
          </a>

          {/* Right Utility Icons */}
          <div className="flex items-center gap-1.5 sm:gap-3 text-[13px] font-medium">
            <button
              type="button"
              onClick={() => setSearchOpen(!searchOpen)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full transition cursor-pointer ${
                searchOpen
                  ? "bg-primary text-white"
                  : "hover:bg-black/5 dark:hover:bg-white/10"
              }`}
              aria-label="Search apparel"
            >
              <FiSearch className="w-4 h-4" />
              <span className="hidden xl:inline">Search</span>
            </button>

            <DarkMode theme={theme} setTheme={setTheme} />

            <button
              type="button"
              onClick={onReplayWelcome}
              title="Play Welcome Voiceover"
              aria-label="Play Welcome to Veyronix voiceover"
              className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition cursor-pointer"
            >
              <FiVolume2 className="w-4 h-4 text-primary" />
            </button>

            <button
              type="button"
              onClick={onOpenAccount}
              className="inline-flex items-center gap-1.5 px-2 py-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition cursor-pointer"
              aria-label="Account & Orders"
            >
              <FiUser className="w-4 h-4" />
              <span className="hidden xl:inline">Account</span>
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              className="relative inline-flex items-center gap-1.5 px-2 py-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition cursor-pointer"
              aria-label="Wishlist"
            >
              <FiHeart className="w-4 h-4" />
              <span className="hidden xl:inline">Wishlist</span>
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="relative inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#1a1411] text-white dark:bg-[#f7f3ee] dark:text-[#1a1411] hover:opacity-90 transition cursor-pointer"
              aria-label="Shopping Cart"
            >
              <FiShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline font-semibold text-xs">
                Cart ({cartCount})
              </span>
              {cartCount > 0 && (
                <span className="sm:hidden absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-black/10 dark:border-white/10 bg-white dark:bg-[#171311] px-4 py-3">
            <div className="max-w-2xl mx-auto flex items-center gap-3">
              <FiSearch className="w-4 h-4 text-gray-400 shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (e.target.value.trim().length === 1) {
                    const el = document.getElementById("shop");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                placeholder="Search men & women apparel, coats, hoodies, shirts, dresses, accessories..."
                className="flex-1 bg-transparent text-sm focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="text-xs text-gray-400 hover:text-primary cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => navigateAndFilter("All", "shop")}
                className="px-4 py-1.5 rounded-full bg-primary text-white text-xs font-semibold cursor-pointer"
              >
                Find Items
              </button>
            </div>
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-black/10 dark:border-white/10 bg-[#faf7f2] dark:bg-[#14110f] px-6 py-4 space-y-2.5 text-sm font-medium">
            <button
              type="button"
              onClick={() => navigateAndFilter("New Arrivals", "new-arrivals")}
              className="block w-full text-left py-1.5 hover:text-primary cursor-pointer"
            >
              New Arrivals
            </button>
            <button
              type="button"
              onClick={() => navigateAndFilter("Men", "shop")}
              className="block w-full text-left py-1.5 hover:text-primary cursor-pointer"
            >
              Men&apos;s Apparel
            </button>
            <button
              type="button"
              onClick={() => navigateAndFilter("Women", "shop")}
              className="block w-full text-left py-1.5 hover:text-primary cursor-pointer"
            >
              Women&apos;s Apparel
            </button>
            <button
              type="button"
              onClick={() => navigateAndFilter("Accessories", "shop")}
              className="block w-full text-left py-1.5 hover:text-primary cursor-pointer"
            >
              Accessories
            </button>
            <button
              type="button"
              onClick={() => navigateAndFilter("All", "trending")}
              className="block w-full text-left py-1.5 hover:text-primary cursor-pointer"
            >
              Trending Collection
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
