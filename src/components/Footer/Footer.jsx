import { useState } from "react";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FiCheckCircle } from "react-icons/fi";
import VeyronixLogo from "../Logo/VeyronixLogo";

const Footer = ({
  onSelectFilter,
  onOpenCart,
  onOpenWishlist,
  onOpenAccount,
  onOpenPromo,
}) => {
  const [contactSent, setContactSent] = useState(false);
  const [contactEmail, setContactEmail] = useState("");
  const [message, setMessage] = useState("");

  const goToShop = (filterValue, id = "shop") => {
    if (filterValue) onSelectFilter(filterValue);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!contactEmail.trim() || !message.trim()) return;
    setContactSent(true);
    setContactEmail("");
    setMessage("");
  };

  return (
    <footer
      id="contact"
      className="bg-[#14100e] dark:bg-[#080706] text-gray-300 border-t border-white/10"
    >
      <div
        data-aos="fade-up"
        className="max-w-[1400px] mx-auto px-4 sm:px-8 py-16"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <a href="#top" className="text-white inline-block">
              <VeyronixLogo />
            </a>
            <p className="text-sm text-gray-400 leading-relaxed">
              Where simplicity meets sophistication. Curated men&apos;s and
              women&apos;s apparel, outerwear, and accessories built to elevate
              every wardrobe.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="p-2 rounded-full bg-white/5 hover:bg-primary hover:text-white transition"
              >
                <FaInstagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="p-2 rounded-full bg-white/5 hover:bg-primary hover:text-white transition"
              >
                <FaFacebook className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-2 rounded-full bg-white/5 hover:bg-primary hover:text-white transition"
              >
                <FaLinkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Shop Apparel
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => goToShop("New Arrivals", "new-arrivals")}
                  className="hover:text-primary transition cursor-pointer"
                >
                  New Arrivals
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goToShop("Men", "shop")}
                  className="hover:text-primary transition cursor-pointer"
                >
                  Men&apos;s Collection
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goToShop("Women", "shop")}
                  className="hover:text-primary transition cursor-pointer"
                >
                  Women&apos;s Collection
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goToShop("Accessories", "shop")}
                  className="hover:text-primary transition cursor-pointer"
                >
                  Bags, Scarves &amp; Watches
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Customer Care
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={onOpenAccount}
                  className="hover:text-primary transition cursor-pointer"
                >
                  Track Your Order
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenWishlist}
                  className="hover:text-primary transition cursor-pointer"
                >
                  Saved Wishlist
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="hover:text-primary transition cursor-pointer"
                >
                  Shopping Bag
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPromo}
                  className="hover:text-primary transition cursor-pointer"
                >
                  30% Seasonal Promo
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Contact */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Contact Us
            </h3>
            {contactSent ? (
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs space-y-2">
                <div className="flex items-center gap-2 font-semibold">
                  <FiCheckCircle className="w-4 h-4" />
                  <span>Message Sent</span>
                </div>
                <p>Our Veyronix stylist team will reply shortly.</p>
                <button
                  type="button"
                  onClick={() => setContactSent(false)}
                  className="underline text-white cursor-pointer"
                >
                  Send another note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-2.5">
                <input
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="Your email"
                  className="w-full rounded-xl bg-white/5 border border-white/15 px-3.5 py-2 text-xs text-white placeholder:text-gray-500 focus:outline-none focus:border-primary"
                />
                <textarea
                  rows={2}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Questions about sizing, orders, or returns..."
                  className="w-full rounded-xl bg-white/5 border border-white/15 px-3.5 py-2 text-xs text-white placeholder:text-gray-500 focus:outline-none focus:border-primary resize-none"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-primary hover:bg-secondary text-white text-xs font-semibold transition cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Veyronix Apparel. All rights reserved.</p>
          <p>Men &amp; Women Clothing &amp; Accessories · Dark &amp; Light Mode</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
