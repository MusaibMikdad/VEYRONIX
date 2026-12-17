import { useState } from "react";
import { FiCheckCircle, FiSend } from "react-icons/fi";

const Subscribe = ({ onClaimPromo }) => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setStatus("error");
      return;
    }
    setStatus("success");
    onClaimPromo("VEYRONIX30");
    setEmail("");
  };

  return (
    <section
      data-aos="zoom-in"
      className="py-16 bg-gradient-to-r from-[#221610] via-[#3a2419] to-[#221610] dark:from-[#140e0b] dark:via-[#221610] dark:to-[#140e0b] text-white"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-8 text-center space-y-5">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
          Veyronix Insider
        </span>
        <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
          Get Notified About New Arrivals
        </h2>
        <p className="text-sm text-white/80 max-w-lg mx-auto">
          Join our style community for seasonal lookbooks, private capsule
          drops, and instant 30% off your next order.
        </p>

        {status === "success" ? (
          <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-sm font-medium">
            <FiCheckCircle className="w-4 h-4 shrink-0" />
            <span>
              Welcome! Code <strong>VEYRONIX30</strong> has been applied to your
              bag.
            </span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto pt-2"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === "error") setStatus("idle");
              }}
              placeholder="Enter your email address"
              className="flex-1 rounded-full bg-white/10 border border-white/25 px-5 py-3 text-sm text-white placeholder:text-white/60 focus:outline-none focus:border-primary"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-full bg-primary hover:bg-secondary text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <span>Subscribe</span>
              <FiSend className="w-4 h-4" />
            </button>
          </form>
        )}
        {status === "error" && (
          <p className="text-xs text-[#ffd2c4] font-medium">
            Please enter a valid email address.
          </p>
        )}
      </div>
    </section>
  );
};

export default Subscribe;
