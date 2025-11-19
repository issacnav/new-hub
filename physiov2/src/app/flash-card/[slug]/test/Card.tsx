"use client";
import { FlashCardPageNumber } from "@/components/Models/Deck/FlashCardPageNumber";
import { Button } from "@/components/Native/Button/Button";
import { HeadingFive } from "@/components/Native/Heading/HeadingFive";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { ResizableImage } from "@/db/Deck";
import { FullImage, FullNote } from "@/db/types";
import { cn } from "@/utils/className";
import { Image as DBImage, Note } from "@prisma/client";
import { Volume2Icon, StarIcon } from "lucide-react";
import {
  MouseEvent,
  MouseEventHandler,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

const CardSide = ({
  text,
  image,
  isBack = false,
  children,
  cardIndex,
  totalCards,
  handleFlip,
  className,
  synth,
}: {
  text: string;
  image?: FullImage | null;
  isBack?: boolean;
  children?: React.ReactNode;
  cardIndex: number;
  totalCards: number;
  handleFlip?: (e: MouseEvent) => void;
  className?: string;
  synth: React.MutableRefObject<SpeechSynthesis | null>;
}) => {
  const [showHint, setShowHint] = useState(false);

  const handleToggleHint = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setShowHint((prev) => !prev);
  };

  const handleHideHint = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setShowHint(false);
  };

  const handleSpeak = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (synth.current) {
      // console.log(synth.current.getVoices())
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.voice =
        synth.current.getVoices()[0] ?? synth.current.getVoices()[0];
      synth.current.speak(utterance);
    }
  };

  return (
    <div
      className={cn(
        `relative flex h-full w-full cursor-pointer select-none flex-col rounded-2xl border-4 border-blue-100  bg-white px-8 py-6 gap-8${isBack ? " flipped" : ""}`,
        className,
      )}
      id="card-button"
      onClick={handleFlip}
    >
      <div className="absolute left-6 right-6 top-4 flex flex-row items-center justify-between">
        <div className="flex flex-row items-center gap-1">
          <Button
            type="button"
            variant="purple-ghost"
            round={true}
            extraClasses={["!py-2 !px-2"]}
            onClick={(e) => handleSpeak(e)}
          >
            <Volume2Icon />
          </Button>
          <div className="relative">
            <Button
              type="button"
              variant="purple-ghost"
              onClick={(e) => {
                handleToggleHint(e);
              }}
            >
              <Paragraph
                textSize="text-sm"
                textColor="text-purple-500"
                extraClasses={["group-hover/button:text-white"]}
              >
                Get A Hint
              </Paragraph>
            </Button>
            <div
              className={cn(
                "absolute pt-4 transition-all hover:cursor-pointer",
                showHint ? "top-full" : "-top-96",
              )}
              onClick={(e) => {
                handleHideHint(e);
              }}
            >
              <Paragraph
                extraClasses={[
                  "hover:text-black-500 hover:bg-black-100 bg-white rounded-2xl shadow-lg border-2 border-blue-100 p-4",
                ]}
              >
                This Is A Hint
              </Paragraph>
            </div>
          </div>
        </div>
        <Button
          type="button"
          variant="purple-ghost"
          round={true}
          extraClasses={["!py-2 !px-2 mx-0"]}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
        >
          <StarIcon />
        </Button>
      </div>

      {/* <div className="relative aspect-[755/381] h-auto w-full rounded-lg bg-blue-100">
        {image ? (
          <Image src={image} layout="fill" className="object-contain" alt="" />
        ) : null}
        <div className="absolute left-6 right-6 top-4 flex flex-row items-center justify-between">
          <div className="flex flex-row items-center gap-1">
            <Button
              type="button"
              variant="purple-ghost"
              round={true}
              extraClasses={["!py-2 !px-2"]}
              onClick={() => { }}
            >
              <Volume2Icon />
            </Button>
            <Button type="button" variant="purple-ghost" onClick={() => { }}>
              <Paragraph
                textSize="text-sm"
                textColor="text-purple-500"
                extraClasses={["group-hover/button:text-white"]}
              >
                {isBack ? "Return" : "Get A Hint"}
              </Paragraph>
            </Button>
          </div>
          <Button
            type="button"
            variant="purple-ghost"
            round={true}
            extraClasses={["!py-2 !px-2 mx-0"]}
            onClick={() => { }}
          >
            <StarIcon />
          </Button>
        </div>
      </div> */}
      <div className="flex h-fit grow flex-col items-center justify-center gap-4">
        {children}
        <HeadingFive extraClasses={["text-center !font-normal"]}>
          {text}
        </HeadingFive>
      </div>
    </div>
  );
};

export const FlippableCard = ({
  card,
  cardIndex,
  totalCards,
  synth,
  isFlipped,
}: {
  card: FullNote;
  cardIndex: number;
  totalCards: number;
  synth: React.MutableRefObject<SpeechSynthesis | null>;
  isFlipped: boolean;
}) => {
  const pageCount = (
    <FlashCardPageNumber
      indexFromOne={false}
      pageNumber={cardIndex}
      totalPages={totalCards}
    />
  );

  return (
    <div
      key={card.id}
      className="carousel-item h-fill perspective flex w-full shrink-0 grow px-16"
    >
      <div
        className={`preserve-3d h-fill relative transition-transform duration-700 ${isFlipped ? " flipped" : ""}`}
      >
        <CardSide
          text={card.question}
          image={card.questionImage}
          cardIndex={cardIndex}
          totalCards={totalCards}
          className="hide-back absolute z-10"
          synth={synth}
        >
          {pageCount}
        </CardSide>
        <CardSide
          text={card.answer}
          image={card.answerImage}
          isBack={true}
          cardIndex={cardIndex}
          totalCards={totalCards}
          className="hide-back absolute z-10"
          synth={synth}
        >
          {pageCount}
        </CardSide>
        <CardSide
          text={card.answer}
          image={card.answerImage}
          cardIndex={cardIndex}
          totalCards={totalCards}
          className="z-0 opacity-0"
          synth={synth}
        >
          {pageCount}
        </CardSide>
      </div>
    </div>
  );
};
