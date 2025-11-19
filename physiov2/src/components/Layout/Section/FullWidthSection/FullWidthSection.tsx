import { cn } from "@/utils/className";
import { ContainedWidthSection } from "../ContainedWidthSection/ContainedWidthSection";

export const FullWidthSection = ({
  children,
  extraClasses = [],
  style,
  isRoot = false,
}: {
  children: React.ReactNode;
  extraClasses?: string[];
  style?: React.CSSProperties;
  isRoot?: boolean;
}) => {
  return (
    <section
      className={cn(
        "mx-auto",
        "max-w-full",
        isRoot ? "h-available" : "py-4",
        ...extraClasses,
      )}
      style={style}
    >
      {/* <ContainedWidthSection extraClasses={[...extraClasses, "bg-transparent"]}> */}
      {children}
      {/* </ContainedWidthSection> */}
    </section>
  );
};
