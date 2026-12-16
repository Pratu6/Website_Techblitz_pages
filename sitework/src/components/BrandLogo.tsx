interface BrandLogoProps {
  size?: number;
  showWordmark?: boolean;
}

export function BrandLogo({ size = 36, showWordmark = true }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <img
        src="/tsb-logo.svg"
        width={size}
        height={size}
        alt="TSB monogram"
        className="shrink-0"
      />

      {showWordmark && (
        <span className="font-display text-lg font-bold tracking-tight text-white">
          TechBlitz <span className="amdocs-gradient-text">Systems</span>
        </span>
      )}
    </span>
  );
}
