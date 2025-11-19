"use client";

import React from "react";
import { Tooltip } from "react-tooltip";
import { Paragraph } from "../Native/Paragraph/Paragraph";
import "react-tooltip/dist/react-tooltip.css";
import { HeadingFive } from "../Native/Heading/HeadingFive";

interface TooltipProps {
  id: string;
  color: string;
  children: React.ReactNode;
}

const CustomizedTooltip = ({ id, color, children }: TooltipProps) => {
  return (
    <React.Fragment>
      <Tooltip
        id={id}
        style={{
          backgroundColor: color,
          borderRadius: "16px",
        }}
        opacity={"unset"}
        place="right"
        className="z-50"
      >
        <div className="flex flex-col gap-3 rounded-xl p-2">
          <Paragraph textColor="text-white" textSize="text-xs">
            Exercise Therapy
          </Paragraph>
          <Paragraph textColor="text-green-500" textSize="text-xs">
            Score
          </Paragraph>
          <HeadingFive>20 / 40</HeadingFive>
        </div>
      </Tooltip>
      {children}
    </React.Fragment>
  );
};

export default CustomizedTooltip;
