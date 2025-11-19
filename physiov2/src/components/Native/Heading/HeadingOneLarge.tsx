import { jakartaFont } from "@/fonts/jakarta";
import { cn } from "@/utils/className";

export const HeadingOneLarge = ({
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
        "text-5xl",
        "font-bold",
        ...extraClasses,
      )}
    >
      {children}
    </h1>
  );
};
