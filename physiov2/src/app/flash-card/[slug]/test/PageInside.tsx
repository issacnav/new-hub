"use client";

// import './inside.scss';
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  FilesIcon,
  FrownIcon,
  HistoryIcon,
  MehIcon,
  MenuIcon,
  RefreshCwIcon,
  SettingsIcon,
  ShareIcon,
  SmileIcon,
  StarIcon,
  Volume2Icon,
} from "lucide-react";
import { Button } from "@/components/Native/Button/Button";
import {
  findIndexOfIdInDeckStore,
  getCardFromDeckById,
  getNextCardFromDeckStore,
  getPreviousCardFromDeckStore,
} from "@/utils/deck";
import { Content, Deck, Note } from "@prisma/client";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { FlashCardInside } from "@/components/Models/Deck/FlashCardInstance";
import { FlashCardAllCardsAccordian } from "@/components/Models/Deck/FlashCardAllCardsAccordian";
import { RatingBar } from "@/components/Common/RatingBar";
import { FullWidthSection } from "@/components/Layout/Section/FullWidthSection/FullWidthSection";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { cn } from "@/utils/className";
import { PanInfo, motion, useMotionValue, useSpring } from "framer-motion";
import { Image as DBImage } from "@prisma/client";
import { FullNote } from "@/db/types";

const START_INDEX = 0;
const DRAG_THRESHOLD = 150;
const FALLBACK_WIDTH = 832;

