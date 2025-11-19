"use client";

import Lottie from "lottie-react";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import LoadingMascot from "@/components/lottie/Run.json";

export default function Loading() {
  return (
    <div className="h-available flex w-full flex-col items-center justify-center gap-4">
      {/* <Lottie animationData={LoadingMascot} loop={true} className="h-48 w-48" />
      <Paragraph textSize="text-lg" textColor="text-blue-300">
        LOADING...
      </Paragraph> */}
    </div>
  );
}
