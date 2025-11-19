"use client";

import { useFormStatus } from "react-dom";
import { FormButtonProps } from "./common";
import { cn } from "@/utils/className";

export const FormButton = ({
  type,
  children,
  label,
  extraClasses = [],
}: FormButtonProps) => {
  const { pending } = useFormStatus();
  let inside = children || label;
  return (
    <button
      type={type}
      className={cn(
        "mx-auto",
        "max-w-screen-xl",
        { disabled: pending },
        ...extraClasses,
      )}
    >
      {inside}
    </button>
  );
};
