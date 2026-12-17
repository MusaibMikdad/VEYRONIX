import { GrSecure } from "react-icons/gr";
import { FiTruck, FiRefreshCw, FiTag, FiArrowUpRight } from "react-icons/fi";
import { HERO_MEDIA } from "../../data/veyronixData";

const Banner = ({ onSelectFilter, onOpenPromo }) => {
  const scrollToShop = (gender) => {
    onSelectFilter(gender);
    const el = document.getElementById("shop");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="about"
      className="py-20 bg-[#faf7f2] dark:bg-[#0d0b0a] text-[#1a1411] dark:text-[#f7f3ee] transition-colors duration-300"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Equal Men & Women Visual Card */}
          <div data-aos="zoom-in" className="relative">
            <div className="grid grid-cols-2 gap-3 rounded-3xl overflow-hidden shadow-2xl border border-black/10 dark:border-white/10 bg-[#241913] p-3">
              <div className="rounded-2xl overflow-hidden relative">
                <img
                  src={HERO_MEDIA.menOliveCoat}
                  alt="Men's Winter Tailoring"
                  className="w-full h-[340px] sm:h-[400px] object-cover object-center"
                />
                <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/70 text-white text-[11px] font-bold">
                  Men&apos;s Edit
                </span>
              </div>
              <div className="rounded-2xl overflow-hidden relative">
                <img
                  src={HERO_MEDIA.womenModelSlide}
                  alt="Women's Winter Style"
                  className="w-full h-[340px] sm:h-[400px] object-cover object-center"
                />
                <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/70 text-white text-[11px] font-bold">
                  Women&apos;s Edit
                </span>
              </div>
            </div>
            <div className="absolute -bottom-5 right-6 bg-white dark:bg-[#1c1714] px-5 py-3.5 rounded-2xl shadow-xl border border-black/10 dark:border-white/10">
              <p className="text-[11px] font-bold uppercase tracking-widest text-primary">
                Limited Time
              </p>
              <p className="font-extrabold text-base">
                Code: VEYRONIX30 (30% Off)
              </p>
            </div>
          </div>

          {/* Right Details with AOS Fade-Up */}
          <div className="space-y-6">
            <div data-aos="fade-up" className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                Seasonal Event
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Winter Sale up to 50% Off
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                Refresh your wardrobe with tailored wool coats, soft merino
                knitwear, crisp shirting, and leather accessories crafted equally
                for both men and women.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div
                data-aos="fade-up"
                data-aos-delay="50"
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white dark:bg-[#171412] border border-black/10 dark:border-white/10"
              >
                <span className="w-11 h-11 rounded-full bg-amber-100 dark:bg-amber-500/20 flex items-center justify-center shrink-0">
                  <GrSecure className="w-5 h-5 text-[#1a1411] dark:text-amber-300" />
                </span>
                <div>
                  <h4 className="font-bold text-sm">Premium Fabrics</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Italian wool, linen &amp; organic cotton
                  </p>
                </div>
              </div>

              <div
                data-aos="fade-up"
                data-aos-delay="100"
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white dark:bg-[#171412] border border-black/10 dark:border-white/10"
              >
                <span className="w-11 h-11 rounded-full bg-orange-100 dark:bg-orange-500/20 flex items-center justify-center shrink-0">
                  <FiTruck className="w-5 h-5 text-primary" />
                </span>
                <div>
                  <h4 className="font-bold text-sm">Express Delivery</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Free shipping in 2–4 business days
                  </p>
                </div>
              </div>

              <div
                data-aos="fade-up"
                data-aos-delay="150"
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white dark:bg-[#171412] border border-black/10 dark:border-white/10"
              >
                <span className="w-11 h-11 rounded-full bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center shrink-0">
                  <FiRefreshCw className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </span>
                <div>
                  <h4 className="font-bold text-sm">30-Day Easy Returns</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Free size exchanges guaranteed
                  </p>
                </div>
              </div>

              <div
                data-aos="fade-up"
                data-aos-delay="200"
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white dark:bg-[#171412] border border-black/10 dark:border-white/10"
              >
                <span className="w-11 h-11 rounded-full bg-rose-100 dark:bg-rose-500/20 flex items-center justify-center shrink-0">
                  <FiTag className="w-5 h-5 text-primary" />
                </span>
                <div>
                  <h4 className="font-bold text-sm">Exclusive Offers</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Extra 30% off with VEYRONIX30
                  </p>
                </div>
              </div>
            </div>

            <div data-aos="fade-up" className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => scrollToShop("Men")}
                className="px-5 py-3 rounded-full bg-[#221610] text-white dark:bg-white dark:text-[#1a1411] text-sm font-semibold inline-flex items-center gap-2 hover:bg-primary dark:hover:bg-primary dark:hover:text-white transition cursor-pointer"
              >
                <span>Shop Men</span>
                <FiArrowUpRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToShop("Women")}
                className="px-5 py-3 rounded-full bg-[#221610] text-white dark:bg-white dark:text-[#1a1411] text-sm font-semibold inline-flex items-center gap-2 hover:bg-primary dark:hover:bg-primary dark:hover:text-white transition cursor-pointer"
              >
                <span>Shop Women</span>
                <FiArrowUpRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onOpenPromo}
                className="px-5 py-3 rounded-full border border-black/20 dark:border-white/20 text-sm font-semibold hover:border-primary hover:text-primary transition cursor-pointer"
              >
                Claim 30% Code
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
