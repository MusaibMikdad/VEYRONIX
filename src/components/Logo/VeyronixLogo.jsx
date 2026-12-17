const VeyronixLogo = ({ className = "" }) => {
  return (
    <span
      className={`inline-flex items-center gap-2 select-none ${className}`}
    >
      <span className="font-extrabold tracking-[0.22em] text-xl sm:text-2xl uppercase">
        VEYRONIX
      </span>
    </span>
  );
};

export default VeyronixLogo;
