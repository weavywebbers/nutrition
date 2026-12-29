export function BrandLogo({
  variant = "dark",
  showWordmark = true,
  size = "md",
}: {
  variant?: "dark" | "light";
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const markColor = variant === "light" ? "#f8f3dd" : "#4a4632";
  const accentColor = "#da7756";
  const textColor = variant === "light" ? "text-canvas" : "text-ink";
  const iconSize = size === "sm" ? 26 : size === "lg" ? 36 : 30;
  const wordSize =
    size === "sm"
      ? "text-[1.45rem]"
      : size === "lg"
      ? "text-[2.15rem]"
      : "text-[1.65rem]";

  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Minimalist geometric 'A' arch forming a sprouting botanical vessel */}
        <path
          d="M18 4C11.2 10.6 7.5 18.2 7.5 24.4C7.5 28.8 11.4 32 18 32C24.6 32 28.5 28.8 28.5 24.4C28.5 18.2 24.8 10.6 18 4Z"
          fill={markColor}
        />
        {/* Clean inner negative-space stem/grain */}
        <path
          d="M18 11.5V27.5"
          stroke={variant === "light" ? "#4a4632" : "#f8f3dd"}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M18 18.5L23.2 14.2M18 22.8L12.8 18.5"
          stroke={variant === "light" ? "#4a4632" : "#f8f3dd"}
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        {/* Terracotta seed dot echoing Well's coral accent */}
        <circle cx="18" cy="10.2" r="2.2" fill={accentColor} />
      </svg>
      {showWordmark ? (
        <span
          className={`font-editorial ${wordSize} uppercase leading-none tracking-[-0.025em] ${textColor}`}
        >
          Arisa Nutrition
        </span>
      ) : null}
    </span>
  );
}
