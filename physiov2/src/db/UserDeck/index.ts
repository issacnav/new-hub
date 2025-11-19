"use server";
import db from "@/db";
import { CardRating, ContentType, Prisma, UserDeck } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { userDeckUpdateSchema } from "./schema";
import { validateSession } from "../User/actions";
import { redirect } from "next/navigation";
import { connect } from "http2";
import { dueToday } from "@/srs/utils";
import { auth } from "@/auth";
import { answerCard, confidenceToGrade, gradeToConfidence } from "@/srs/fsrs";

const createUserDeck = async (
  userId: string,
  deckId: string,
  previousAttempt = 0,
) => {
  const deck = await db.deck.findUnique({
    where: {
      id: deckId,
    },
    include: {
      cards: true,
    },
  });
  if (deck) {
    const userDeckOrder: PrismaJson.UserDeckOrderStore = deck.cards.reduce(
      (acc, card, index) => {
        acc[index] = card.id;
        return acc;
      },
      {} as PrismaJson.UserDeckOrderStore,
    );
    const newInstance = await db.userDeck.create({
      data: {
        userId,
        deckId: deck.id,
        status: "ACTIVE",
        order: userDeckOrder,
        attempt: previousAttempt + 1,
        viewStore: Object.values(userDeckOrder).reduce((acc, cardId) => {
          acc[cardId] = {
            viewedAt: undefined,
            confidence: 0,
          };
          return acc;
        }, {} as PrismaJson.UserDeckViewStore),
      },
      include: {
        deck: {
          include: {
            content: true,
            cards: true,
          },
        },
      },
    });
    return newInstance;
  }
};

const createNewUserDeckInstance = async (
  userId: string,
  deckSlug: string,
  previousAttempt = 0,
) => {
  const existing = await db.userDeck.findFirst({
    where: {
      deck: {
        content: {
          contentType: ContentType.FLASH_CARD_SET,
          slug: deckSlug,
        },
      },
    },
  });
  if (existing) {
    await db.userDeck.update({
      where: {
        id: existing.id,
      },
      data: {
        status: "COMPLETED",
        finishedAt: new Date(),
      },
    });
  }

  return createUserDeck(userId, deckSlug, previousAttempt);
};

export const getUserDeckBySlug = async (userId: any, deckSlug: any) => {
  return db.userDeck.findFirst({
    where: {
      userId,
      deck: {
        content: {
          slug: deckSlug,
        },
      },
    },
    include: {
      deck: {
        include: {
          content: {
            include: {
              thumbnail: true,
            },
          },
          cards: {
            include: {
              questionImage: true,
              answerImage: true,
            },
          },
        },
      },
    },
  });
};
/**
 * Will get the current active deck instance for the user
 */
export const getUserDeckInstance = async (
  userId: string,
  deckSlug: string,
  newInstance = false,
  specificId?: string,
  isSpacedRepetition = false,
) => {
  const where: Prisma.UserDeckFindFirstArgs = {};
  if (specificId) {
    where.where = {
      id: specificId,
    };
  } else {
    where.where = {
      userId,
      deck: {
        content: {
          slug: deckSlug,
        },
      },
      status: "ACTIVE",
    };
  }
  const existing = await db.userDeck.findFirst({
    ...where,
    include: {
      deck: {
        include: {
          content: {
            include: {
              thumbnail: true,
            },
          },
          cards: {
            include: {
              questionImage: true,
              answerImage: true,
            },
          },
        },
      },
    },
  });
  if (existing) {
    if (
      Object.keys(existing.viewStore).length === existing.deck!.cards.length ||
      newInstance
    ) {
      await db.userDeck.update({
        where: {
          id: existing.id,
        },
        data: {
          status: "COMPLETED",
          finishedAt: new Date(),
        },
      });
    } else {
      return existing;
    }
  }
  if (specificId) {
    return null;
  }
  const content = await db.content.findUnique({
    where: {
      contentType_slug: {
        contentType: ContentType.FLASH_CARD_SET,
        slug: deckSlug,
      },
    },
    include: {
      deck: {
        include: {
          cards: true,
        },
      },
    },
  });
  if (content) {
    return createNewUserDeckInstance(
      userId,
      content.deck!.id,
      existing?.attempt,
    );
  }

  return null;
};

export const getSPUserDeckInstance = async (userId: string, slug?: string) => {
  if (slug) {
    const userDeck = await db.userDeck.findFirst({
      where: {
        userId,
        deck: {
          content: {
            contentType: ContentType.FLASH_CARD_SET,
            slug: slug,
          },
        },
        isSpacedRepetition: true,
      },
      include: {
        deck: {
          include: {
            content: true,
            cards: {
              include: {
                questionImage: true,
                answerImage: true,
              },
            },
          },
        },
      },
    });
    const due = await dueToday(userId, 10, 10);
    return {
      deck: userDeck!,
      ...due,
    };
  }
  return dueToday(userId, 10, 10);
};

function getValueWithSmallestKey(
  object: { [key: number]: string },
  array: string[],
  random = false,
): string | undefined {
  if (random) {
    const keys = Object.keys(object);
    for (let i = keys.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [keys[i], keys[j]] = [keys[j], keys[i]];
    }
    const randomizedObject: { [key: number]: string } = {};
    keys.forEach((key, index) => {
      randomizedObject[index + 1] = object[parseInt(key)];
    });
    object = randomizedObject;
  }

  for (const keyStr in object) {
    const key = parseInt(keyStr);
    const value = object[key];

    if (!array.includes(value)) {
      return value; // Return the value if it's not in the array
    }
  }

  return undefined; // Return undefined if no such value is found
}

