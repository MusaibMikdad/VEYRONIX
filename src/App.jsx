import { useState, useEffect, useRef } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { speakWelcome } from "./utils/welcomeVoiceover";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import NewArrivals from "./components/NewArrivals/NewArrivals";
import Products from "./components/Products/Products";
import TopProducts from "./components/TopProducts/TopProducts";
import Banner from "./components/Banner/Banner";
import Subscribe from "./components/Subscribe/Subscribe";
import Testimonials from "./components/Testimonials/Testimonials";
import Footer from "./components/Footer/Footer";
import CartDrawer from "./components/Cart/CartDrawer";
import ProductQuickOrderModal from "./components/Modals/ProductQuickOrderModal";
import WishlistModal from "./components/Modals/WishlistModal";
import PromoModal from "./components/Modals/PromoModal";
import AccountModal from "./components/Modals/AccountModal";
import { VEYRONIX_PRODUCTS } from "./data/veyronixData";
import { FiCheckCircle } from "react-icons/fi";

const App = () => {
  // Light & Dark Theme Option (persisted)
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("veyronix_theme");
    return saved === "dark" ? "dark" : "light";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("veyronix_theme", theme);
  }, [theme]);

  // Re-enable SHOPEASE AOS landing page transitions
  useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 800,
      easing: "ease-in-sine",
      delay: 100,
    });
    AOS.refresh();
  }, []);

  // Play "Welcome to VEYRONIX" voiceover on homepage load / reload
  const hasPlayedWelcomeRef = useRef(false);
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return undefined;
    }

    const markStarted = () => {
      hasPlayedWelcomeRef.current = true;
    };

    const tryPlayWelcome = () => {
      if (hasPlayedWelcomeRef.current) return;
      speakWelcome(markStarted);
    };

    // Attempt immediate playback on page open / reload
    const timer = setTimeout(tryPlayWelcome, 250);

    // Retry when voices finish loading if not started yet
    const handleVoicesChanged = () => {
      if (!hasPlayedWelcomeRef.current) {
        tryPlayWelcome();
      }
    };
    window.speechSynthesis.addEventListener(
      "voiceschanged",
      handleVoicesChanged
    );

    // Fallback for browsers that block autoplay until first user gesture
    const handleFirstGesture = () => {
      if (!hasPlayedWelcomeRef.current) {
        tryPlayWelcome();
      }
      window.removeEventListener("pointerdown", handleFirstGesture);
      window.removeEventListener("keydown", handleFirstGesture);
      window.removeEventListener("touchstart", handleFirstGesture);
    };

    window.addEventListener("pointerdown", handleFirstGesture, { once: true });
    window.addEventListener("keydown", handleFirstGesture, { once: true });
    window.addEventListener("touchstart", handleFirstGesture, { once: true });

    return () => {
      clearTimeout(timer);
      window.speechSynthesis.removeEventListener(
        "voiceschanged",
        handleVoicesChanged
      );
      window.removeEventListener("pointerdown", handleFirstGesture);
      window.removeEventListener("keydown", handleFirstGesture);
      window.removeEventListener("touchstart", handleFirstGesture);
      window.speechSynthesis.cancel();
    };
  }, []);

  // Cart, Wishlist, and Orders persisted in localStorage
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem("veyronix_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState(() => {
    try {
      const saved = localStorage.getItem("veyronix_wishlist");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem("veyronix_orders");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("veyronix_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("veyronix_wishlist", JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  useEffect(() => {
    localStorage.setItem("veyronix_orders", JSON.stringify(orders));
  }, [orders]);

  // Filter, Search & Modal States
  const [activeFilter, setActiveFilter] = useState("All");
  const [seasonFilter, setSeasonFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [quickOrderProduct, setQuickOrderProduct] = useState(null);
  const [promoOpen, setPromoOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2600);
  };

  const addToCart = (newItem, openDrawer = false) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.cartKey === newItem.cartKey);
      if (existing) {
        return prev.map((i) =>
          i.cartKey === newItem.cartKey
            ? { ...i, quantity: i.quantity + newItem.quantity }
            : i
        );
      }
      return [...prev, newItem];
    });
    if (openDrawer) {
      setCartOpen(true);
    } else {
      showToast(`${newItem.title} added to bag`);
    }
  };

  const handleQuickAddProduct = (product) => {
    const defaultColor = product.colors?.[0] || "Default";
    const defaultSize = product.sizes?.[1] || product.sizes?.[0] || "M";
    addToCart(
      {
        cartKey: `${product.id}-${defaultColor}-${defaultSize}`,
        id: product.id,
        title: product.title,
        img: product.img,
        unitPrice: product.price,
        quantity: 1,
        configSummary: `${product.gender} · Color: ${defaultColor} · Size: ${defaultSize}`,
      },
      false
    );
  };

  const updateCartQty = (cartKey, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => i.cartKey !== cartKey));
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.cartKey === cartKey ? { ...i, quantity: qty } : i))
    );
  };

  const removeCartItem = (cartKey) => {
    setCart((prev) => prev.filter((i) => i.cartKey !== cartKey));
  };

  const toggleWishlist = (id) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? "Removed from wishlist" : "Saved to wishlist");
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const handlePlaceOrder = (orderRecord) => {
    setOrders((prev) => [orderRecord, ...prev]);
    showToast(`Order ${orderRecord.id} confirmed!`);
  };

  const handleClaimPromo = (code) => {
    setPromoCode(code);
    showToast(`Promo ${code} applied!`);
  };

  const handleSelectNavFilter = (filterVal) => {
    setActiveFilter(filterVal);
    setSeasonFilter("All");
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistProducts = VEYRONIX_PRODUCTS.filter((p) =>
    wishlistIds.includes(p.id)
  );

  return (
    <div className="min-h-screen bg-[#faf7f2] dark:bg-[#0d0b0a] text-[#1a1411] dark:text-[#f7f3ee] transition-colors duration-300">
      <Navbar
        theme={theme}
        setTheme={setTheme}
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        onSelectFilter={handleSelectNavFilter}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenPromo={() => setPromoOpen(true)}
        onReplayWelcome={() => speakWelcome()}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <main>
        <Hero
          onSelectFilter={setActiveFilter}
          onSelectSeason={setSeasonFilter}
          onOpenPromo={() => setPromoOpen(true)}
        />

        <NewArrivals
          products={VEYRONIX_PRODUCTS}
          wishlistIds={wishlistIds}
          onToggleWishlist={toggleWishlist}
          onQuickOrder={(item) => setQuickOrderProduct(item)}
          onQuickAdd={handleQuickAddProduct}
        />

        <Products
          products={VEYRONIX_PRODUCTS}
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
          seasonFilter={seasonFilter}
          setSeasonFilter={setSeasonFilter}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          wishlistIds={wishlistIds}
          onToggleWishlist={toggleWishlist}
          onQuickOrder={(item) => setQuickOrderProduct(item)}
          onQuickAdd={handleQuickAddProduct}
        />

        <TopProducts
          products={VEYRONIX_PRODUCTS}
          onQuickOrder={(item) => setQuickOrderProduct(item)}
        />

        <Banner
          onSelectFilter={setActiveFilter}
          onOpenPromo={() => setPromoOpen(true)}
        />

        <Subscribe onClaimPromo={handleClaimPromo} />

        <Testimonials />
      </main>

      <Footer
        onSelectFilter={setActiveFilter}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenPromo={() => setPromoOpen(true)}
      />

      {/* Interactive Modals & Drawers */}
      <ProductQuickOrderModal
        isOpen={Boolean(quickOrderProduct)}
        onClose={() => setQuickOrderProduct(null)}
        product={quickOrderProduct}
        isWished={
          quickOrderProduct
            ? wishlistIds.includes(quickOrderProduct.id)
            : false
        }
        onToggleWishlist={toggleWishlist}
        onAddToCart={(item) => addToCart(item, false)}
        onInstantCheckout={(item) => addToCart(item, true)}
      />

      <WishlistModal
        isOpen={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        wishlistProducts={wishlistProducts}
        onRemoveWishlist={toggleWishlist}
        onMoveToCart={handleQuickAddProduct}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={updateCartQty}
        onRemoveItem={removeCartItem}
        onClearCart={() => setCart([])}
        promoCode={promoCode}
        onApplyPromo={setPromoCode}
        onPlaceOrder={handlePlaceOrder}
      />

      <PromoModal
        isOpen={promoOpen}
        onClose={() => setPromoOpen(false)}
        promoApplied={promoCode}
        onClaimPromo={handleClaimPromo}
      />

      <AccountModal
        isOpen={accountOpen}
        onClose={() => setAccountOpen(false)}
        orders={orders}
        onOpenCart={() => setCartOpen(true)}
      />

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-[#221610] text-white dark:bg-white dark:text-[#1a1411] shadow-2xl text-xs font-semibold flex items-center gap-2 border border-white/10">
          <FiCheckCircle className="w-4 h-4 text-primary shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
};

export default App;
