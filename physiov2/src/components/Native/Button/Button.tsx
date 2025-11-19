"use client";

import React from "react";
import { jakartaFont } from "@/fonts/jakarta";
import { FormButton } from "./FormButton";
import { FunctionButton } from "./FunctionButton";
import { LinkButton } from "./LinkButton";
import { BUTTON_BASE, ButtonProps, buttonVariants } from "./common";
import { cn } from "@/utils/className";

export const Button = (props: ButtonProps) => {
  const data = { ...props };
  const classes = cn(
    jakartaFont.className,
    data.extraClasses,
    buttonVariants({
      variant: data.variant,
      wide: data.wide,
      round: data.round,
    }),
  )
  data.extraClasses = [classes];
  switch (data.type) {
    case "button":
      return <FunctionButton {...data} />;
    case "link":
      return <LinkButton {...data} />;
    case "submit":
    case "reset":
      return <FormButton {...data} />;
  }
};