export const getNextCardFromDeckStoreOrder = (
  deck: UserDeck,
  random = false,
) => {
  return getValueWithSmallestKey(
    deck.order,
    Object.entries(deck.viewStore)
      .filter(([_, view]) => view.viewedAt)
      .map(([cardId, _]) => cardId),
    random,
  );
};

export const markCardAsViewed = async (userDeckId: string, cardId: string) => {
  const deck = await db.userDeck.findUnique({
    where: {
      id: userDeckId,
    },
    include: {
      deck: {
        include: {
          content: true,
        },
      },
    },
  });

  // deck?.viewStore
  if (deck) {
    const viewStore: PrismaJson.UserDeckViewStore = deck.viewStore ?? {};
    if (!Object.hasOwnProperty.call(viewStore, cardId)) {
      viewStore[cardId] = {
        viewedAt: new Date(),
        confidence: 0,
      };
    } else {
      if (!viewStore[cardId].viewedAt) {
        viewStore[cardId].viewedAt = new Date();
      } else {
        return;
      }
    }

    const viewCount = Object.values(viewStore).filter(
      (view) => view.viewedAt,
    ).length;
    const isComplete = Object.keys(deck.order).length === viewCount;

    return db.userDeck.update({
      where: {
        id: userDeckId,
      },
      data: {
        viewStore,
        status: isComplete ? "COMPLETED" : "ACTIVE",
      },
    });
  }
  return null;
};

export const getSRConfidence = async (noteId: string) => {
  const userData = await auth();
  if (!userData || !userData.user) {
    return;
  }
  const user = await db.user.findFirst({
    where: {
      email: userData?.user.email,
    },
  });
  if (!user) {
    return;
  }
  const card = await db.card.findFirst({
    where: {
      noteId,
      userId: user.id,
    },
  });
  if (!card) {
    return;
  }
  const review = await db.reviewLog.findFirst({
    where: {
      cardId: card.id,
      userId: user.id,
    },
  });
  if (review) {
    switch (review.rating) {
      case CardRating.AGAIN:
        return 1;
      case CardRating.HARD:
        return 2;
      case CardRating.GOOD:
        return 3;
      case CardRating.EASY:
        return 4;
    }
  }

  return 0;
};

export const markSRConfidence = async (
  noteId: string,
  confidence: 1 | 2 | 3 | 4,
  seconds: number,
) => {
  const userData = await auth();
  if (!userData || !userData.user) {
    return;
  }
  const user = await db.user.findFirst({
    where: {
      email: userData?.user.email,
    },
  });
  if (!user) {
    return;
  }
  const cards = await db.card.findMany({
    where: {
      noteId,
      userId: user.id,
    },
  });
  for (const card of cards) {
    await answerCard(card, confidenceToGrade(confidence), seconds, user.id);
  }
  // await db.card.updateMany({
  //   where: {
  //     id: {
  //       in: cards.map((card) => card.id)
  //     }
  //   },
  //   data: {
  //     difficulty: confidence
  //   }
  // })

  return confidence;
};

export const markConfidence = async (
  userDeckId: string,
  cardId: string,
  userId: string,
  confidence: 0 | 1 | 2 | 3 | 4,
) => {
  const deck = await db.userDeck.findUnique({
    where: {
      id: userDeckId,
    },
  });
  // deck?.viewStore
  if (deck) {
    const viewStore: PrismaJson.UserDeckViewStore = deck.viewStore ?? {};
    if (!Object.hasOwnProperty.call(viewStore, cardId)) {
      viewStore[cardId] = {
        viewedAt: new Date(),
        confidence,
      };
    } else {
      viewStore[cardId].viewedAt = new Date();
      viewStore[cardId].confidence = confidence;
    }
    return db.userDeck.update({
      where: {
        id: userDeckId,
      },
      data: {
        viewStore,
      },
    });
  }
  return null;
};

export const getAllUserDecks = async (userId: string, slug: string) => {
  return db.userDeck.findMany({
    where: {
      userId,
      deck: {
        content: {
          slug,
        },
      },
    },
    include: {
      deck: {
        include: {
          content: true,
          cards: true,
        },
      },
    },
  });
};

const formFields = ["answerWith", "shuffle", "starred"] as const;
export interface UpdateUserDeckErrors {
  errors: {
    [key in (typeof formFields)[number]]: string;
  };
}

export async function updateUserDeck(
  prev: UpdateUserDeckErrors,
  formData: FormData,
) {
  const user = await validateSession();
  if (!user) {
    throw new Error("User not found");
  }
  const errors = { ...prev.errors };
  const validatedFields = userDeckUpdateSchema.safeParse({
    answerWith: formData.get("answerWith"),
    shuffle: formData.get("shuffle") ?? "off",
    starred: formData.get("starred") ?? "off",
    id: formData.get("id"),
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
    let deckToUse: UserDeck | null = null;

    if (!data.id) {
      const deck = await db.userDeck.findFirst({
        where: {
          userId: user.id,
          status: "ACTIVE",
        },
        orderBy: {
          createdAt: "desc",
        },
      });
      if (deck) {
        deckToUse = deck;
      }
    } else {
      deckToUse = await db.userDeck.findUnique({
        where: {
          id: data.id as string,
        },
      });
    }
    if (deckToUse) {
      const d = await db.userDeck.update({
        where: {
          id: deckToUse.id,
        },
        data: {
          answerWithDefinition: data.answerWith === "definition",
          answerWithTerms: data.answerWith === "term",
          shuffle: data.shuffle === "on",
          starredOnly: data.starred === "on",
        },
        include: {
          deck: {
            include: {
              content: true,
            },
          },
        },
      });

      return redirect(`/flash-card/${d.deck.content.slug}?continue=true`);
    }
  }

  return prev;
}
