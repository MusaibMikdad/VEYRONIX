import Slider from "react-slick";
import { FaStar } from "react-icons/fa";
import { TESTIMONIALS } from "../../data/veyronixData";

const Testimonials = () => {
  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    cssEase: "ease-in-out",
    pauseOnHover: true,
    responsive: [
      { breakpoint: 10000, settings: { slidesToShow: 3 } },
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section
      id="testimonials"
      className="py-20 bg-white dark:bg-[#14110f] text-[#1a1411] dark:text-[#f7f3ee] transition-colors duration-300"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        <div
          data-aos="fade-up"
          className="text-center max-w-xl mx-auto mb-12 space-y-2"
        >
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
            What Our Customers Say
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Testimonials
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Verified shoppers wearing Veyronix Men&apos;s, Women&apos;s, and
            Accessory collections.
          </p>
        </div>

        <div data-aos="zoom-in">
          <Slider {...settings}>
            {TESTIMONIALS.map((item) => (
              <div key={item.id} className="px-3 pb-6">
                <div className="h-full p-6 rounded-3xl bg-[#faf7f2] dark:bg-[#1c1714] border border-black/10 dark:border-white/10 flex flex-col justify-between gap-5 relative">
                  <div className="space-y-3">
                    <div className="flex items-center gap-1 text-amber-500">
                      {[...Array(item.rating)].map((_, i) => (
                        <FaStar key={i} className="w-3.5 h-3.5" />
                      ))}
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                      &ldquo;{item.text}&rdquo;
                    </p>
                  </div>

                  <div className="flex items-center gap-3 pt-3 border-t border-black/10 dark:border-white/10">
                    <div className="w-10 h-10 rounded-full bg-primary/15 text-primary font-bold text-sm flex items-center justify-center shrink-0">
                      {item.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div>
                      <div className="font-bold text-sm">{item.name}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {item.role}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
