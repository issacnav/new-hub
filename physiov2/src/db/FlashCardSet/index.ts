"use server";
import db from "@/db";
import { Prisma } from "@prisma/client";

const flashCardSetInclude: Prisma.DeckInclude = {
  cards: true,
  content: {
    include: {
      categories: {
        select: {
          name: true,
          id: true,
        },
      },
    },
  },
};
const fullFlashCardSet = Prisma.validator<Prisma.DeckDefaultArgs>()({
  include: flashCardSetInclude,
});
type FullFlashCardSet = Prisma.DeckGetPayload<typeof fullFlashCardSet>;
export const findFlashCardSetBySlug = async (slug: string) => {
  return db.deck.findFirst({
    where: { content: { slug } },
    include: flashCardSetInclude,
  }) as Promise<FullFlashCardSet | undefined>;
};
export const findAllFlashCardSets = async (input: Prisma.DeckFindManyArgs) => {
  return db.deck.findMany({
    ...input,
    include: flashCardSetInclude,
  }) as Promise<FullFlashCardSet[]>;
};

export const findAllFlashCardSetCount = async (
  input: Prisma.DeckFindManyArgs,
) => {
  return db.deck.count({ where: input.where });
};
