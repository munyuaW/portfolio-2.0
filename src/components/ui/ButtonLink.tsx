import type { AnchorHTMLAttributes } from "react";

type ButtonLinkVariant = "primary" | "secondary" | "ghost";

type ButtonLinkSize = "sm" | "md" | "lg";

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonLinkVariant;

  size?: ButtonLinkSize;

  href: string;
}

const variants: Record<ButtonLinkVariant, string> = {
  primary: "bg-primary text-primary-foreground hover:opacity-90",

  secondary:
    "border border-border bg-surface text-foreground hover:border-primary",

  ghost: "text-foreground hover:bg-surface-raised",
};

const sizes: Record<ButtonLinkSize, string> = {
  sm: "px-3 py-2 text-sm",

  md: "px-5 py-3 text-sm",

  lg: "px-7 py-4 text-base",
};

function ButtonLink({
  children,

  variant = "primary",

  size = "md",

  className = "",

  href,

  ...props
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${variants[variant]} ${sizes[size]} ${className}
      `}
      {...props}>
      {children}
    </a>
  );
}

export default ButtonLink;
