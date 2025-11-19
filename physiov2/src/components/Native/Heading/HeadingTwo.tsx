import { jakartaFont } from "@/fonts/jakarta";
import { cn } from "@/utils/className";

export const HeadingTwo = ({
  children,
  extraClasses = [],
}: {
  children: React.ReactNode;
  extraClasses?: string[];
}) => {
  return (
    <h2
      className={cn(
        jakartaFont.className,
        "text-3xl",
        "font-bold",
        ...extraClasses,
      )}
    >
      {children}
    </h2>
  );
};
