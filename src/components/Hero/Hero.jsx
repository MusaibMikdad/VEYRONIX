import { useRef } from "react";
import Slider from "react-slick";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { HERO_MEDIA } from "../../data/veyronixData";

const Hero = ({ onSelectFilter, onSelectSeason, onOpenPromo }) => {
  const sliderRef = useRef(null);

  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 800,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    cssEase: "ease-in-out",
    pauseOnHover: false,
    pauseOnFocus: true,
  };

  const scrollToShop = (genderFilter, seasonFilter = "All") => {
    if (genderFilter) onSelectFilter(genderFilter);
    if (onSelectSeason) onSelectSeason(seasonFilter);
    const el = document.getElementById("shop");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="top" className="relative overflow-hidden">
      {/* Animated Community Marquee */}
      <div className="bg-white dark:bg-[#171311] border-b border-black/10 dark:border-white/10 py-2.5 overflow-hidden select-none">
        <div className="animate-marquee flex items-center gap-10 text-base sm:text-xl font-extrabold tracking-tight uppercase text-[#1a1411] dark:text-[#f7f3ee]">
          <span>FOR THE COMMUNITY</span>
          <span className="text-primary">•</span>
          <span>200+ WINTER &amp; SUMMER STYLES</span>
          <span className="text-primary">•</span>
          <span>MEN &amp; WOMEN APPAREL</span>
          <span className="text-primary">•</span>
          <span>ACCESSORIES &amp; ESSENTIALS</span>
          <span className="text-primary">•</span>
          <span>FOR THE COMMUNITY</span>
          <span className="text-primary">•</span>
          <span>200+ WINTER &amp; SUMMER STYLES</span>
          <span className="text-primary">•</span>
          <span>MEN &amp; WOMEN APPAREL</span>
          <span className="text-primary">•</span>
          <span>ACCESSORIES &amp; ESSENTIALS</span>
          <span className="text-primary">•</span>
        </div>
      </div>

      {/* Multi-Slide Editorial Transition Carousel */}
      <div className="relative group">
        <button
          type="button"
          onClick={() => sliderRef.current?.slickPrev()}
          aria-label="Previous hero slide"
          className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/45 hover:bg-primary text-white items-center justify-center backdrop-blur-sm opacity-0 group-hover:opacity-100 transition cursor-pointer"
        >
          <FiArrowLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => sliderRef.current?.slickNext()}
          aria-label="Next hero slide"
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/45 hover:bg-primary text-white items-center justify-center backdrop-blur-sm opacity-0 group-hover:opacity-100 transition cursor-pointer"
        >
          <FiArrowRight className="w-4 h-4" />
        </button>

        <Slider ref={sliderRef} {...settings}>
          {/* SLIDE 1: Crisp HD Men Models Editorial Slide */}
          <div>
            <div className="relative min-h-[540px] sm:min-h-[600px] bg-[#5f4331] text-white flex items-center overflow-hidden">
              <div className="absolute inset-0">
                <img
                  src={HERO_MEDIA.menModelsSlide}
                  alt="Veyronix Men Winter Collection Models"
                  className="w-full h-full object-cover object-top"
                />
                {/* Subtle left scrim only for crisp text legibility while keeping models 100% sharp */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#1a110c]/75 via-[#1a110c]/25 to-transparent" />
              </div>

              {/* Giant Layered VEYRONIX Watermark */}
              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute inset-x-0 bottom-2 flex justify-center overflow-hidden opacity-85"
              >
                <div className="text-[72px] sm:text-[130px] lg:text-[175px] font-extrabold tracking-[0.08em] leading-none whitespace-nowrap">
                  <span>VE</span>
                  <span className="text-stroke-white">YR</span>
                  <span>ON</span>
                  <span className="text-stroke-white">IX</span>
                </div>
              </div>

              <div className="relative z-10 max-w-[1400px] w-full mx-auto px-4 sm:px-8 py-14">
                <div
                  data-aos="fade-right"
                  className="max-w-lg space-y-5 text-left"
                >
                  <span className="inline-block px-3.5 py-1 rounded-full bg-primary text-white text-[11px] font-bold tracking-[0.2em] uppercase">
                    Men&apos;s Winter Edit · 2026
                  </span>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06]">
                    VEYRONIX{" "}
                    <span className="font-serif italic font-semibold text-[#ffd6c8]">
                      Menswear
                    </span>
                  </h1>
                  <p className="text-sm sm:text-base text-white/95 max-w-md drop-shadow">
                    Tailored wool overcoats, heavyweight fleece hoodies, and
                    insulated winter puffers built for modern city layers.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => scrollToShop("Men", "Winter")}
                      className="px-6 py-3 rounded-lg bg-primary hover:bg-secondary text-white font-semibold text-sm inline-flex items-center gap-2 shadow-xl transition hover:scale-105 cursor-pointer"
                    >
                      <span>Shop Men&apos;s Winter</span>
                      <FiArrowUpRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToShop("Men", "Summer")}
                      className="px-5 py-3 rounded-lg bg-black/45 hover:bg-white hover:text-[#1a1411] text-white font-semibold text-sm transition cursor-pointer backdrop-blur-sm border border-white/25"
                    >
                      Men&apos;s Summer
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SLIDE 2: Crisp HD Women Model Editorial Slide */}
          <div>
            <div className="relative min-h-[540px] sm:min-h-[600px] bg-gradient-to-br from-[#3f2c22] via-[#2b1e17] to-[#17110e] text-white flex items-center overflow-hidden">
              <div className="relative z-10 max-w-[1400px] w-full mx-auto px-4 sm:px-8 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
                  <span className="inline-block px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-sm text-[11px] font-bold tracking-[0.2em] uppercase">
                    Women&apos;s Edit · New Arrivals
                  </span>
                  <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.06]">
                    VEYRONIX{" "}
                    <span className="font-serif italic font-semibold text-[#ffd6c8]">
                      Womenswear
                    </span>
                  </h2>
                  <p className="text-sm sm:text-base text-white/85 max-w-md mx-auto lg:mx-0">
                    New Arrivals, Fresh Styles. Shop belted wool trenches,
                    ribbed merino cardigans, linen blouses, and midi dresses.
                  </p>
                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => scrollToShop("Women", "Winter")}
                      className="px-6 py-3 rounded-lg bg-primary hover:bg-secondary text-white font-semibold text-sm inline-flex items-center gap-2 shadow-xl transition hover:scale-105 cursor-pointer"
                    >
                      <span>Shop Women&apos;s Winter</span>
                      <FiArrowUpRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToShop("Women", "Summer")}
                      className="px-5 py-3 rounded-lg bg-white/15 hover:bg-white hover:text-[#1a1411] text-white font-semibold text-sm transition cursor-pointer backdrop-blur-sm"
                    >
                      Women&apos;s Summer
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6 flex justify-center">
                  <div className="relative w-full max-w-[380px] rounded-3xl overflow-hidden shadow-2xl border border-white/15">
                    <img
                      src={HERO_MEDIA.womenModelSlide}
                      alt="Veyronix Women Editorial Model"
                      className="w-full h-[420px] sm:h-[490px] object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SLIDE 3: Balanced Men & Women Dual Split (Both HD Models Together) */}
          <div>
            <div className="relative min-h-[540px] sm:min-h-[600px] bg-[#faf7f2] dark:bg-[#120f0d] text-[#1a1411] dark:text-[#f7f3ee] flex items-center py-10">
              <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-8 space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                  <div className="lg:col-span-7">
                    <span className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
                      Winter &amp; Summer · 200+ Styles
                    </span>
                    <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mt-2 leading-[1.1]">
                      VEYRONIX Where Simplicity Meets Sophistication
                    </h2>
                  </div>
                  <div className="lg:col-span-5 space-y-4">
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Timeless winter coats, summer linens, and signature
                      accessories crafted equally for men and women.
                    </p>
                    <button
                      type="button"
                      onClick={() => scrollToShop("All", "All")}
                      className="px-6 py-3 rounded-lg bg-[#221610] text-white dark:bg-[#f7f3ee] dark:text-[#1a1411] font-semibold text-sm hover:opacity-90 transition cursor-pointer"
                    >
                      Browse All 200+ Products
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div
                    onClick={() => scrollToShop("Men", "All")}
                    className="relative rounded-2xl overflow-hidden h-64 sm:h-72 group cursor-pointer border border-black/10 dark:border-white/10"
                  >
                    <img
                      src={HERO_MEDIA.menModelsSlide}
                      alt="Men's Apparel Collection"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-x-4 bottom-4 p-4 rounded-xl bg-black/65 backdrop-blur-md text-white">
                      <span className="text-[11px] uppercase tracking-wider text-primary font-bold">
                        Men&apos;s Winter &amp; Summer
                      </span>
                      <p className="font-bold text-base mt-0.5">
                        Overcoats, Hoodies, Puffers &amp; Camp Shirts &rarr;
                      </p>
                    </div>
                  </div>

                  <div
                    onClick={() => scrollToShop("Women", "All")}
                    className="relative rounded-2xl overflow-hidden h-64 sm:h-72 group cursor-pointer border border-black/10 dark:border-white/10"
                  >
                    <img
                      src={HERO_MEDIA.womenModelSlide}
                      alt="Women's Apparel Collection"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-x-4 bottom-4 p-4 rounded-xl bg-black/65 backdrop-blur-md text-white">
                      <span className="text-[11px] uppercase tracking-wider text-primary font-bold">
                        Women&apos;s Winter &amp; Summer
                      </span>
                      <p className="font-bold text-base mt-0.5">
                        Trenches, Merino Knits, Dresses &amp; Blouses &rarr;
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SLIDE 4: Summer Essentials & Resort Edit */}
          <div>
            <div className="relative min-h-[540px] sm:min-h-[600px] bg-gradient-to-br from-[#2d2520] via-[#4a392d] to-[#1e1714] text-white flex items-center overflow-hidden">
              <div className="relative z-10 max-w-[1400px] w-full mx-auto px-4 sm:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 space-y-5 text-center lg:text-left">
                  <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-[11px] font-bold tracking-[0.2em] uppercase">
                    Summer Collection · Breathable Linen &amp; Cotton
                  </span>
                  <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
                    Effortless Summer Clothes for Men &amp; Women
                  </h2>
                  <p className="text-sm sm:text-base text-white/80 max-w-md mx-auto lg:mx-0">
                    Camp collar waffle shirts, striped poplin button-downs,
                    linen tie-front tops, and breezy sundresses.
                  </p>
                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                    <button
                      type="button"
                      onClick={() => scrollToShop("All", "Summer")}
                      className="px-6 py-3 rounded-lg bg-primary hover:bg-secondary text-white font-semibold text-sm inline-flex items-center gap-2 transition cursor-pointer"
                    >
                      <span>Shop Summer Edit</span>
                      <FiArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3 items-center">
                  <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-white">
                    <img
                      src={HERO_MEDIA.shirtBlue}
                      alt="Men's Waffle Shirt"
                      className="w-full h-56 sm:h-64 object-contain p-2"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/15">
                    <img
                      src={HERO_MEDIA.womenChic}
                      alt="Women's Summer Dress"
                      className="w-full h-56 sm:h-64 object-cover object-top"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-white">
                    <img
                      src={HERO_MEDIA.shirtStripe}
                      alt="Men's Striped Resort Shirt"
                      className="w-full h-56 sm:h-64 object-contain p-2"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-white">
                    <img
                      src={HERO_MEDIA.shirtCheck}
                      alt="Women's Tie-Front Linen Shirt"
                      className="w-full h-56 sm:h-64 object-contain p-2"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SLIDE 5: Signature Accessories & 30% Off Sitewide */}
          <div>
            <div className="relative min-h-[540px] sm:min-h-[600px] bg-gradient-to-br from-[#14100e] via-[#261a14] to-[#120e0c] text-white flex items-center overflow-hidden">
              <div className="relative z-10 max-w-[1400px] w-full mx-auto px-4 sm:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
                  <span className="inline-block px-3 py-1 rounded-full bg-primary text-white text-[11px] font-bold tracking-[0.2em] uppercase">
                    30% Off Sitewide · All Accessories
                  </span>
                  <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08]">
                    Winter &amp; Summer Accessories
                  </h2>
                  <p className="text-sm sm:text-base text-white/80 max-w-md mx-auto lg:mx-0">
                    Mongolian cashmere scarves, calfskin structured totes,
                    heritage leather watches, and Italian acetate sunglasses.
                  </p>
                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                    <button
                      type="button"
                      onClick={() => scrollToShop("Accessories", "All")}
                      className="px-6 py-3 rounded-lg bg-primary hover:bg-secondary text-white font-semibold text-sm inline-flex items-center gap-2 transition cursor-pointer"
                    >
                      <span>Shop Accessories</span>
                      <FiArrowUpRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={onOpenPromo}
                      className="px-5 py-3 rounded-lg bg-white/15 hover:bg-white hover:text-[#1a1411] text-white font-semibold text-sm transition cursor-pointer"
                    >
                      Claim 30% Code
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-3 items-center">
                  <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/15">
                    <img
                      src={HERO_MEDIA.scarf}
                      alt="Cashmere Scarf"
                      className="w-full h-56 sm:h-64 object-cover"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/15">
                    <img
                      src={HERO_MEDIA.leatherTote}
                      alt="Calfskin Tote Bag"
                      className="w-full h-56 sm:h-64 object-cover"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/15">
                    <img
                      src={HERO_MEDIA.sunglasses}
                      alt="Polarized Sunglasses"
                      className="w-full h-56 sm:h-64 object-cover"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-white">
                    <img
                      src={HERO_MEDIA.coupleShopping}
                      alt="Shop Accessories Together"
                      className="w-full h-56 sm:h-64 object-contain p-2"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Slider>
      </div>
    </section>
  );
};

export default Hero;
