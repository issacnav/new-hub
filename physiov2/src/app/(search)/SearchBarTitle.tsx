
import { Button } from "@/components/Native/Button/Button";
import { HeadingOne } from "@/components/Native/Heading/HeadingOne";
import { validateSession } from "@/db/User/actions";
import { cn } from "@/utils/className";

export const SearchBarTitle = async ({
  title,
  href = "",
}: {
  title: string;
  href?: string;
}) => {
  const user = await validateSession();
  const role = user?.role ?? "USER";
  const isAdmin = role === "ADMIN";

  return (
    <div
      className={cn({ "flex flex-row items-center justify-between": isAdmin })}
    >
      <HeadingOne>{title}</HeadingOne>
      {isAdmin && href.length > 0 ? (
        <Button
          type="link"
          wide={false}
          variant={"purple-ghost"}
          href={href}
          extraClasses={["w-min"]}
        >
          New
        </Button>
      ) : null}
    </div>
  );
};
