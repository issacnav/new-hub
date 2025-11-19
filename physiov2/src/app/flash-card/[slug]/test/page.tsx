import { validateSession } from "@/db/User/actions";
import { redirect, useSearchParams } from "next/navigation";
import {
  getNextCardFromDeckStoreOrder,
  getUserDeckBySlug,
  getUserDeckInstance,
  markCardAsViewed,
} from "@/db/UserDeck";
import CarouselClientWrapper from "./CarouselClientWrapper";

const continueIndex = async (deck: any) => {
  const flashCardId = await getNextCardFromDeckStoreOrder(deck!);
  const cards = deck?.deck.cards;
  const foundIndex =
    cards?.findIndex((card: any) => card.id === flashCardId) || 1;
  if (foundIndex === -1) {
    return 0;
  }
  return foundIndex;
};

const Page = async ({
  params: { slug, id },
  searchParams,
}: {
  params: { slug: string; id: string };
  searchParams: any;
}) => {
  const user = await validateSession();

  if (!user) {
    return redirect(
      `/sign-in?next=/flash-card/${encodeURIComponent(slug)}/${id}`,
    );
  }

  const slugToUse = decodeURIComponent(slug);

  let deck = await getUserDeckBySlug(user.id, slugToUse);

  const shouldContinue = !!searchParams.continue;

  const index = shouldContinue
    ? await continueIndex(deck)
    : parseInt(searchParams.card) - 1 || 0;

  if (deck?.id! && deck?.deck.cards[index].id!) {
    await markCardAsViewed(deck?.id!, deck?.deck.cards[index].id!);
  }

  return (
    <>
      <CarouselClientWrapper
        // @ts-ignore TODO: More issues with Card types.
        deck={{ ...deck, cards: deck?.deck.cards }}
        cardIndex={index}
      />
    </>
  );
};

export default Page;

export const dynamic = "force-dynamic";
