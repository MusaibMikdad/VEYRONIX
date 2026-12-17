import { useState, useEffect } from "react";
import { FALLBACK_IMG_BY_GENDER } from "../../data/veyronixData";
import { FaHeart, FaStar } from "react-icons/fa";
import {
  FiHeart,
  FiShoppingBag,
  FiCheck,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

const FILTER_TABS = [
  "All",
  "Men",
  "Women",
  "Accessories",
  "Outerwear",
  "Knitwear & Hoodies",
  "Shirts & Tops",
  "Dresses & Sets",
];

const SEASON_TABS = ["All", "Winter", "Summer"];
const ITEMS_PER_PAGE = 12;

const Products = ({
  products,
  activeFilter,
  setActiveFilter,
  seasonFilter,
  setSeasonFilter,
  searchQuery,
  setSearchQuery,
  wishlistIds,
  onToggleWishlist,
  onQuickOrder,
  onQuickAdd,
}) => {
  const [sortBy, setSortBy] = useState("featured");
  const [currentPage, setCurrentPage] = useState(1);
  const [addedId, setAddedId] = useState(null);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeFilter, seasonFilter, searchQuery, sortBy]);

  const filtered = products
    .filter((item) => {
      const f = activeFilter;
      const matchesTab =
        f === "All" ||
        (f === "New Arrivals" && item.isNewArrival) ||
        item.gender === f ||
        item.category === f;

      const matchesSeason =
        seasonFilter === "All" || item.season === seasonFilter;

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.gender.toLowerCase().includes(q) ||
        item.season.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);

      return matchesTab && matchesSeason && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const visibleProducts = filtered.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handleQuickAddClick = (item) => {
    onQuickAdd(item);
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 1400);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    const el = document.getElementById("shop");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="shop"
      className="py-20 bg-[#faf7f2] dark:bg-[#0d0b0a] text-[#1a1411] dark:text-[#f7f3ee] transition-colors duration-300"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div
          data-aos="fade-up"
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Curated Wardrobe · {products.length} Total Styles
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-1">
              Men, Women &amp; Accessories
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 max-w-xl">
              Explore over {products.length - (products.length % 10)}+ winter
              and summer apparel pieces, outerwear, shirting, dresses, and
              essential accessories.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Season Switcher */}
            <div className="inline-flex rounded-full bg-white dark:bg-[#171412] p-1 border border-black/10 dark:border-white/10">
              {SEASON_TABS.map((season) => (
                <button
                  type="button"
                  key={season}
                  onClick={() => setSeasonFilter(season)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                    seasonFilter === season
                      ? "bg-primary text-white shadow"
                      : "text-gray-600 dark:text-gray-300 hover:text-primary"
                  }`}
                >
                  {season === "All" ? "All Seasons" : season}
                </button>
              ))}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="rounded-full border border-black/15 dark:border-white/20 bg-white dark:bg-[#171412] px-4 py-2 text-xs font-semibold focus:outline-none focus:border-primary cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          data-aos="fade-up"
          data-aos-delay="50"
          className="flex flex-wrap items-center justify-between gap-4 mb-8"
        >
          <div className="flex flex-wrap gap-2">
            {FILTER_TABS.map((tab) => (
              <button
                type="button"
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                  activeFilter === tab
                    ? "bg-[#221610] text-white dark:bg-primary dark:text-white shadow"
                    : "bg-white dark:bg-[#171412] border border-black/10 dark:border-white/10 hover:border-primary"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
            Showing {filtered.length === 0 ? 0 : startIndex + 1}–
            {Math.min(startIndex + ITEMS_PER_PAGE, filtered.length)} of{" "}
            <strong className="text-[#1a1411] dark:text-white">
              {filtered.length}
            </strong>{" "}
            products
          </span>
        </div>

        {searchQuery.trim() && (
          <div className="mb-6 flex items-center justify-between px-4 py-2.5 rounded-xl bg-primary/10 border border-primary/25 text-sm">
            <span>
              Search results for{" "}
              <strong className="text-primary">&ldquo;{searchQuery}&rdquo;</strong>{" "}
              ({filtered.length} items)
            </span>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="text-xs font-semibold text-primary hover:underline cursor-pointer"
            >
              Clear search
            </button>
          </div>
        )}

        {/* Product Grid */}
        {visibleProducts.length === 0 ? (
          <div className="text-center py-16 rounded-3xl bg-white dark:bg-[#171412] border border-black/10 dark:border-white/10">
            <p className="text-base font-semibold">
              No apparel matched your current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter("All");
                setSeasonFilter("All");
                setSearchQuery("");
              }}
              className="mt-4 px-6 py-2.5 rounded-full bg-primary text-white text-xs font-semibold cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {visibleProducts.map((item, idx) => {
              const wished = wishlistIds.includes(item.id);
              const discountPct = Math.round(
                ((item.originalPrice - item.price) / item.originalPrice) * 100
              );
              return (
                <div
                  key={item.id}
                  data-aos="fade-up"
                  data-aos-delay={(idx % 4) * 80}
                  className="group rounded-2xl bg-white dark:bg-[#171412] border border-black/10 dark:border-white/10 overflow-hidden flex flex-col justify-between hover:shadow-xl hover:border-primary/40 transition-all duration-300"
                >
                  <div>
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#efe9df] dark:bg-[#221d19]">
                      <img
                        src={item.img}
                        alt={item.title}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src =
                            FALLBACK_IMG_BY_GENDER[item.gender] ||
                            FALLBACK_IMG_BY_GENDER.Men;
                        }}
                        onClick={() => onQuickOrder(item)}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                      />
                      <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#1a1411]/80 text-white text-[10px] font-bold uppercase tracking-wider">
                          {item.gender}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            item.season === "Winter"
                              ? "bg-[#2e4057] text-white"
                              : "bg-amber-500 text-[#1a1411]"
                          }`}
                        >
                          {item.season}
                        </span>
                        {discountPct > 0 && (
                          <span className="px-2 py-0.5 rounded-full bg-primary text-white text-[10px] font-bold">
                            -{discountPct}%
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleWishlist(item.id)}
                        aria-label={`Save ${item.title} to wishlist`}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 dark:bg-black/60 flex items-center justify-center shadow hover:scale-110 transition cursor-pointer"
                      >
                        {wished ? (
                          <FaHeart className="w-3.5 h-3.5 text-primary" />
                        ) : (
                          <FiHeart className="w-3.5 h-3.5 text-[#1a1411] dark:text-white" />
                        )}
                      </button>
                    </div>

                    <div className="p-4 space-y-2">
                      <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                        <span>{item.category}</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#1a1411] dark:text-white">
                          <FaStar className="w-3 h-3 text-amber-500" />
                          {item.rating} ({item.reviews})
                        </span>
                      </div>
                      <h3
                        onClick={() => onQuickOrder(item)}
                        className="font-bold text-sm sm:text-base line-clamp-1 hover:text-primary transition cursor-pointer"
                      >
                        {item.title}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">
                        {item.description}
                      </p>
                      <div className="flex items-baseline gap-2 pt-1">
                        <span className="font-extrabold text-lg">
                          ${item.price}
                        </span>
                        <span className="text-xs text-gray-400 line-through">
                          ${item.originalPrice}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Easy Order Actions */}
                  <div className="px-4 pb-4 pt-1 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onQuickOrder(item)}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-[#221610] text-white dark:bg-[#f7f3ee] dark:text-[#1a1411] text-xs font-semibold hover:bg-primary dark:hover:bg-primary dark:hover:text-white transition cursor-pointer"
                    >
                      Select Size &amp; Order
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickAddClick(item)}
                      aria-label={`Quick add ${item.title}`}
                      className="py-2.5 px-3 rounded-xl border border-black/15 dark:border-white/20 text-xs font-semibold inline-flex items-center gap-1 hover:border-primary hover:text-primary transition cursor-pointer"
                    >
                      {addedId === item.id ? (
                        <FiCheck className="w-4 h-4 text-emerald-500" />
                      ) : (
                        <>
                          <FiShoppingBag className="w-3.5 h-3.5" />
                          <span>+</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Pagination Controls for 200+ Products */}
        {totalPages > 1 && (
          <div className="flex flex-wrap items-center justify-center gap-2 mt-12">
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => handlePageChange(safePage - 1)}
              className="px-3.5 py-2 rounded-full border border-black/15 dark:border-white/20 text-xs font-semibold inline-flex items-center gap-1 disabled:opacity-40 hover:border-primary cursor-pointer"
            >
              <FiChevronLeft className="w-3.5 h-3.5" />
              <span>Prev</span>
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter(
                (p) =>
                  p === 1 ||
                  p === totalPages ||
                  Math.abs(p - safePage) <= 1
              )
              .reduce((acc, p, idx, arr) => {
                if (idx > 0 && p - arr[idx - 1] > 1) {
                  acc.push(`ellipsis-${p}`);
                }
                acc.push(p);
                return acc;
              }, [])
              .map((item) =>
                typeof item === "string" ? (
                  <span key={item} className="px-2 text-xs text-gray-400">
                    ...
                  </span>
                ) : (
                  <button
                    type="button"
                    key={item}
                    onClick={() => handlePageChange(item)}
                    className={`w-9 h-9 rounded-full text-xs font-bold transition cursor-pointer ${
                      safePage === item
                        ? "bg-primary text-white shadow"
                        : "bg-white dark:bg-[#171412] border border-black/10 dark:border-white/10 hover:border-primary"
                    }`}
                  >
                    {item}
                  </button>
                )
              )}

            <button
              type="button"
              disabled={safePage === totalPages}
              onClick={() => handlePageChange(safePage + 1)}
              className="px-3.5 py-2 rounded-full border border-black/15 dark:border-white/20 text-xs font-semibold inline-flex items-center gap-1 disabled:opacity-40 hover:border-primary cursor-pointer"
            >
              <span>Next</span>
              <FiChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Products;
