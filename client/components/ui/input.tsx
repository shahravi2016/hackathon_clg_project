import React from "react";

import { cn } from "@/lib/utils";

type Props = React.InputHTMLAttributes<HTMLInputElement>;

export const Input: React.FC<Props> = ({ className = "", ...rest }) => {
  return (
    <input
      className={`w-full border rounded px-2 py-1 ${className}`}
      {...rest}
    />
  );
};

export default Input;
