import type { ButtonHTMLAttributes } from "react";

// BUTTON TYPES
type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

// COMPONENT PROPS
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

// COMPONENT STYLES
const variants: Record<ButtonVariant, string> = {
  primary: "bg-primary text-primary-foreground hover:opacity-90",

  secondary:
    "border border-border bg-surface-raised text-foreground hover:border-primary",

  ghost: "text-foreground hover:bg-surface-raised",
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-3 py-2 text-sm",

  md: "px-5 py-3 text-sm",

  lg: "px-7 py-4 text-base",
};

function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-lg font-semibold transition-colors duration-200 focus-visible:otline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}>
      {children}
    </button>
  );
}

export default Button;
