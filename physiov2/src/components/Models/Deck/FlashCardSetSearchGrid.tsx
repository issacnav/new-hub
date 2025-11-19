"use client";

import { ContainedWidthSection } from "@/components/Layout/Section/ContainedWidthSection/ContainedWidthSection";
import {
  FlashCardSetSearchCard,
  FlashCardSetSearchCardProps,
} from "./FlashCardSetSearchCard";
import { useQuery } from "@tanstack/react-query";
import { findAllDecks } from "@/db/Deck";
import { useCallback } from "react";
import { Prisma } from "@prisma/client";
import { addWhereToContentInput } from "@/utils/whereContent";
import { EmptyFlashCardSetSearchCard } from "./EmptyFlashCardSetSearchCard";
import prisma from "@/db";
import { FullDeck } from "@/db/types";
import { getManyDecks } from "@/db/actions/deck.actions";

export interface FlashCardSetSearchGridProps {
  items: FullDeck[];
  pageNumber: number;
  perPageNumber: number;
  query: string;
}

export const FlashCardSetSearchGrid = ({
  items,
  pageNumber,
  perPageNumber,
  query,
}: FlashCardSetSearchGridProps) => {
  const findAllFlashCardSetCB = useCallback(() => {
    const input: Prisma.DeckFindManyArgs = {
      take: perPageNumber,
      skip: (pageNumber - 1) * perPageNumber,
    };
    if (query && query.length > 0) {
      addWhereToContentInput(input, query);
    }

    return getManyDecks(input);
  }, [query, pageNumber, perPageNumber]);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["deck"],
    queryFn: () => findAllFlashCardSetCB(),
    // @ts-ignore
    initialData: items,
  });

  return (
    <ContainedWidthSection
      extraClasses={["grid", "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3", "gap-4", "px-0"]}
    >
      {isError ? (
        "Error..."
      ) : isLoading ? (
        <EmptyFlashCardSetSearchCard />
      ) : data && data.length > 0 ? (
        items.map((item, index) => (
          <FlashCardSetSearchCard key={index} item={item} />
        ))
      ) : (
        <EmptyFlashCardSetSearchCard />
      )}
    </ContainedWidthSection>
  );
};
