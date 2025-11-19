import { cn } from "@/utils/className";

export const ContainedWidthSection = ({
  children,
  extraClasses = [],
}: {
  children: React.ReactNode;
  extraClasses?: string[];
}) => {
  return (
    <section
      className={cn("mx-auto", "max-w-screen-xl", "p-4", ...extraClasses)}
    >
      {children}
    </section>
  );
};
