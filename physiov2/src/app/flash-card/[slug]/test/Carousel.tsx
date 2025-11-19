"use client";

import React, {
  useState,
  useEffect,
  useMemo,
  useRef,
  useCallback,
  startTransition,
} from "react";
import "./Carousel.scss"; // Assuming you have a separate CSS file for styling
import {
  findIndexOfIdInDeckStore,
  getNextCardFromDeckStore,
  getPreviousCardFromDeckStore,
} from "@/utils/deck";
import { UserDeck } from "@prisma/client";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  LoaderCircleIcon,
} from "lucide-react";
import { Button } from "@/components/Native/Button/Button";
import { FlippableCard } from "./Card";
import { markCardAsViewed } from "@/db/UserDeck";
import { HeadingThree } from "@/components/Native/Heading/HeadingThree";
import { cn } from "@/utils/className";
import { FullContent, FullNote } from "@/db/types";

interface SwipeEvent {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}

interface CarouselProps {
  initIndex: number;
  deck?: UserDeck;
  content?: FullContent;
  cards: FullNote[];
  order?: PrismaJson.UserDeckOrderStore;
  isSpacedRepetition?: boolean;
  emitFirstClick?: () => void;
  emitCardChange?: (cardId: string) => void;
}

const Carousel: React.FC<CarouselProps> = ({
  initIndex = 0,
  order = {},
  deck,
  cards,
  content,
  isSpacedRepetition = false,

  emitCardChange,
}) => {
  // const [currentIndex, setCurrentIndex] = useState(0);
  const [deckInUse, setDeckInUse] = useState(deck);
  const [cardsInUse, setCardsInUse] = useState(cards);
  const [currentCard, setCurrentCard] = useState(cards[initIndex]);
  const [orderStore, setOrderStore] = useState(order);
  // const [isFirstClick, setIsFirstClick] = useState(true);
  const [triggerStartAgain, setTriggerStartAgain] = useState<FullNote | null>(
    null,
  );
  // const [itemWidth, setItemWidth] = useState(800); // [px
  const [isNew, setIsNew] = useState(false);

  const carouselInner = useRef<HTMLDivElement>(null);
  const [lock, setLock] = useState(false);
  const synth = useRef<SpeechSynthesis | null>(null);

  const [isFlipped, setIsFlipped] = useState<string>("");
  const sound = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!sound.current) {
      sound.current = new Audio("/sounds/card-flip.mp3");
    }
  }, []);

  const handleFlip = useCallback(
    (e: MouseEvent | KeyboardEvent | TouchEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (synth.current) {
        synth.current.cancel();
      }
      setIsFlipped((prev) => (prev === currentCard.id ? "" : currentCard.id));
      if (sound.current) {
        sound.current.play();
      }
    },
    [synth, currentCard],
  );

  const go = useCallback(async (deckId: string, id: string) => {
    await markCardAsViewed(deckId, id);
  }, []);

  const currentIndex = useMemo(() => {
    return findIndexOfIdInDeckStore(orderStore, currentCard.id) ?? 0;
  }, [currentCard, orderStore]);

  const isLast = useMemo(() => {
    return currentIndex === cardsInUse.length - 1;
  }, [cardsInUse.length, currentIndex]);

  const slideNext = useCallback(
    (
      event:
        | React.MouseEvent<HTMLButtonElement>
        | MouseEvent
        | TouchEvent
        | KeyboardEvent,
    ) => {
      if (synth.current) {
        synth.current.cancel();
      }
      if (lock) return;
      event.stopPropagation();
      const cardId = getNextCardFromDeckStore(orderStore, currentCard.id);
      if (cardId) {
        const card = cardsInUse.find((card) => card.id === cardId);
        if (card) {
          startTransition(() => {
            setLock(true);
            if (isLast) {
              setTriggerStartAgain(card);
            } else {
              setCurrentCard(card);
            }
            emitCardChange?.(cardId);
          });
        }
      }
    },
    [
      currentCard.id,
      isLast,
      orderStore,
      cardsInUse,
      lock,
      emitCardChange,
      // isFirstClick,
    ],
  );

  const slidePrev = useCallback(
    (
      event:
        | React.MouseEvent<HTMLButtonElement>
        | MouseEvent
        | TouchEvent
        | KeyboardEvent,
    ) => {
      if (synth.current) {
        synth.current.cancel();
      }
      if (lock) return;
      event.stopPropagation();
      const cardId = getPreviousCardFromDeckStore(orderStore, currentCard.id);
      if (cardId) {
        const card = cardsInUse.find((card) => card.id === cardId);
        if (card) {
          startTransition(() => {
            setLock(true);
            setCurrentCard(card);
            emitCardChange?.(cardId);
          });
        }
      }
    },
    [currentCard.id, orderStore, cardsInUse, lock, emitCardChange],
  );

  useEffect(() => {
    if (!synth.current) {
      synth.current = window.speechSynthesis;
    }

    return () => {
      synth.current?.cancel();
    };
  }, []);

  // useEffect(() => {
  //   let timeout: NodeJS.Timeout | null = null;
  //   if (lock) {
  //     timeout = setTimeout(() => {
  //       setLock(false);
  //     }, 300);
  //   }
  //   return () => {
  //     if (timeout) {
  //       clearTimeout(timeout);
  //     }
  //   };
  // }, [lock]);

  // useEffect(() => {
  //   if (deckInUse) {
  //     if (isNew) {
  //       setIsNew(false);
  //       return;
  //     } else {
  //       go(deckInUse.id, currentCard.id.toString());
  //     }
  //   }
  // }, [currentCard, deckInUse, isNew, go]);

  // useEffect(() => {
  //   if (content) {
  //     window.history.pushState(
  //       null,
  //       content.title,
  //       `/flash-card/${content.slug}/${currentCard!.id}`,
  //     );
  //   }
  // }, [currentCard, content]);

  const handleKeyEvent = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        slidePrev(event);
      }
      if (event.key === "ArrowRight") {
        slideNext(event);
      }
    },
    [slideNext, slidePrev],
  );

  useEffect(() => {
    if (document) {
      document.addEventListener("keydown", handleKeyEvent);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyEvent);
    };
  }, [handleKeyEvent]);

  const handleSwipe = useCallback(
    (e: TouchEvent | MouseEvent, swipeData: SwipeEvent): void => {
      const deltaX = swipeData.endX - swipeData.startX;
      const deltaY = swipeData.endY - swipeData.startY;
      const target = e.target as HTMLElement;
      if (
        target.innerHTML.includes("Get A Hint") ||
        target.innerHTML.includes("polygon ")
      ) {
        return;
      }
      if (Math.abs(deltaX) > Math.abs(deltaY)) {
        // Horizontal swipe
        if (Math.abs(deltaX) > 10) {
          if (deltaX > 0) {
            // Swiped right
            e.preventDefault();
            e.stopImmediatePropagation();
            e.stopPropagation();
            slidePrev(e);
            return;
          } else {
            // Swiped left
            e.preventDefault();
            e.stopImmediatePropagation();
            e.stopPropagation();
            slideNext(e);
            return;
          }
        }
      } else {
        // Vertical swipe
        // Handle vertical swipe if needed
      }
      handleFlip(e);
    },
    [slideNext, slidePrev, handleFlip],
  );

  useEffect(() => {
    let touchStartX: number;
    let touchStartY: number;
    let touchEndX: number;
    let touchEndY: number;

    const handleDragStart = (event: DragEvent) => {
      event.preventDefault();
      event.stopPropagation();
      touchStartX = event.clientX;
      touchStartY = event.clientY;
    };

    const handleMouseDown = (event: MouseEvent) => {
      event.preventDefault();
      event.stopPropagation();
      touchEndX = event.clientX;
      touchEndY = event.clientY;

      const swipeData: SwipeEvent = {
        startX: touchStartX,
        startY: touchStartY,
        endX: touchEndX,
        endY: touchEndY,
      };
      handleSwipe(event, swipeData);
    };
    const elem = document.getElementById("carousel");
    if (elem) {
      elem.addEventListener("dragstart", handleDragStart, { passive: false });
      elem.addEventListener("mouseup", handleMouseDown, { passive: false });

      return () => {
        elem.removeEventListener("dragstart", handleDragStart);
        elem.removeEventListener("mouseup", handleMouseDown);
      };
    }
  }, [handleSwipe]);

  const widthString = isSpacedRepetition
    ? "w-full md:w-[774px] xl:w-[1200px]"
    : "w-full md:w-[774px] lg:w-[911px]";
  const heightString = "h-fit md:h-[501px] lg:h-[570px]";

  return (
    <>
      <div
        className="carousel relative flex flex-col"
        id="carousel"
        draggable="true"
      >
        <div
          ref={carouselInner}
          className={`carousel-inner flex h-[570px] flex-row items-stretch ease-linear ${widthString} ${heightString}`}
          style={{ transform: `translateX(calc(100% * -${currentIndex}))` }}
        >
          {cardsInUse.map((card, i) => (
            <FlippableCard
              card={card}
              key={card.id}
              cardIndex={i}
              totalCards={cardsInUse.length}
              synth={synth}
              isFlipped={isFlipped === card.id}
            />
          ))}
        </div>
        <div
          className={cn(
            "drop-shadow-black-500 absolute bottom-0 left-1/2 flex h-0 w-0 -translate-x-1/2 flex-col items-center justify-center gap-6 rounded-2xl border-4 border-blue-100 bg-white p-8 px-8 py-6 text-center opacity-0 drop-shadow-2xl transition-all",
            {
              "opacity-1 bottom-1/2 h-fit w-fit translate-y-1/2":
                triggerStartAgain !== null,
            },
          )}
        >
          <HeadingThree>You have finished this deck</HeadingThree>
          <div className="flex w-full justify-center gap-4">
            <Button type="link" variant="purple" href="restart">
              Start Again
              {/* {loading ? <LoaderCircleIcon className="animate-spin" /> : null} */}
            </Button>
            <Button type="link" href="/flash-card" variant="purple-ghost">
              Find Another Deck
            </Button>
            <Button
              type="link"
              href={`/flash-card/${content?.slug ?? ""}`}
              variant="purple-ghost"
            >
              View Flash card Progress
            </Button>
          </div>
        </div>
      </div>
      <Button
        type="button"
        variant="purple"
        onClick={slidePrev}
        extraClasses={["absolute left-40 top-1/2 -translate-y-1/2 ml-16 z-50"]}
        disabled={lock}
      >
        {lock ? (
          <LoaderCircleIcon className="animate-spin !stroke-white !text-white" />
        ) : (
          <ChevronLeftIcon />
        )}
      </Button>
      <Button
        type="button"
        variant="purple"
        onClick={slideNext}
        extraClasses={["absolute right-40 top-1/2 -translate-y-1/2 mr-16 z-50"]}
        disabled={lock}
      >
        {lock ? (
          <LoaderCircleIcon className="animate-spin !stroke-white !text-white" />
        ) : (
          <ChevronRightIcon />
        )}
      </Button>
    </>
  );
};

export default Carousel;
