import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/className";

export const BUTTON_BASE = [
  "group/button",
  "px-4",
  "py-2",
  "w-max",
  "text-xs",
  "transition",
  "duration-300",
  "disabled:opacity-50",
  "disabled:cursor-not-allowed",
  "disabled:text-black-500",
  "whitespace-nowrap",
  "flex justify-center items-center gap-2",
];

export const buttonVariants = cva(cn(BUTTON_BASE), {
  variants: {
    variant: {
      default: "bg-white text-black-500 hover: bg-black-200",
      purple:
        "bg-purple-500 text-white disabled:bg-purple-300 hover:opacity-80",
      "purple-ghost":
        "bg-white hover:bg-purple-500 text-purple-500 hover:text-white border-2 border-purple-500 disabled:bg-purple-300",
      "red-ghost":
        "bg-white hover:bg-red-500 text-red-500 hover:text-white border-2 border-red-500 disabled:bg-red-300",
      "orange-ghost":
        "bg-white hover:bg-orange text-orange hover:text-white border-2 border-orange disabled:bg-orange/30",
      "green-ghost":
        "bg-white hover:bg-green-500 text-green-500 hover:text-white border-2 border-green-500 disabled:bg-green-300",
      "yellow-ghost":
        "bg-white hover:bg-yellow-500 text-yellow-500 hover:text-white border-2 border-yellow-500 disabled:bg-yellow-200 disabled:bg-opacity-30",
      "grey-ghost": "bg-transparent text-black-400 border-2 border-black-400",
      ghost: "bg-transparent text-black-400 border-2 border-transparent",
      "white-ghost":
        "bg-transparent text-black-500 border-2 border-black hover:border-purple-500 hover:bg-purple-500 hover:text-white",
      white:
        "bg-white text-black-500 border-2 border-transparent hover:bg-purple-500 hover:text-white hover:border-purple-500",
    },
    wide: {
      true: "w-full",
      false: "w-min",
    },
    round: {
      true: "rounded-full",
      false: "rounded-lg",
    },
  },
  defaultVariants: {
    variant: "default",
    wide: false,
    round: false,
  },
});

interface BaseButtonProps {
  type: "button" | "submit" | "reset" | "link";
  variant: VariantProps<typeof buttonVariants>["variant"];
  wide?: VariantProps<typeof buttonVariants>["wide"];
  round?: VariantProps<typeof buttonVariants>["round"];
  children?: React.ReactNode;
  label?: string;
  href?: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  extraClasses?: string[];
}

interface WithChildren extends BaseButtonProps {
  children: React.ReactNode;
  label?: never;
}

interface WithLabel extends BaseButtonProps {
  children?: never;
  label: string;
}

type ButtonChildProps = WithChildren | WithLabel;

interface FunctionButton extends BaseButtonProps {
  type: "button";
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
  href?: never;
}

interface LinkButton extends BaseButtonProps {
  type: "link";
  onClick?: never;
  href: string;
}

interface FormButton extends BaseButtonProps {
  type: "submit" | "reset";
  onClick?: never;
  href?: never;
}

export type FunctionButtonProps = FunctionButton & ButtonChildProps;
export type LinkButtonProps = LinkButton & ButtonChildProps;
export type FormButtonProps = FormButton & ButtonChildProps;
export type ButtonProps =
  | FunctionButtonProps
  | LinkButtonProps
  | FormButtonProps;
