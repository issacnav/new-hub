import Link from "next/link";
import { LinkButtonProps } from "./common";
import { cn } from "@/utils/className";

export const LinkButton = ({
  children,
  label,
  href,
  extraClasses = [],
}: LinkButtonProps) => {
  let inside = children || label;
  return (
    <Link href={href} className={cn(...extraClasses)}>
      {inside}
    </Link>
  );
};
