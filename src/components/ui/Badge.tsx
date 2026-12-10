import type { HTMLAttributes } from "react";

type BadgeVariant = "primary" | "secondary" | "neutral";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variants: Record<BadgeVariant, string> = {
  primary: "bg-primary/10 text-primary",

  secondary: "bg-accent/10 text-accent",

  neutral: "bg-surface-raised text-muted",
};

function Badge({
  children,
  variant = "neutral",
  className = "",
  ...props
}: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${variants[variant]} ${className}`}
      {...props}>
      {children}
    </span>
  );
}

export default Badge;
