"use client";

import { Button } from "@/components/Native/Button/Button";
import { HeadingFive } from "@/components/Native/Heading/HeadingFive";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { getSRConfidence, markConfidence, markSRConfidence } from "@/db/UserDeck";
import { FullCard, FullNote } from "@/db/types";
import { UserDeck } from "@prisma/client";
import { FrownIcon, MehIcon, SmileIcon } from "lucide-react";
import { usePathname } from "next/navigation";
import { startTransition, useCallback, useEffect, useMemo, useState } from "react";



export const SRConfidenceBar = ({ card }: { card: FullNote }) => {
  const [loading, setLoading] = useState(false);
  const [startedAt, setStartedAt] = useState<Date>(new Date());

  const cardId = useMemo(() => {
    return card.id
  }, [card]);

  const [confidence, setConfidenceValue] = useState<0 | 1 | 2 | 3 | 4>(0);

  useEffect(() => {
    const getConfidence = async (id: string) => {
      const newConfidenceRating = await getSRConfidence(id);
      if (newConfidenceRating || newConfidenceRating === 0) {
        setConfidenceValue(newConfidenceRating);
      }
    }
    getConfidence(cardId);
    setStartedAt(new Date());
  }, [cardId])

  const doMarkConfidence = useCallback(async (confidence: 1 | 2 | 3 | 4) => {
    setLoading(true);
    const r = await markSRConfidence(cardId, confidence, new Date().getTime() - startedAt.getTime());
    startTransition(() => {
      if (r) {
        setConfidenceValue(confidence);
      }
      setLoading(false);
    })
  }, [cardId, startedAt]);

  const handleKeyEvent = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "1") {
        doMarkConfidence(3)
      }
      if (event.key === "2") {
        doMarkConfidence(2)
      }
      if (event.key === "3") {
        doMarkConfidence(1)
      }
    },
    [doMarkConfidence],
  );

  useEffect(() => {
    if (document) {
      document.addEventListener('keydown', handleKeyEvent);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyEvent);
    }
  }, [handleKeyEvent])

  return (
    <div className="h-fit w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      <Button
        type="button"
        variant="red-ghost"
        wide
        extraClasses={["flex flex-col gap-2.5 items-center group/red", confidence === 4 ? "!text-white !bg-red-500" : ""]}
        disabled={loading}
        onClick={() => doMarkConfidence(4)}
      >
        <div className="flex justify-between items-center w-full">
          <Paragraph extraClasses={["text-red-500 group-hover/red:text-white font-medium", confidence === 4 ? "!text-white" : ""]}>
            Very Hard
          </Paragraph>
          <Paragraph extraClasses={["flex justify-center items-center h-[39px] w-[39px] rounded-full ring ring-red-500 p-1 text-red-500  group-hover/red:text-white"]}>
            1
          </Paragraph>
        </div>
        <div className="w-full">
          <HeadingFive extraClasses={["text-black-900/50 w-full text-left"]}>Show again in</HeadingFive>
          <HeadingFive extraClasses={["text-black-900 w-full text-left"]}>59 Seconds</HeadingFive>

        </div>
      </Button>
      <Button
        type="button"
        variant="orange-ghost"
        wide
        extraClasses={["flex flex-col gap-2.5 items-center group/orange", confidence === 3 ? "!text-white !bg-orange" : ""]}
        disabled={loading}
        onClick={() => doMarkConfidence(3)}
      >
        <div className="flex justify-between items-center w-full">
          <Paragraph extraClasses={["text-orange group-hover/orange:text-white", confidence === 3 ? "!text-white" : ""]}>
            Hard
          </Paragraph>

          <Paragraph extraClasses={["flex justify-center items-center h-[39px] w-[39px] rounded-full ring ring-orange p-1  text-orange  group-hover/orange:text-white"]}>
            2
          </Paragraph>
        </div>
        <div className="w-full">
          <HeadingFive extraClasses={["text-black-900/50 w-full text-left"]}>Show again in</HeadingFive>
          <HeadingFive extraClasses={["text-black-900 w-full text-left"]}>15 Minutes</HeadingFive>

        </div>
      </Button>
      <Button
        type="button"
        variant="yellow-ghost"
        wide
        extraClasses={["flex flex-col gap-2.5 items-center group/yellow", confidence === 2 ? "!text-white !bg-yellow-500" : ""]}
        disabled={loading}
        onClick={() => doMarkConfidence(2)}
      >
        <div className="flex justify-between items-center w-full">
          <Paragraph extraClasses={["text-yellow-500 group-hover/yellow:text-white", confidence === 2 ? "!text-white" : ""]}>
            Medium
          </Paragraph>

          <Paragraph extraClasses={["flex justify-center items-center h-[39px] w-[39px] rounded-full ring ring-yellow-500 p-1  text-yellow-500  group-hover/yellow:text-white"]}>
            3
          </Paragraph>
        </div>
        <div className="w-full">
          <HeadingFive extraClasses={["text-black-900/50 w-full text-left"]}>Show again in</HeadingFive>
          <HeadingFive extraClasses={["text-black-900 w-full text-left"]}>1 Day</HeadingFive>

        </div>
      </Button>
      <Button
        type="button"
        variant="green-ghost"
        wide
        extraClasses={["flex flex-col gap-2.5 items-center group/green", confidence === 1 ? "!text-white !bg-green-500" : ""]}
        disabled={loading}
        onClick={() => doMarkConfidence(1)}
      >
        <div className="flex justify-between items-center w-full">
          <Paragraph extraClasses={["text-green-500 group-hover/green:text-white", confidence === 1 ? "!text-white" : ""]}>
            Easy
          </Paragraph>

          <Paragraph extraClasses={["flex justify-center items-center h-[39px] w-[39px] rounded-full ring ring-green-500 p-1  text-green-500  group-hover/green:text-white"]}>
            4
          </Paragraph>
        </div>
        <div className="w-full">
          <HeadingFive extraClasses={["text-black-900/50 w-full text-left"]}>Show again in</HeadingFive>
          <HeadingFive extraClasses={["text-black-900 w-full text-left"]}>3 Days</HeadingFive>

        </div>
      </Button>
    </div>
  );
};
