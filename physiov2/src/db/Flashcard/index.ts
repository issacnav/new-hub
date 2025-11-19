"use server";
import {
  Card,
  CardType,
  CardRating,
  ReviewLog,
  Prisma,
  ContentType,
  HorizontalChoices,
  VerticalChoices,
} from "@prisma/client";
import db from "@/db";
import { newSpacedRepetitionSchema } from "./schema";
import { spSchemaSuccessToPrimitive } from "./utils";
import { redirect } from "next/navigation";
import { v4 } from "uuid";
import { revalidatePath } from "next/cache";
import prisma from "@/db";
import { validateSession } from "../User/actions";

export async function updateCard(card: Card) {
  if (isNaN(card.interval)) {
    card.interval = 0;
  }
  if (isNaN(card.stability)) {
    card.stability = 0;
  }
  await db.card.update({
    where: {
      id: card.id,
    },
    data: {
      type: card.type,
      due: card.due,
      interval: card.interval,
      reps: card.reps,
      lapses: card.lapses,
      stability: card.stability,
      difficulty: card.difficulty,
    },
  });
}

export async function createReviewLog(
  cardId: string,
  rating: CardRating,
  type: CardType,
  due: Date,
  stability: number,
  difficulty: number,
  elapsedDays: number,
  timeSpent: number,
  userId: string,
): Promise<ReviewLog> {
  return await db.reviewLog.create({
    data: {
      cardId: cardId,
      rating: rating,
      type: type,
      due: due,
      stability: stability,
      difficulty: difficulty,
      elapsed_days: elapsedDays,
      time: timeSpent,
      userId,
    },
  });
}

export async function lastReviewDateForCard(
  cardId: string,
): Promise<Date | null> {
  return (
    await db.reviewLog.aggregate({
      _max: {
        id: true,
      },
      where: {
        cardId: cardId,
      },
    })
  )._max.id;
}

export async function findCards(input: Prisma.CardFindManyArgs) {
  return await db.card.findMany(input);
}

export async function findReviews(input: Prisma.ReviewLogFindManyArgs) {
  return await db.reviewLog.findMany(input);
}

const formFields = [
  "examDate",
  "perDay",
  "veryHardAmount",
  "veryHardUnit",
  "hardAmount",
  "hardUnit",
  "mediumAmount",
  "mediumUnit",
  "easyAmount",
  "easyUnit",
  "backgroundMusic",
  "hasFlashcards",
  "hasMultipleChoice",
  "hasWritten",
  "hasBoolean",
  "shuffleTerms",
  "smartGrading",
  "soundEffects",
  "slug",
] as const;
export interface SpacedRepetitionErrors {
  errors: {
    [key in (typeof formFields)[number]]: string;
  };
}

export async function startSpacedRepetition(
  prev: SpacedRepetitionErrors,
  formData: FormData,
) {
  const user = await validateSession();
  if (!user) {
    throw new Error("Unauthorized");
  }
  const errors = { ...prev.errors };
  const validatedFields = newSpacedRepetitionSchema.safeParse({
    examDate: formData.get("examDate"),
    perDay: formData.get("perDay"),
    easyAmount: formData.get("easyAmount"),
    mediumAmount: formData.get("mediumAmount"),
    hardAmount: formData.get("hardAmount"),
    veryHardAmount: formData.get("veryHardAmount"),
    easyUnit: formData.get("easyUnit"),
    mediumUnit: formData.get("mediumUnit"),
    hardUnit: formData.get("hardUnit"),
    veryHardUnit: formData.get("veryHardUnit"),
    hasFlashcards: formData.get("hasFlashcards") ?? "off",
    hasMultipleChoice: formData.get("hasMultipleChoice") ?? "off",
    hasWritten: formData.get("hasWritten") ?? "off",
    hasBoolean: formData.get("hasBoolean") ?? "off",
    shuffleTerms: formData.get("shuffleTerms") ?? "off",
    smartGrading: formData.get("smartGrading") ?? "off",
    soundEffects: formData.get("soundEffects") ?? "off",
    backgroundMusic: formData.get("backgroundMusic"),
    slug: formData.get("slug"),
  });

  if (!validatedFields.success) {
    const usedFields: string[] = [];
    validatedFields.error.errors.forEach((error) => {
      if (Object.keys(errors).includes(`${error.path[0]}`)) {
        errors[error.path[0] as keyof typeof errors] = error.message;
        usedFields.push(error.path[0] as string);
      }
    });

    if (usedFields.length > 0) {
      if (usedFields.length !== Object.keys(errors).length) {
        Object.keys(errors).forEach((key) => {
          if (!usedFields.includes(key)) {
            errors[key as keyof typeof errors] = "";
          }
        });
      }
      return { errors };
    }
  } else {
    const data = validatedFields.data;
    const validData = spSchemaSuccessToPrimitive(data);
    // [ ] @Abdo Spaced Repetition

    // create a instance of each deck Note

    const deck = await prisma.deck.findFirst({
      where: {
        content: {
          slug: data.slug,
        },
      },
      include: {
        cards: true,
        content: true,
      },
    });
    if (!deck || deck.cards.length === 0) {
      return { errors: { ...prev.errors, slug: "Deck not found" } };
    }

    const allCards = await prisma.card.createMany({
      data: deck.cards.map((card) => {
        return {
          noteId: card.id,
          userId: user.id,
          type: CardType.NEW,
        };
      }),
    });
    if (allCards.count === 0) {
      return { errors: { ...prev.errors, slug: "Deck not found" } };
    }

    revalidatePath(`/flash-card/spaced-repetition`);
    return redirect(`/flash-card/spaced-repetition`);
  }

  return prev;
}

