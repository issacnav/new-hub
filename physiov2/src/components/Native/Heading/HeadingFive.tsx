import { jakartaFont } from "@/fonts/jakarta";
import { cn } from "@/utils/className";

export const HeadingFive = ({
  children,
  extraClasses = [],
}: {
  children: React.ReactNode;
  extraClasses?: string[];
}) => {
  return (
    <h5
      className={cn(
        jakartaFont.className,
        "text-lg",
        "font-bold",
        ...extraClasses,
      )}
    >
      {children}
    </h5>
  );
};
