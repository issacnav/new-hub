'use server';

import db from "@/db";
import { TempImage } from "@/imgur";
import { ContentType, HorizontalChoices, Prisma, VerticalChoices } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { v4 } from "uuid";

export const getUserDeck = async (deckSlug: string) => {
  const deck = await db.deck.findFirst({
    where: {
      content: {
        slug: deckSlug,
      },
    },
    include: {
      cards: true,
      content: {
        include: {
          categories: true,
        },
      },
    },
  });

  if (!deck) {
    return null;
  }

  const userDeckOrder: PrismaJson.UserDeckOrderStore = deck?.cards.reduce(
    (acc, card, index) => {
      acc[index] = card.id;
      return acc;
    },
    {} as PrismaJson.UserDeckOrderStore,
  );

  return {
    deck,
    userConfig: userDeckOrder,
  };
};

export const ensureUserDeck = async (userId: string, deckSlug: string) => { };

const deckInclude: Prisma.DeckInclude = {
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
const fullDeck = Prisma.validator<Prisma.DeckDefaultArgs>()({
  include: deckInclude,
});
type FullDeck = Prisma.DeckGetPayload<typeof fullDeck>;
export const findDeckBySlug = async (slug: string) => {
  return db.deck.findFirst({
    where: { content: { slug } },
    include: deckInclude,
  }) as Promise<FullDeck | undefined>;
};

export const findDeckById = async (id: string) => {
  return db.deck.findFirst({
    where: { id },
    include: deckInclude,
  }) as Promise<FullDeck | undefined>;
};
export const findAllDecks = async (input: Prisma.DeckFindManyArgs) => {
  return db.deck.findMany({
    ...input,
    include: deckInclude,
  }) as Promise<FullDeck[]>;
};

export const findAllDeckCount = async (input: Prisma.DeckFindManyArgs) => {
  return db.deck.count({ where: input.where });
};

export type ResizableImage = {
  src: TempImage,
  width: number,
  height: number,
  horizontal: HorizontalChoices,
  vertical: VerticalChoices
}

export type ResizableImageInputProps = {
  label?: string,
  iconOrButton?: "icon" | "button"
  title: string,
  description?: string,
  initialData?: ResizableImage,
  onSave?: (data: ResizableImage) => void
  onCancel?: () => void
}

export type BlankCard = {
  id: string
  question: string;
  hint: string;
  questionImage: ResizableImage;
  answer: string;
  answerImage: ResizableImage;
  extras: string;
}

export type BlankFlashCardProps = {
  card: BlankCard;
  index: number;
  onChange?: (card: BlankCard) => void;
  onDelete?: (id: string) => void;
}

export type CreateFlashCardFormData = {
  title: string,
  description: string,
  categories: string[],
  thumbnail: ResizableImage,
  cards: Record<string, BlankCard>
}


const generateUniqueSlug = async (title: string): Promise<string> => {
  const slug = title.toLowerCase().replace(/ /g, "-");
  const existingDeck = await db.deck.findFirst({
    where: {
      content: {
        slug
      }
    }
  });

  if (existingDeck) {
    return generateUniqueSlug(`${slug}-${Math.random().toString(36).substring(7)}`);
  }

  return slug;

}

export const createFlashCardDeck = async (userId: string, data: CreateFlashCardFormData, publish: boolean) => {
  const slug = await generateUniqueSlug(data.title);
  const dbCategories = await Promise.all(data.categories.map((category) => db.category.upsert({
    where: {
      name: category
    },
    update: {},
    create: {
      name: category
    }
  })))
  const deck = await db.deck.create({
    include: {
      content: true
    },
    data: {
      content: {
        create: {
          published: publish,
          title: data.title,
          slug,
          description: data.description,
          categories: {
            connect: [...dbCategories.map((category) => ({ id: category.id }))]
          },
          contentType: ContentType.FLASH_CARD_SET,
          thumbnail: {
            create: {
              url: data.thumbnail.src.url,
              width: data.thumbnail.width,
              height: data.thumbnail.height,
              horizontal: data.thumbnail.horizontal,
              vertical: data.thumbnail.vertical,
              maintainAspectRatio: data.thumbnail.height === data.thumbnail.width,
              deleteHash: data.thumbnail.src.deletehash
            }
          }
        }
      },
      user: {
        connect: {
          id: userId
        }
      },
    }
  })

  if (deck) {
    // Object.values(data.cards)
    for (const card of Object.values(data.cards)) {
      const questionImage = await db.image.create({
        data: {
          url: card.questionImage.src.url,
          width: card.questionImage.width,
          height: card.questionImage.height,
          horizontal: card.questionImage.horizontal,
          vertical: card.questionImage.vertical,
          maintainAspectRatio: card.questionImage.height === card.questionImage.width,
          deleteHash: card.questionImage.src.deletehash
        }
      })

      const answerImage = await db.image.create({
        data: {
          url: card.answerImage.src.url,
          width: card.answerImage.width,
          height: card.answerImage.height,
          horizontal: card.answerImage.horizontal,
          vertical: card.answerImage.vertical,
          maintainAspectRatio: card.answerImage.height === card.answerImage.width,
          deleteHash: card.answerImage.src.deletehash
        }
      })
      await db.note.create({
        data: {
          deckId: deck.id,
          question: card.question,
          hint: card.hint,
          questionImageId: questionImage.id,
          answer: card.answer,
          answerImageId: answerImage.id,
          extras: card.extras
        }
      })

    }
    revalidatePath(`/flash-card/${deck.content.slug}`);
    revalidatePath(`/admin/flash-card`);
    return redirect(`/admin/flash-card`);
  }
}