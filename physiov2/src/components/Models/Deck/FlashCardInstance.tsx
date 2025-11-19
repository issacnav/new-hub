import { FullWidthSection } from "@/components/Layout/Section/FullWidthSection/FullWidthSection";
import { Button } from "@/components/Native/Button/Button";
import { HeadingFive } from "@/components/Native/Heading/HeadingFive";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { Note, Image as DBImage } from "@prisma/client";
import {
  Volume2Icon,
  StarIcon,
  FrownIcon,
  HistoryIcon,
  RefreshCwIcon,
  SettingsIcon,
  FilesIcon,
  ShareIcon,
  MenuIcon,
  SmileIcon,
  MehIcon,
} from "lucide-react";
import Image from "next/image";
import { FlashCardPageNumber } from "./FlashCardPageNumber";
import { RatingBar } from "@/components/Common/RatingBar";
import { useState } from "react";
import React from "react";
import { cn } from "@/utils/className";
import { VariantProps } from "class-variance-authority";
import { motion } from "framer-motion";
import { FullNote } from "@/db/types";

type FlashCardInstanceProps = {
  card: FullNote;
  pageNumber: number;
  totalPages: number;
  style?: {
    transform?: string;
    flexBasis?: string;
  };
  minWidthStyle?: {
    minWidth: string;
  };
  children?: React.ReactNode;
};

const FlashCardInside = React.forwardRef<
  HTMLLIElement,
  React.HTMLAttributes<HTMLLIElement> & FlashCardInstanceProps
>(
  (
    { card, pageNumber, totalPages, style, minWidthStyle, children, className },
    ref,
  ) => {
    const [isFlipped, setIsFlipped] = useState(false);

    const handleFlip = () => {
      setIsFlipped((prev) => !prev);
    };

    const combinedStyle = {
      ...style,
      // ...minWidthStyle
    };

    return (
      <motion.li
        layout
        transition={{
          ease: "easeInOut",
          duration: 0.4,
        }}
        className={cn(
          "perspective m-width[832px] h-[700px] min-h-[700px] w-full",
          className,
        )}
        style={combinedStyle}
        ref={ref}
      >
        {/* .flip-card-inner */}
        <div
          className={`preserve-3d relative h-full transition-transform duration-700 ${isFlipped ? "flipped" : ""}`}
        >
          {/* .flip-card-front */}
          <div className="hide-back absolute h-full w-full">
            <div className="relative flex min-h-[700px] w-full flex-col items-center justify-start gap-2.5 rounded-2xl border-4 border-blue-100 bg-white px-6 py-9">
              {card.questionImage ? (
                <div className="relative aspect-[755/381] h-auto w-full overflow-hidden rounded-lg bg-blue-100">
                  <Image
                    src={card.questionImage.url}
                    layout="fill"
                    className="absolute bottom-0 left-0 right-0 object-contain"
                    alt={`Image for card: ${card.question.slice(0, 10)} question`}
                  />
                </div>
              ) : null}
              <FlashCardPageNumber
                pageNumber={pageNumber}
                totalPages={totalPages}
              />
              <div className="flex h-full w-full grow items-center justify-center">
                <HeadingFive extraClasses={["text-center"]}>
                  {card.question}
                </HeadingFive>
              </div>
              <div className="absolute left-12 right-12 top-12 flex flex-row items-center justify-between">
                <div className="flex flex-row items-center gap-1">
                  <Button
                    type="button"
                    variant="purple-ghost"
                    round={true}
                    extraClasses={["!py-2 !px-2"]}
                    onClick={() => {}}
                  >
                    <Volume2Icon />
                  </Button>
                  <Button
                    type="button"
                    variant="purple-ghost"
                    onClick={handleFlip}
                  >
                    <Paragraph
                      textSize="text-sm"
                      textColor="text-purple-500"
                      extraClasses={["group-hover/button:text-white"]}
                    >
                      Get A Hint
                    </Paragraph>
                  </Button>
                </div>
                <Button
                  type="button"
                  variant="purple-ghost"
                  round={true}
                  extraClasses={["!py-2 !px-2 mx-0"]}
                  onClick={() => {}}
                >
                  <StarIcon />
                </Button>
              </div>
            </div>
          </div>
          {/* .flip-card-back */}
          <div className="hide-back flipped absolute h-full w-full">
            <div className="relative flex min-h-[700px] w-full flex-col items-center justify-start gap-2.5 rounded-2xl border-4 border-blue-100 bg-white px-6 py-9">
              {card.answerImage ? (
                <div className="relative aspect-[755/381] h-auto w-full overflow-hidden rounded-lg bg-blue-100">
                  <Image
                    src={card.answerImage.url}
                    layout="fill"
                    className="absolute bottom-0 left-0 right-0 object-contain"
                    alt={`Image for card: ${card.question.slice(0, 10)} question`}
                  />
                </div>
              ) : null}
              <FlashCardPageNumber
                pageNumber={pageNumber}
                totalPages={totalPages}
              />
              <HeadingFive extraClasses={["text-center"]}>
                {card.answer}
              </HeadingFive>
              <div className="absolute left-12 right-12 top-12 flex flex-row items-center justify-between">
                <div className="flex flex-row items-center gap-1">
                  <Button
                    type="button"
                    variant="purple-ghost"
                    round={true}
                    extraClasses={["!py-2 !px-2"]}
                    onClick={() => {}}
                  >
                    <Volume2Icon />
                  </Button>
                  <Button
                    type="button"
                    variant="purple-ghost"
                    onClick={handleFlip}
                  >
                    <Paragraph
                      textSize="text-sm"
                      textColor="text-purple-500"
                      extraClasses={["group-hover/button:text-white"]}
                    >
                      Return
                    </Paragraph>
                  </Button>
                </div>
                <Button
                  type="button"
                  variant="purple-ghost"
                  round={true}
                  extraClasses={["!py-2 !px-2 mx-0"]}
                  onClick={() => {}}
                >
                  <StarIcon />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </motion.li>
    );
  },
);

FlashCardInside.displayName = "FlashCardInside";

export { FlashCardInside };
