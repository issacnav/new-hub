import { Card, CardType } from "@prisma/client";
import { findCards, findReviews } from "@/db/Flashcard";
import { FullNote } from "@/db/types";
import db from "@/db";
export interface DueToday {
  new: (Card & {note:FullNote})[]; 
  learn: (Card & {note:FullNote})[];
  review: (Card & {note:FullNote})[];
}

function dayStartAndEnd(date: Date): { startDate: Date; endDate: Date } {
  const startDate = date;
  startDate.setHours(0, 0, 0, 0);
  const endDate = new Date(startDate);
  endDate.setDate(endDate.getDate() + 1);

  return { startDate, endDate };
}

export async function dueToday(
  userId: string,
  newLimit: number,
  reviewLimit: number,
  now?: Date,
): Promise<DueToday> {
  if (!now) {
    now = new Date();
  }
  const { startDate, endDate } = dayStartAndEnd(now);

  const learnCards = await db.card.findMany({
    where: {
      AND: [
        { userId },
        {
          due: {
            gte: startDate,
            lt: endDate,
          },
        },
        {
          OR: [{ type: CardType.LEARNING }, { type: CardType.RELEARNING }],
        },
      ],
    },
    include: {
      note: {
        include: {
          questionImage: true,
          answerImage: true
        }
      }
    },
    take: reviewLimit,
  });
  const reviewCards = await db.card.findMany({
    where: {
      AND: [
        { userId },
        {
          due: {
            gte: startDate,
            lt: endDate,
          },
        },
        { type: CardType.REVIEW },
      ],
    },
    include: {
      note: {
        include: {
          questionImage: true,
          answerImage: true
        }
      }
    },
    take: reviewLimit - learnCards.length,
  });
  const newCards = await db.card.findMany({
    where: {
      type: CardType.NEW,
    },
    include: {
      note: {
        include: {
          questionImage: true,
          answerImage: true
        }
      }
    },
    take: newLimit,
  });

  return { new: newCards, learn: learnCards, review: reviewCards };
}

interface StudiedToday {
  count: number;
  time: number;
}

export async function studiedToday(userId: string,now?: Date): Promise<StudiedToday> {
  if (!now) {
    now = new Date();
  }
  const { startDate, endDate } = dayStartAndEnd(now);

  const reviews = await findReviews({
    where: {
      userId,
      id: {
        gte: startDate,
        lt: endDate,
      },
    },
  });

  const cards = new Set();
  let time = 0.0;
  for (const review of reviews) {
    cards.add(review.cardId);
    time += review.time;
  }

  return { count: cards.size, time: time };
}
