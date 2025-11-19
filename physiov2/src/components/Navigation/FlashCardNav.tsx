'use client'

import { XIcon } from "lucide-react";
import { LogoIcon } from "../Icons/LogoIcon";
import { HeadingFive } from "../Native/Heading/HeadingFive";
import Link from "next/link";

export const FlashCardNav = ({ title, returnPath = "/flash-card" }: { title: string, returnPath?: string }) => {
  const goBack = () => {
    window.history.back();
  };
  return (
    <div className="relative flex flex-row items-center justify-between bg-white px-6 py-4">
      <Link href="/">
        <LogoIcon />
      </Link>
      <HeadingFive
        extraClasses={[
          "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
        ]}
      >
        {title}
      </HeadingFive>
      <button type="button" onClick={goBack} title="Go Back">
        <XIcon className="font-thin" />
      </button>
    </div>
  );
};
