import type { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLElement> {
  hover?: boolean;
}

function Card({
  children,
  hover = false,
  className = "",
  ...props
}: CardProps) {
  const hoverEffects =
    "transition-all duration-300 hover:-translate-y-1 hover:border-primary";

  return (
    <article
      className={`rounded-card bg-surface border border-border p-6 shadow-card ${hover ? hoverEffects : ""} ${className}`}
      {...props}>
      {children}
    </article>
  );
}

export default Card;
