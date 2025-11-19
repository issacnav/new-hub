import { jakartaFont } from "@/fonts/jakarta";
import { cn } from "@/utils/className";

export const HeadingOne = ({
  children,
  extraClasses = [],
}: {
  children: React.ReactNode;
  extraClasses?: string[];
}) => {
  return (
    <h1
      className={cn(
        jakartaFont.className,
        "text-4xl",
        "font-bold",
        ...extraClasses,
      )}
    >
      {children}
    </h1>
  );
};
