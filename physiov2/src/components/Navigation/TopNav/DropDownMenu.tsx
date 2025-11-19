"use client";

import { cn } from "@/utils/className";
import { useMemo, useState } from "react";

interface DropDownMenuProps {
  label: string;
  children: React.ReactNode;
}
const base = [
  "absolute",
  "bottom-100",
  "left-0",
  "w-96",
  "bg-white",
  "border",
  "border-black-300",
  "shadow-md",
  "rounded-md",
  "transition-opacity",
  "duration-300",
  "ease-in-out",
  "flex",
  "flex-row",
  "p-1",
  "gap-2",
];
const displayClass = ["opacity-100"];
const hiddenClass = ["opacity-0 pointer-events-none"];
export const DropDownMenu = ({ label, children }: DropDownMenuProps) => {
  const [stageOne, setStageOne] = useState(false);
  const [stageTwo, setStageTwo] = useState(false);
  const stageOneOn = () => {
    setStageOne(true);
  };
  const stageOneOff = () => {
    setStageOne(false);
  };
  const stageTwoOn = () => {
    if (stageOne) {
      setStageTwo(true);
    }
  };
  const stageTwoOff = () => {
    setStageTwo(false);
  };

  const menuDisplay = useMemo(() => {
    let should: boolean = false;
    if (stageOne || stageTwo) {
      should = true;
    }

    return should ? displayClass : hiddenClass;
  }, [stageOne, stageTwo]);

  return (
    <li className="relative">
      <p onMouseEnter={stageOneOn} onMouseLeave={stageOneOff}>
        {label}
      </p>
      <div
        onMouseEnter={stageTwoOn}
        onMouseLeave={stageTwoOff}
        className={cn(...base, ...menuDisplay)}
      >
        {children}
      </div>
    </li>
  );
};
