import { Button } from "@/components/Native/Button/Button";
import { HeadingThree } from "@/components/Native/Heading/HeadingThree";
import { Variant } from "@/utils/admin";

type AdminSearchPageProps = {
  variant: Variant;
  children?: React.ReactNode;
};

const variantTitleMap: Record<Variant, string> = {
  quiz: "Quiz",
  blog: "Blog",
  "flash-card": "Flash Card",
  "rehab-protocol": "Rehab Protocols",
};

const variantHrefMap: Record<Variant, string> = {
  quiz: "/admin/quiz/create",
  blog: "/admin/blog/create",
  "flash-card": "/admin/flash-card/create",
  "rehab-protocol": "/admin/rehab-protocol/create",
};

export const AdminSearchPage = ({
  variant,
  children,
}: AdminSearchPageProps) => {
  return (
    <div className="flex h-full w-full flex-col gap-8">
      <div className="flex w-full items-center justify-between">
        <HeadingThree>All {variantTitleMap[variant]}</HeadingThree>
        <Button href={variantHrefMap[variant]} type="link" variant="purple">
          Create new
        </Button>
      </div>
      {children}
    </div>
  );
};
