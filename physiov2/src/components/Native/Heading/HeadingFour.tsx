import { jakartaFont } from "@/fonts/jakarta";
import { cn } from "@/utils/className";

export const HeadingFour = ({
  children,
  extraClasses = [],
}: {
  children: React.ReactNode;
  extraClasses?: string[];
}) => {
  return (
    <h3
      className={cn(
        jakartaFont.className,
        "text-xl",
        "font-bold",
        ...extraClasses,
      )}
    >
      {children}
    </h3>
  );
};
