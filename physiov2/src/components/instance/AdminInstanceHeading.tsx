import { Button } from "@/components/Native/Button/Button";
import { HeadingThree } from "@/components/Native/Heading/HeadingThree";

export const AdminInstanceHeading = ({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) => {
  return (
    <div className="flex items-center justify-between">
      <HeadingThree>{title}</HeadingThree>
      <div className="flex items-center justify-end gap-4">{children}</div>
    </div>
  );
};
