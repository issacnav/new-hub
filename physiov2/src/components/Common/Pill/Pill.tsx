import { cn } from "@/utils/className";
import { VariantProps, cva } from "class-variance-authority";

const pillBase = ["rounded-full", "text-xs", "font-semibold", "w-max"];

export const pillVariants = cva(cn(pillBase), {
  variants: {
    variant: {
      default: "border-2 rounded text-black-400 border-black-200",
      black: "border-2 rounded text-black-500 border-black-200",
    },
    size: {
      default: "px-4 py-2",
      small: "px-2 py-1",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

export interface PillProps {
  label: string;
  variant?: VariantProps<typeof pillVariants>["variant"];
  size?: VariantProps<typeof pillVariants>["size"];
  extraClasses?: string[];
}

export const Pill = ({
  label,
  variant = "default",
  size = "default",
  extraClasses = [],
}: PillProps) => {
  return (
    <span className={cn(pillVariants({ variant, size }), ...extraClasses)}>
      {label}
    </span>
  );
};
