import { jakartaFont } from "@/fonts/jakarta";
import { cn } from "@/utils/className";

export type ParagraphProps = {
  children: React.ReactNode;
  textSize?: "text-xs" | "text-sm" | "text-base" | "text-lg";
  textColor?:
    | "text-purple-500"
    | "text-purple-900"
    | "text-green-500"
    | "text-black-400"
    | "text-red-500"
    | "text-white"
    | "text-gray-200"
    | "text-black-100"
    | "text-black-200"
    | "text-black-500"
    | "text-black-700"
    | "text-black-900"
    | "text-blue-300";
  extraClasses?: string[];
};

export const Paragraph = ({
  children,
  textSize = "text-base",
  textColor = "text-black-400",
  extraClasses = [],
}: ParagraphProps) => {
  return (
    <p
      className={cn(
        jakartaFont.className,
        textSize,
        textColor,
        ...extraClasses,
      )}
    >
      {children}
    </p>
  );
};
