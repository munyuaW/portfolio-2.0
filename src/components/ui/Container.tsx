import type { HTMLAttributes } from "react";

// CONTAINER SIZE
type ContainerSize = "default" | "wide";

// CONTAINER PROPS
interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize;
}

const sizes: Record<ContainerSize, string> = {
  default: "max-w-6xl",
  wide: "max-w-7xl",
};

function Container({
  children,
  size = "default",
  className = "",
  ...props
}: ContainerProps) {
  return (
    <div
      className={`w-full mx-auto px-5 sm:px-6 lg:px-8 ${sizes[size]} ${className}`}
      {...props}>
      {children}
    </div>
  );
}

export default Container;