export const PageInside = ({
  initialId,
  deck,
  cards,
  order,
}: {
  initialId: string;
  deck: Deck & { content: Content };
  cards: FullNote[];
  order: PrismaJson.UserDeckOrderStore;
}) => {
  const router = useRouter();
  const sliderContainerRef = useRef<HTMLDivElement | null>(null);
  const [leftAmount, setLeftAmount] = useState<number | undefined>(0);
  const [currentCard, setCurrentCard] = useState(
    getCardFromDeckById(cards, initialId)!,
  );

  const containerRef = useRef<HTMLUListElement>(null);
  const itemsRef = useRef<(HTMLLIElement | null)[]>([]);
  const [activeSlide, setActiveSlide] = useState(START_INDEX);
  const canScrollPrev = activeSlide > 0;
  const canScrollNext = activeSlide < cards.length - 1;
  const offsetX = useMotionValue(0);
  const animatedX = useSpring(offsetX, {
    damping: 20,
    stiffness: 150,
  });

  const [isDragging, setIsDragging] = useState(false);
  function handleDragSnap(
    _: MouseEvent,
    { offset: { x: dragOffset } }: PanInfo,
  ) {
    //reset drag state
    setIsDragging(false);
    containerRef.current?.removeAttribute("data-dragging");

    //stop drag animation (rest velocity)
    animatedX.stop();

    const currentOffset = offsetX.get();

    //snap back if not dragged far enough or if at the start/end of the list
    if (
      Math.abs(dragOffset) < DRAG_THRESHOLD ||
      (!canScrollPrev && dragOffset > 0) ||
      (!canScrollNext && dragOffset < 0)
    ) {
      animatedX.set(currentOffset);
      return;
    }

    let offsetWidth = 0;
    /*
      - start searching from currently active slide in the direction of the drag
      - check if the drag offset is greater than the width of the current item
      - if it is, add/subtract the width of the next/prev item to the offsetWidth
      - if it isn't, snap to the next/prev item
    */
    for (
      let i = activeSlide;
      dragOffset > 0 ? i >= 0 : i < itemsRef.current.length;
      dragOffset > 0 ? i-- : i++
    ) {
      const item = itemsRef.current[i];
      if (item === null) continue;
      const itemOffset = item.offsetWidth;

      const prevItemWidth =
        itemsRef.current[i - 1]?.offsetWidth ?? FALLBACK_WIDTH;
      const nextItemWidth =
        itemsRef.current[i + 1]?.offsetWidth ?? FALLBACK_WIDTH;

      if (
        (dragOffset > 0 && //dragging left
          dragOffset > offsetWidth + itemOffset && //dragged past item
          i > 1) || //not the first/second item
        (dragOffset < 0 && //dragging right
          dragOffset < offsetWidth + -itemOffset && //dragged past item
          i < itemsRef.current.length - 2) //not the last/second to last item
      ) {
        dragOffset > 0
          ? (offsetWidth += prevItemWidth)
          : (offsetWidth -= nextItemWidth);
        continue;
      }

      if (dragOffset > 0) {
        //prev
        offsetX.set(currentOffset + offsetWidth + prevItemWidth);
        setActiveSlide(i - 1);
      } else {
        //next
        offsetX.set(currentOffset + offsetWidth - nextItemWidth);
        setActiveSlide(i + 1);
      }
      break;
    }
  }

  function scrollPrev() {
    //prevent scrolling past first item
    if (!canScrollPrev) return;

    const nextWidth = itemsRef.current
      .at(activeSlide - 1)
      ?.getBoundingClientRect().width;
    if (nextWidth === undefined) return;
    offsetX.set(offsetX.get() + nextWidth);

    setActiveSlide((prev) => prev - 1);
  }
  function scrollNext() {
    // prevent scrolling past last item
    if (!canScrollNext) return;

    const nextWidth = itemsRef.current
      .at(activeSlide + 1)
      ?.getBoundingClientRect().width;
    if (nextWidth === undefined) return;
    offsetX.set(offsetX.get() - nextWidth);

    setActiveSlide((prev) => prev + 1);
  }

  useEffect(() => {
    setLeftAmount(
      sliderContainerRef.current ? sliderContainerRef.current.offsetWidth : 0,
    );
  }, [sliderContainerRef]);

  useEffect(() => {
    window.history.pushState(
      null,
      deck.content.title,
      `/flash-card/${deck.content.slug}/${currentCard.id}`,
    );
    // router.replace(`/flash-card/${deck.content.slug}/${currentCard.id}`)
  }, [currentCard, deck.content.slug, deck.content.title, router]);

  const setCard = (cardId?: string | null) => {
    if (cardId) {
      setCurrentCard(getCardFromDeckById(cards, cardId)!);
    }
  };

  const nextCard = () => {
    const card = getNextCardFromDeckStore(order, currentCard.id);
    router.push(`/flash-card/${deck.content.slug}/${card}`);
    // setCard(card);
  };

  const prevCard = () => {
    const card = getPreviousCardFromDeckStore(order, currentCard.id);
    // setCard(card);
    router.push(`/flash-card/${deck.content.slug}/${card}`);
  };

  const left = useMemo(() => {
    return findIndexOfIdInDeckStore(order, currentCard.id);
  }, [currentCard.id, order]);

  const style = useMemo(
    () => ({
      transform: `translateX(calc(-${leftAmount}px * ${left ?? 0}))`,
      minWidth: `${leftAmount}px`,
    }),
    // () => (undefined),
    [left, leftAmount],
  );

  const minWidthStyle = useMemo(
    () => ({ minWidth: `${leftAmount}px` }),
    // () => (undefined),
    [leftAmount],
  );
  const maxWidthStyle = useMemo(
    () => ({ maxWidth: `${leftAmount}px` }),
    // () => (undefined),
    [leftAmount],
  );

  const AllCardsInstance = (
    <FlashCardAllCardsAccordian cards={cards} order={order} />
  );

  return (
    <div className="relative flex flex-row flex-nowrap overflow-x-hidden">
      <Button
        type="button"
        onClick={prevCard}
        disabled={!canScrollPrev}
        variant="purple"
        extraClasses={["fixed z-50 top-1/2 left-20 -translate-x-1/2"]}
      >
        <ChevronLeftIcon />
      </Button>
      <Button
        type="button"
        onClick={nextCard}
        disabled={!canScrollNext}
        variant="purple"
        extraClasses={["fixed z-50 top-1/2 right-20 -translate-x-1/2"]}
      >
        <ChevronRightIcon />
      </Button>
      <FullWidthSection
        extraClasses={["min-w-full flex flex-row justify-center"]}
      >
        <div className="flex w-fit min-w-[100vw] max-w-[832px] flex-col gap-6 p-4 sm:min-w-[80vw] md:min-w-[60vw]">
          <div className="flex w-full flex-col gap-1">
            <Paragraph>Studied by 24 people</Paragraph>
            <RatingBar rating={4.5} />
          </div>

          {/* <div ref={sliderContainerRef} className="relative gap-4 flex flex-row w-full transition-transform duration-700" style={style}> */}
          <div className="relative overflow-hidden">
            <motion.ul
              ref={containerRef}
              className="flex cursor-none items-start sm:min-w-[80vw] md:min-w-[60vw]"
              style={{
                x: animatedX,
              }}
              drag="x"
              dragConstraints={{
                left: -(FALLBACK_WIDTH * (cards.length - 1)),
                right: FALLBACK_WIDTH,
              }}
              onDragStart={() => {
                containerRef.current?.setAttribute("data-dragging", "true");
                setIsDragging(true);
              }}
              onDragEnd={handleDragSnap}
            >
              {/* {cards.map((card, i) => {
                const active = i === activeSlide;
                return (
                  <FlashCardInside
                    key={i}
                    card={card}
                    pageNumber={i + 1}
                    totalPages={cards.length}
                    // minWidthStyle={minWidthStyle}
                    // style={style}
                    // @ts-ignore
                    ref={(el: HTMLLIElement) => (itemsRef.current[i] = el)}
                    className={cn(
                      "group relative shrink-0 select-none transition-opacity duration-300 sm:min-w-[80vw] md:min-w-[60vw]",
                    )}
                    style={{
                      flexBasis: active ? "100%" : "90%",
                    }}
                  />
                );
              })} */}
            </motion.ul>
          </div>
          <div className="mx-auto flex w-full flex-row flex-wrap items-center justify-between rounded-2xl border-4 border-blue-100 bg-white px-6 py-9">
            <Paragraph>Confidence Level</Paragraph>
            <div className="flex flex-row flex-nowrap gap-2">
              <Button
                type="button"
                variant="red-ghost"
                extraClasses={["flex flex-row gap-2.5 items-center group/red"]}
                onClick={() => {}}
              >
                <Paragraph extraClasses={["group-hover/red:text-white"]}>
                  Low
                </Paragraph>
                <FrownIcon className="h-6 w-6 text-red-500 group-hover/red:text-white" />
              </Button>
              <Button
                type="button"
                variant="yellow-ghost"
                extraClasses={[
                  "flex flex-row gap-2.5 items-center group/yellow",
                ]}
                onClick={() => {}}
              >
                <Paragraph extraClasses={["group-hover/yellow:text-white"]}>
                  Medium
                </Paragraph>
                <MehIcon className="h-6 w-6 text-yellow-500 group-hover/yellow:text-white" />
              </Button>
              <Button
                type="button"
                variant="green-ghost"
                extraClasses={[
                  "flex flex-row gap-2.5 items-center group/green",
                ]}
                onClick={() => {}}
              >
                <Paragraph extraClasses={["group-hover/green:text-white"]}>
                  High
                </Paragraph>
                <SmileIcon className="h-6 w-6 text-green-500 group-hover/green:text-white" />
              </Button>
            </div>
          </div>
          <div className="flex w-full flex-row items-center justify-between">
            <div className="flex flex-row items-center gap-5">
              <Button
                type="button"
                variant="purple-ghost"
                extraClasses={[
                  "flex flex-row gap-1 items-center group/history",
                ]}
                onClick={() => {}}
              >
                <HistoryIcon />
                <Paragraph
                  textSize="text-sm"
                  textColor="text-purple-500"
                  extraClasses={["group-hover/history:text-white"]}
                >
                  Spaced Repetition
                </Paragraph>
              </Button>
              <Button
                type="button"
                variant="purple-ghost"
                round={true}
                extraClasses={["!py-2 !px-2 mx-0"]}
                onClick={() => {}}
              >
                <RefreshCwIcon />
              </Button>
              <Button
                type="button"
                variant="purple-ghost"
                round={true}
                extraClasses={["!py-2 !px-2 mx-0"]}
                onClick={() => {}}
              >
                <SettingsIcon />
              </Button>
              <Button
                type="button"
                variant="purple-ghost"
                round={true}
                extraClasses={["!py-2 !px-2 mx-0"]}
                onClick={() => {}}
              >
                <FilesIcon />
              </Button>
            </div>
            <div className="flex flex-row items-center gap-5">
              <Button
                type="button"
                variant="purple-ghost"
                extraClasses={[
                  "flex flex-row gap-1 items-center group/history",
                ]}
                onClick={() => {}}
              >
                <ShareIcon />
                <Paragraph
                  textSize="text-sm"
                  textColor="text-purple-500"
                  extraClasses={["group-hover/history:text-white"]}
                >
                  Share
                </Paragraph>
              </Button>
              <Button
                type="button"
                variant="purple-ghost"
                round={true}
                extraClasses={["!py-2 !px-2 mx-0"]}
                onClick={() => {}}
              >
                <MenuIcon />
              </Button>
            </div>
          </div>
          {AllCardsInstance}
        </div>
      </FullWidthSection>
    </div>
  );
};
