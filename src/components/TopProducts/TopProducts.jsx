import { FaStar } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import { FALLBACK_IMG_BY_GENDER } from "../../data/veyronixData";

const TopProducts = ({ products, onQuickOrder }) => {
  // Trending = Strictly Winter products, balanced 50/50 Men & Women
  const winterMen = products
    .filter((p) => p.season === "Winter" && p.gender === "Men" && p.isTrending)
    .slice(0, 2);
  const winterWomen = products
    .filter((p) => p.season === "Winter" && p.gender === "Women" && p.isTrending)
    .slice(0, 2);
  const trending = [
    winterMen[0],
    winterWomen[0],
    winterMen[1],
    winterWomen[1],
  ].filter(Boolean);

  return (
    <section
      id="trending"
      className="py-20 bg-white dark:bg-[#14110f] text-[#1a1411] dark:text-[#f7f3ee] border-y border-black/5 dark:border-white/10 transition-colors duration-300"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        <div
          data-aos="fade-up"
          className="text-center max-w-2xl mx-auto mb-12 space-y-2"
        >
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
            Winter Edit · Men &amp; Women
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Trending Winter Products
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Our most-loved winter coats, trenches, puffers, and merino knits —
            crafted for warmth, comfort, and timeless style.
          </p>
        </div>

        {/* 4-Column Balanced Winter Trending Grid (2 Men + 2 Women) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trending.map((item, idx) => (
            <div
              key={item.id}
              data-aos="zoom-in"
              data-aos-delay={idx * 100}
              className="group rounded-3xl overflow-hidden bg-[#faf7f2] dark:bg-[#1c1714] border border-black/10 dark:border-white/10 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#ebe4da] dark:bg-[#241e1a]">
                <img
                  src={item.img}
                  alt={item.title}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      FALLBACK_IMG_BY_GENDER[item.gender] ||
                      FALLBACK_IMG_BY_GENDER.Men;
                  }}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 dark:bg-black/75 text-[#1a1411] dark:text-white text-[10px] font-bold uppercase tracking-wider">
                  {item.gender} · {item.season}
                </span>
              </div>

              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className="w-3 h-3" />
                    ))}
                  </div>
                  <span className="font-extrabold text-base text-primary">
                    ${item.price}
                  </span>
                </div>
                <h3 className="text-lg font-bold line-clamp-1">{item.title}</h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">
                  {item.description}
                </p>
                <button
                  type="button"
                  onClick={() => onQuickOrder(item)}
                  className="w-full mt-2 py-2.5 rounded-xl bg-[#221610] text-white dark:bg-[#f7f3ee] dark:text-[#1a1411] font-semibold text-xs inline-flex items-center justify-center gap-2 group-hover:bg-primary group-hover:text-white transition cursor-pointer"
                >
                  <span>Order Winter Piece</span>
                  <FiArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopProducts;
