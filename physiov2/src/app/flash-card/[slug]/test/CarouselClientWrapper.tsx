"use client";

import { useCallback } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { Card } from "@prisma/client";
import Carousel from "./CarouselSimple";
import { markCardAsViewed } from "@/db/UserDeck";

const CarouselWrapper = ({
  deck,
  cardIndex,
}: {
  deck: { cards: Card[]; id: string };
  cardIndex: number;
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set(name, value);

      return params.toString();
    },
    [searchParams],
  );
  const updateQueryParams = (index: number) => {
    setTimeout(
      () =>
        router.push(
          pathname + "?" + createQueryString("card", (index + 1).toString()),
        ),
      1000,
    );
  };
  const onCardView = (card: Card, index: number) => {
    updateQueryParams(index);

    return null;
  };

  return (
    <Carousel
      initIndex={cardIndex}
      cards={deck.cards}
      emitCardChange={onCardView}
    />
  );
};

export default CarouselWrapper;
