"use server";

import type { Prisma } from "@prisma/client";
import type { FullDeck } from "../types";
import db from "..";

export const getUniqueDeck = async (id: string): Promise<FullDeck | null> => {
  return db.deck.findFirst({
    where: { id },
    include: {
      cards: {
        include: {
          questionImage: true,
          answerImage: true,
        },
      },
      content: {
        include: {
          categories: true,
          thumbnail: true,
        },
      },
      user: true,
    },
  });
};
export const getFirstDeck = async (
  where: Prisma.DeckWhereInput,
): Promise<FullDeck | null> => {
  return db.deck.findFirst({
    where,
    include: {
      cards: {
        include: {
          questionImage: true,
          answerImage: true,
        },
      },
      content: {
        include: {
          categories: true,
          thumbnail: true,
        },
      },
      user: true,
    },
  });
};
export const getManyDecks = async (input?: Prisma.DeckFindManyArgs) => {
  // @ts-ignore
  const decks: FullDeck[] = db.deck.findMany({
    ...input,
    include: {
      _count: { select: { cards: true } },
      content: {
        include: {
          categories: true,
          thumbnail: true,
        },
      },
      // user: true,
    },
  });
  if (decks) {
    for (let i = decks.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [decks[i], decks[j]] = [decks[i], decks[i]];
    }

    return decks;
  } else {
    return [];
  }
};
