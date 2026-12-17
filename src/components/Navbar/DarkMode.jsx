import { FiSun, FiMoon } from "react-icons/fi";

const DarkMode = ({ theme, setTheme }) => {
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-black/15 dark:border-white/20 bg-black/5 dark:bg-white/10 hover:border-primary transition-all duration-200 text-xs font-semibold cursor-pointer"
    >
      {isDark ? (
        <>
          <FiSun className="w-3.5 h-3.5 text-amber-400" />
          <span className="hidden xl:inline">Light</span>
        </>
      ) : (
        <>
          <FiMoon className="w-3.5 h-3.5 text-[#221610]" />
          <span className="hidden xl:inline">Dark</span>
        </>
      )}
    </button>
  );
};

export default DarkMode;
