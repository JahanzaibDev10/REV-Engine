/** Official RevEngine-IQ logo (transparent PNG). */
export function BrandLogo({
  onDark = false,
  className = "",
  variant = "default",
}: {
  /** Soft shadow on dark surfaces for contrast — never a white plate. */
  onDark?: boolean;
  className?: string;
  variant?: "default" | "compact" | "footer";
}) {
  const heightClass =
    variant === "compact"
      ? "h-9 sm:h-11"
      : variant === "footer"
        ? "h-11 sm:h-14 md:h-[3.75rem]"
        : "h-9 sm:h-12 md:h-[3.75rem] lg:h-16";

  const widthClass =
    variant === "compact"
      ? "max-w-[11rem] sm:max-w-[14rem]"
      : variant === "footer"
        ? "max-w-[14rem] sm:max-w-[17rem] md:max-w-[19rem]"
        : "max-w-[11.5rem] sm:max-w-[15rem] md:max-w-[18.5rem] lg:max-w-[21rem]";

  return (
    <span className={`inline-flex items-center leading-none ${className}`}>
      <img
        src="/logo.png?v=6"
        alt="RevEngine-IQ"
        width={509}
        height={234}
        decoding="async"
        className={`block ${heightClass} ${widthClass} w-auto max-h-full object-contain object-left select-none ${
          onDark ? "drop-shadow-[0_1px_10px_rgba(0,0,0,0.45)]" : ""
        }`}
      />
    </span>
  );
}

export function BrandLogoMark({ className = "" }: { className?: string }) {
  return (
    <img
      src="/logo-mark.png?v=4"
      alt=""
      aria-hidden
      width={40}
      height={49}
      className={`h-9 w-auto sm:h-10 object-contain ${className}`}
    />
  );
}
