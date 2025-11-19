import { FullNote } from "@/db/types";
import { Note } from "@prisma/client";

export const findIndexOfIdInDeckStore = (
  deckStore: PrismaJson.UserDeckOrderStore,
  cardId: string,
): number | null => {
  for (const [indexString, id] of Object.entries(deckStore)) {
    if (id === cardId) {
      return parseInt(indexString);
    }
  }
  return null;
};
export const getNextCardFromDeckStore = (
  deckStore: PrismaJson.UserDeckOrderStore,
  currentCardId: string,
): string | null => {
  const indexOfCurrentCard = findIndexOfIdInDeckStore(deckStore, currentCardId);
  if (indexOfCurrentCard === null) {
    return null;
  }

  if (indexOfCurrentCard === Object.keys(deckStore).length - 1) {
    return deckStore[0];
  } else {
    return deckStore[indexOfCurrentCard + 1];
  }
};

export const getPreviousCardFromDeckStore = (
  deckStore: PrismaJson.UserDeckOrderStore,
  currentCardId: string,
): string | null => {
  const indexOfCurrentCard = findIndexOfIdInDeckStore(deckStore, currentCardId);
  if (indexOfCurrentCard === null) {
    return null;
  }

  if (indexOfCurrentCard === 0) {
    return deckStore[Object.keys(deckStore).length - 1];
  } else {
    return deckStore[indexOfCurrentCard - 1];
  }
};

export const getCardFromDeckById = (cards: (Note | FullNote)[], cardId: string) => {
  return cards.find((card) => card.id === cardId);
};

type ScoreValues = "Easy" | "Medium" | "Hard" | "Very Hard"
const scoreMap: Record<number, ScoreValues> = {
  25: "Easy",
  50: "Medium",
  75: "Hard",
  90: "Very Hard",
}
export const calculateConfidence = (viewStore: PrismaJson.UserDeckViewStore): "N/A" | ScoreValues => {
  const {score, maxAvailable} = Object.entries(viewStore).reduce(
    (acc, [_, {confidence, viewedAt}]) => {
      if ( viewedAt) {
        acc.score += confidence;
        acc.maxAvailable += 4;
      }
      return acc;
    },
    {score: 0, maxAvailable: 0},
  );

  const percentage = (score / maxAvailable) * 100;
  // return item from scoreMap, lowest possible based on percentage
  for (const [key, value] of Object.entries(scoreMap)) {
    if (percentage < parseInt(key)) {
      return value;
    }
  }

  return "N/A"
}