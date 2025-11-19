"use client";

import { cn } from "@/utils/className";
import { FunctionButtonProps } from "./common";

export const FunctionButton = ({
  type,
  children,
  label,
  onClick,
  disabled = false,
  extraClasses = [],
}: FunctionButtonProps) => {
  let inside = children || label;
  return (
    <button
      type={type}
      className={cn(
        "mx-auto",
        "max-w-screen-xl",
        { disabled: disabled },
        ...extraClasses,
      )}
      onClick={(e) => onClick(e)}
      disabled={disabled}
    >
      {inside}
    </button>
  );
};
