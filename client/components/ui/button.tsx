import React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "outline" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
};

export const Button: React.FC<ButtonProps> = ({
  children,
  className = "",
  variant,
  size,
  ...rest
}) => {
  const base =
    "inline-flex items-center justify-center rounded transition-colors disabled:opacity-50"; // made w-full by default
  const variants: Record<string, string> = {
    outline: "border bg-transparent",
    secondary: "bg-gray-200 text-black",
    ghost: "bg-transparent",
  };
  const sizes: Record<string, string> = {
    sm: "px-2 py-1 text-sm",
    md: "px-3 py-2",
    lg: "px-4 py-2",
  };

  return (
    <button
      className={`${
        base
      } ${variants[variant || ""] || ""} ${sizes[size || "md"]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;
