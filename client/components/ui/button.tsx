import React from "react";
import { cn } from "@/lib/utils";

 type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "destructive" | "neo";
 type ButtonSize = "sm" | "md" | "lg" | "icon";

 type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
   variant?: ButtonVariant;
   size?: ButtonSize;
 };

 export const Button: React.FC<ButtonProps> = ({
   children,
   className = "",
   variant = "neo",
   size = "md",
   ...rest
 }) => {
   const base =
     "inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ring-offset-gray-900 disabled:opacity-50 disabled:pointer-events-none";

   const variants: Record<ButtonVariant, string> = {
     primary: "bg-indigo-600 hover:bg-indigo-700 text-white",
     secondary: "bg-gray-700 hover:bg-gray-600 text-gray-100",
     outline: "border border-gray-600 bg-transparent hover:bg-gray-700 text-gray-100",
     ghost: "hover:bg-gray-700 text-gray-100",
     destructive: "bg-red-600 hover:bg-red-700 text-white",
     neo: "bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-lg",
   };

   const sizes: Record<ButtonSize, string> = {
     sm: "h-8 px-3 text-sm",
     md: "h-10 px-4",
     lg: "h-11 px-6 text-base",
     icon: "h-10 w-10",
   };

   return (
     <button className={cn(base, variants[variant], sizes[size], className)} {...rest}>
       {children}
     </button>
   );
 };

 export default Button;
