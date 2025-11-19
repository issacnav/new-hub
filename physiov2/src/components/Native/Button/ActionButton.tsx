import { ArrowRight } from "@/components/Icons/ArrowRight";
import { Paragraph } from "../Paragraph/Paragraph";
import { Button } from "./Button";
import { ButtonProps } from "./common";

export const ActionButton = (props: {
  extraClasses?: string[];
  href: string;
}) => {
  const { extraClasses = [], ...rest } = props;
  return (
    <Button
      type="link"
      variant="purple"
      href={props.href}
      extraClasses={[
        ...extraClasses,
        "flex",
        "group/button",
        "gap-2",
        "justify-between",
        "items-center",
        "!rounded-full",
      ]}
    >
      <Paragraph extraClasses={["text-white"]}>Get Started</Paragraph>
      <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-white transition-all group-hover/button:w-16">
        <ArrowRight />
      </div>
    </Button>
  );
};
