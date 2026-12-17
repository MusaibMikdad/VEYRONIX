import { useRef } from "react";
import Slider from "react-slick";
import { FiArrowLeft, FiArrowRight, FiHeart, FiShoppingBag } from "react-icons/fi";
import { FaHeart, FaStar } from "react-icons/fa";
import { FALLBACK_IMG_BY_GENDER } from "../../data/veyronixData";

const NewArrivals = ({
  products,
  wishlistIds,
  onToggleWishlist,
  onQuickOrder,
  onQuickAdd,
}) => {
  const sliderRef = useRef(null);
  const newItems = products.filter((p) => p.isNewArrival || p.isTrending);

  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 600,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    cssEase: "ease-in-out",
    pauseOnHover: true,
    responsive: [
      { breakpoint: 1200, settings: { slidesToShow: 3 } },
      { breakpoint: 900, settings: { slidesToShow: 2 } },
      { breakpoint: 560, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section
      id="new-arrivals"
      className="py-16 bg-white dark:bg-[#14110f] text-[#1a1411] dark:text-[#f7f3ee] border-b border-black/5 dark:border-white/10 transition-colors duration-300"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        {/* Header with NORVEN-style round arrows */}
        <div
          data-aos="fade-up"
          className="flex items-end justify-between gap-4 mb-8"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Fresh Drop · Season 2026
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#4b2323] dark:text-[#f7f3ee] mt-1">
              New Arrivals
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => sliderRef.current?.slickPrev()}
              aria-label="Previous arrivals"
              className="w-10 h-10 rounded-full border border-black/15 dark:border-white/20 flex items-center justify-center hover:bg-[#1a1411] hover:text-white dark:hover:bg-white dark:hover:text-[#1a1411] transition cursor-pointer"
            >
              <FiArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => sliderRef.current?.slickNext()}
              aria-label="Next arrivals"
              className="w-10 h-10 rounded-full bg-[#4a2e20] dark:bg-primary text-white flex items-center justify-center hover:opacity-90 transition cursor-pointer"
            >
              <FiArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div data-aos="fade-up" data-aos-delay="100">
          <Slider ref={sliderRef} {...settings}>
            {newItems.map((item) => {
              const wished = wishlistIds.includes(item.id);
              return (
                <div key={item.id} className="px-2.5">
                  <div className="group rounded-2xl overflow-hidden bg-[#faf7f2] dark:bg-[#1b1714] border border-black/10 dark:border-white/10 hover:border-primary/50 transition duration-300">
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#ebe4da] dark:bg-[#241e1a]">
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
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-500 cursor-pointer"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 text-white text-[10px] font-bold tracking-wider uppercase">
                        {item.gender}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleWishlist(item.id)}
                        aria-label={`Toggle wishlist for ${item.title}`}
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
                          <FaStar className="w-3 h-3 text-primary" />
                          {item.rating}
                        </span>
                      </div>
                      <h3
                        onClick={() => onQuickOrder(item)}
                        className="font-bold text-sm sm:text-base truncate hover:text-primary transition cursor-pointer"
                      >
                        {item.title}
                      </h3>
                      <div className="flex items-center justify-between pt-1">
                        <div className="flex items-baseline gap-2">
                          <span className="font-extrabold text-base">
                            ${item.price}
                          </span>
                          <span className="text-xs text-gray-400 line-through">
                            ${item.originalPrice}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onQuickAdd(item)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1a1411] text-white dark:bg-white dark:text-[#1a1411] text-xs font-semibold hover:bg-primary dark:hover:bg-primary dark:hover:text-white transition cursor-pointer"
                        >
                          <FiShoppingBag className="w-3 h-3" />
                          <span>Add</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;