interface NoteProps {
  question: string;
  questionImage: string;
  answerImage: string;
  answer: string;
}

export interface FullNoteProps {
  id: string;
  deckId: string;
  question: string;
  questionImage: string;
  answerImage: string;
  answer: string;
}

export async function createDeck(
  title: string,
  description: string,
  thumbnail: string,
  topic: string,
  notes: NoteProps[],
  pills: {
    id: string;
  }[],
) {
  const admin = await db.user.findFirst({
    where: {
      role: "ADMIN",
    },
  });
  if (!admin) {
    throw new Error("Admin user not found");
  }

  const deck = await db.deck.create({
    data: {
      content: {
        create: {
          title: title,
          description: description,
          slug: topic,
          contentType: ContentType.FLASH_CARD_SET,
          thumbnail: {
            create: {
              url: thumbnail,
              width: 100,
              height: 100,
              horizontal: HorizontalChoices.CENTER,
              vertical: VerticalChoices.MIDDLE,
              maintainAspectRatio: true,
              deleteHash: "",
            },
          },
          categories: {
            connect: pills,
          },
        },
      },
      user: {
        connect: {
          id: admin.id,
        },
      },
    },
  });

  for (let i = 0; i < notes.length; i++) {
    const note = notes[i];
    const existingNote = await db.note.findFirst({
      where: {
        deckId: deck.id,
        question: note.question,
      },
    });

    if (!existingNote) {
      await db.note.create({
        data: {
          question: note.question,
          // questionImageId: note.questionImage,
          answer: note.answer,
          // answerImageId: note.answerImage,
          deckId: deck.id,
        },
      });
    }
  }
}

export async function editDeck(
  id: string,
  rating: number,
  title: string,
  slug: string,
  thumbnail: string,
  description: string,
  updateNotes: FullNoteProps[],
  removeNotes: FullNoteProps[],
  newNotes: NoteProps[],
  pills: {
    id: string;
  }[],
) {
  for (let i = 0; i < removeNotes.length; i++) {
    await db.note.deleteMany({
      where: {
        id: removeNotes[i].id,
      },
    });
  }

  const deck = await db.deck.findFirst({
    where: {
      id,
    },
  });

  await db.deck.update({
    where: {
      id,
    },
    data: {
      rating: Number(rating),
    },
  });

  const content = await db.content.update({
    where: {
      id: deck?.contentId,
    },
    data: {
      title,
      slug,
      description,
      categories: {
        connect: pills,
      },
    },
  });

  await db.image.update({
    where: {
      id: content.thumbnailId,
    },
    data: {
      url: thumbnail,
    },
  });

  for (let i = 0; i < updateNotes.length; i++) {
    await db.note.update({
      where: {
        id: updateNotes[i].id,
      },
      data: {
        question: updateNotes[i].question,
        questionImageId: updateNotes[i].questionImage,
        answer: updateNotes[i].answer,
        answerImageId: updateNotes[i].answerImage,
      },
    });
  }

  if (deck) {
    for (let i = 0; i < newNotes.length; i++) {
      await db.note.create({
        data: {
          question: newNotes[i].question,
          questionImageId: newNotes[i].questionImage,
          answer: newNotes[i].answer,
          answerImageId: newNotes[i].answerImage,
          deckId: deck.id,
        },
      });
    }
  }
}

export async function deleteDeck(id: string) {
  const deck = await db.deck.findUnique({
    where: { id },
    include: {
      content: {
        include: {
          thumbnail: true,
        },
      },
    },
  });

  if (deck) {
    const notes = await db.note.findMany({
      where: { deckId: deck.id },
    });

    for (let i = 0; i < notes.length; i++) {
      // await db.image.delete({
      //   where: { id: notes[i].questionImageId! },
      // });
      // await db.image.delete({
      //   where: { id: notes[i].answerImageId! },
      // });
    }

    await db.note.deleteMany({
      where: { deckId: deck.id },
    });

    await db.deck.delete({
      where: { id },
    });

    await db.content.delete({
      where: { id: deck.contentId },
    });

    await db.image.delete({
      where: {
        id: deck.content.thumbnail.id,
      },
    });
  }
}

export async function rearrangeDeck(id: string) {
  const deck = await db.deck.findUnique({
    where: { id },
  });

  if (deck) {
    const notes = await db.note.findMany({
      where: { deckId: deck.id },
    });

    for (let i = notes.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [notes[i], notes[j]] = [notes[i], notes[i]];
    }

    return notes;
  }
}

export async function filterByCategory(categoryId: string) {
  const decks = await db.deck.findMany({
    where: {
      content: {
        categories: {
          some: {
            id: categoryId,
          },
        },
      },
    },
  });

  return decks;
}

export async function filterByDifficulty(targetDifficulty: number) {
  const decks = await db.deck.findMany({
    where: {
      cards: {
        some: {
          cards: {
            some: {
              difficulty: {
                gte: targetDifficulty,
              },
            },
          },
        },
      },
    },
    include: {
      cards: {
        include: {
          cards: true,
        },
      },
    },
  });

  return decks;
}

export async function checkFinishDeck(userId: string, deckId: string) {
  const userDeck = await db.userDeck.findFirst({
    where: {
      userId,
      deckId,
    },
    select: {
      status: true,
      finishedAt: true,
    },
  });

  if (userDeck && userDeck.status === "COMPLETED") {
    return true;
  }
  return false;
}

export async function rateDeck(rating: number) {}
