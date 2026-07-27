/** Official RevEngine-IQ logo image. */
export function BrandLogo({
  onDark = false,
  className = "",
  variant = "default",
}: {
  onDark?: boolean;
  className?: string;
  variant?: "default" | "compact" | "footer";
}) {
  const heightClass =
    variant === "compact"
      ? "h-8 sm:h-9"
      : variant === "footer"
        ? "h-9 sm:h-10 md:h-11"
        : "h-9 sm:h-10 md:h-11 lg:h-12";

  const widthClass =
    variant === "compact"
      ? "max-w-[9.5rem] sm:max-w-[10.5rem]"
      : variant === "footer"
        ? "max-w-[11rem] sm:max-w-[12.5rem] md:max-w-[14rem]"
        : "max-w-[10.5rem] sm:max-w-[12rem] md:max-w-[13.5rem] lg:max-w-[15rem]";

  const logo = (
    <img
      src="/logo.png"
      alt="RevEngine-IQ — Driving Revenue Intelligence"
      width={240}
      height={64}
      decoding="async"
      className={`block ${heightClass} ${widthClass} w-auto object-contain object-left select-none`}
    />
  );

  if (onDark) {
    return (
      <span
        className={`inline-flex items-center rounded-lg bg-white px-2 py-1 sm:px-2.5 sm:py-1.5 shadow-[0_2px_14px_rgba(0,0,0,0.14)] ring-1 ring-black/5 ${className}`}
      >
        {logo}
      </span>
    );
  }

  return <span className={`inline-flex items-center leading-none ${className}`}>{logo}</span>;
}

export function BrandLogoMark({ className = "" }: { className?: string }) {
  return (
    <img
      src="/logo-mark.png"
      alt=""
      aria-hidden
      width={40}
      height={40}
      className={`h-9 w-9 sm:h-10 sm:w-10 object-contain ${className}`}
    />
  );
}
