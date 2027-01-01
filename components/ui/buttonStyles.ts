import { cn } from "@/lib/utils";

/**
 * The one button style for the whole site. Every CTA component (Button, PxCta,
 * CgCta, Hero, HeroSection, CTA, PxFinalCta) builds its classes here.
 */
export type ButtonVariant = "primary" | "secondary" | "inverse" | "inverse-outline" | "text";
export type ButtonSize = "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-brand text-white hover:bg-ink",
  secondary: "border-[1.5px] border-brand bg-white text-brand hover:bg-brand-soft",
  inverse: "bg-white text-brand hover:bg-brand-tint hover:text-ink",
  "inverse-outline": "border-[1.5px] border-white/60 text-white hover:bg-white/10",
  text: "text-brand underline decoration-[1.5px] underline-offset-[6px] hover:text-ink",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-[44px] px-5 text-[0.9375rem]",
  md: "min-h-[48px] px-6 text-base",
  lg: "min-h-[54px] px-7 text-[1.0625rem]",
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: { variant?: ButtonVariant; size?: ButtonSize; className?: string } = {}) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-lg text-center font-semibold leading-tight transition-colors sm:whitespace-nowrap",
    sizes[size],
    variants[variant],
    variant === "text" && "px-0",
    className
  );
}
