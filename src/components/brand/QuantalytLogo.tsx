import Image from "next/image";

interface QuantalytLogoProps {
  variant?: "full" | "symbol";
  size?: "sm" | "md" | "lg";
  priority?: boolean;
  className?: string;
}

const fullSizes = {
  sm: { width: 118, height: 26, cls: "h-[24px] w-auto" },
  md: { width: 142, height: 32, cls: "h-[28px] sm:h-[31px] w-auto" },
  lg: { width: 176, height: 39, cls: "h-[36px] w-auto" },
} as const;

const symbolSizes = {
  sm: { width: 26, height: 26, cls: "h-[26px] w-[26px]" },
  md: { width: 32, height: 32, cls: "h-[32px] w-[32px]" },
  lg: { width: 44, height: 44, cls: "h-[44px] w-[44px]" },
} as const;

export function QuantalytLogo({
  variant = "full",
  size = "md",
  priority = false,
  className = "",
}: QuantalytLogoProps) {
  if (variant === "symbol") {
    const dim = symbolSizes[size];
    return (
      <Image
        src="/brand/quantalyt-q.png"
        alt="Quantalyt monogram logo"
        width={dim.width}
        height={dim.height}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className={`${dim.cls} select-none object-contain ${className}`}
      />
    );
  }

  const dim = fullSizes[size];
  return (
    <Image
      src="/brand/quantalyt-logo.png"
      alt="Quantalyt — AI Automation and Web Development Agency"
      width={dim.width}
      height={dim.height}
      priority={priority}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      className={`${dim.cls} select-none object-contain ${className}`}
    />
  );
}
