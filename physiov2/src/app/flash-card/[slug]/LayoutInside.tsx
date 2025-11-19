"use client";

import { ContainedWidthSection } from "@/components/Layout/Section/ContainedWidthSection/ContainedWidthSection";
import { Deck, Note, Image as DBImage } from "@prisma/client";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { Button } from "@/components/Native/Button/Button";
import { SpeakerIcon } from "@/components/Icons/SpeakerIcon";
import { StarIcon } from "lucide-react";
import { HeadingFive } from "@/components/Native/Heading/HeadingFive";

interface LayoutInsideProps {
  cardSet: Deck & { cards: (Note & { questionImage: DBImage | null; answerImage: DBImage | null })[] };
}

interface DefaultFlashCardSettingsStore {
  startsWith: "front" | "back";
}

const defaultFlashCardSettings: DefaultFlashCardSettingsStore = {
  startsWith: "front",
};

export const FlashCardCountStatus = ({
  count,
  index,
}: {
  count: number;
  index: number;
}) => {
  return (
    <Paragraph
      textColor="text-black-400"
      textSize="text-xs"
      extraClasses={["text-opacity-50"]}
    >
      {index}/{count}
    </Paragraph>
  );
};

export const FlashCardInsideCard = ({
  text,
  image,
  children,
  isBack = false,
}: {
  text: string;
  image: DBImage;
  isBack?: boolean;
  children: React.ReactNode;
}) => {
  const blankClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
  };
  return (
    <div
      className={`absolute flex h-full w-full flex-col justify-between rounded-2xl border-4 border-black-200 bg-white p-6 transition-transform hide-back${isBack ? " flip-card-back" : ""}`}
    >
      <div className="relative aspect-[755/381] h-auto min-h-[381px] w-full overflow-hidden rounded-xl">
        <Image src={image.url} alt={text} fill={true} className="object-cover" />
        <div className="absolute left-4 right-4 top-4 flex flex-row items-center justify-between">
          <div className="flex flex-row items-center justify-start gap-4">
            <Button
              type="button"
              extraClasses={[
                "bg-white",
                "min-w-[44px]",
                "min-h-[44px]",
                "max-w-[44px]",
                "max-h-[44px]",
              ]}
              onClick={(e) => blankClick(e)}
              variant="purple-ghost"
              round={true}
            >
              <SpeakerIcon />
            </Button>
            <Button
              type="button"
              extraClasses={["bg-white", "min-h-[44px]", "max-h-[44px]"]}
              onClick={(e) => blankClick(e)}
              variant="purple-ghost"
            >
              Get A Hint
            </Button>
          </div>
          <div>
            <Button
              type="button"
              onClick={(e) => blankClick(e)}
              variant="purple-ghost"
              round={true}
              extraClasses={[
                "bg-white",
                "min-w-[44px]",
                "min-h-[44px]",
                "max-w-[44px]",
                "max-h-[44px]",
                "relative",
                "group/button-star",
              ]}
            >
              <StarIcon className="absolute left-1/2 top-1/2 h-[22px] w-[22px] -translate-x-1/2 -translate-y-1/2 group-hover/button-star:stroke-white" />
            </Button>
          </div>
        </div>
      </div>
      <div className="flex h-full flex-col items-center justify-evenly text-center">
        {children}
        <HeadingFive>{text}</HeadingFive>
      </div>
    </div>
  );
};

export const FlashCardFlipCard = ({
  flashCard,
  children,
  handleFlip,
  hasFlipped,
}: {
  flashCard: Note & { questionImage: DBImage | null; answerImage: DBImage | null };
  children: React.ReactNode;
  hasFlipped: boolean;
  handleFlip: () => void;
}) => {
  return (
    <div
      className={`perspective preserve-3d relative w-full max-w-screen-md transition-transform duration-500 h-[628px]${hasFlipped ? " flipped" : ""}`}
      onClick={handleFlip}
    >
      <FlashCardInsideCard
        text={flashCard.question}
        image={flashCard.questionImage!}
      >
        {children}
      </FlashCardInsideCard>
      <FlashCardInsideCard
        text={flashCard.answer}
        image={flashCard.answerImage!}
        isBack={true}
      >
        {children}
      </FlashCardInsideCard>
    </div>
  );
};

export const LayoutInside = ({ cardSet }: LayoutInsideProps) => {
  const { slug, id } = useParams<{ slug: string; id?: string }>();
  const router = useRouter();
  if (!id) {
    router.push(`/flash-card/${slug}`);
  }

  const foundCardIndex = cardSet.cards.findIndex((card) => card.id === id);
  // const [currentCardIndex, setCurrentCardIndex] = useState<number>(foundCardIndex)
  const [currentCard, setCurrentCard] = useState<Note & { questionImage: DBImage | null; answerImage: DBImage | null } | undefined>(
    cardSet.cards[foundCardIndex],
  );
  // const [previousCard, setPreviousCard] = useState<Note | undefined>(undefined)
  // const [nextCard, setNextCard] = useState<Note | undefined>(undefined)
  const [settings, setSettings] = useState(defaultFlashCardSettings);
  const [pageNumber, setPageNumbers] = useState(1);
  const [hasFlipped, setHasFlipped] = useState(false);
  const sideToShow = useMemo(() => {
    let intermediate: "front" | "back" = settings.startsWith;
    if (settings.startsWith === "front") {
      intermediate = "front";
    } else {
      intermediate = "back";
    }

    if (hasFlipped) {
      intermediate = intermediate === "front" ? "back" : "front";
    }

    return intermediate;
  }, [settings, hasFlipped]);

  const handleFlip = () => {
    // setHasFlipped(prev => !prev)
  };

  // useEffect(() => {
  //     const currentCard = cardSet.cards[currentCardIndex]
  //     setCurrentCard(currentCard)
  //     const previousCard = currentCardIndex > 0 ? cardSet.cards[currentCardIndex - 1] : cardSet.cards[cardSet.cards.length - 1]
  //     setPreviousCard(previousCard)
  //     const nextCard = currentCardIndex < cardSet.cards.length - 1 ? cardSet.cards[currentCardIndex + 1] : cardSet.cards[0]
  //     setNextCard(nextCard)
  // }, [currentCardIndex, cardSet.cards])

  // const nextSlide = () => {
  //     if (currentCardIndex < cardSet.cards.length - 1) {
  //         setCurrentCardIndex(prev => prev + 1)
  //     } else {
  //         setCurrentCardIndex(0)
  //     }
  // }

  // const prevSlide = () => {
  //     if (currentCardIndex > 0) {
  //         setCurrentCardIndex(prev => prev - 1)
  //     } else {
  //         setCurrentCardIndex(cardSet.cards.length - 1)
  //     }
  // }

  return (
    <ContainedWidthSection extraClasses={["flex", "flex-col", "items-center"]}>
      <div>
        {/* <Button type="button" onClick={() => prevSlide()} variant="purple-ghost">Previous</Button> */}
        {currentCard ? (
          <FlashCardFlipCard
            flashCard={currentCard}
            hasFlipped={hasFlipped}
            handleFlip={() => handleFlip()}
          >
            <FlashCardCountStatus
              count={cardSet.cards.length}
              index={pageNumber}
            />
          </FlashCardFlipCard>
        ) : null}
        {/* <Button type="button" onClick={() => nextSlide()} variant="purple-ghost">Next</Button> */}
      </div>
    </ContainedWidthSection>
  );
};
