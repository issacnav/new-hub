import { FlashCardSetSearchGrid } from "@/components/Models/Deck/FlashCardSetSearchGrid";
import { SearchPage } from "../SearchPage";
import db from "@/db";
import { findAllDecks, findAllDeckCount } from "@/db/Deck";
import { Deck, Prisma } from "@prisma/client";
import { addWhereToContentInput, toWhereContent } from "@/utils/whereContent";
import { getManyDecks } from "@/db/actions/deck.actions";

interface PageProps {
  searchParams: {
    q?: string;
    page?: string;
    perPage?: string;
  };
}

export default async function Page({
  searchParams: { q, page, perPage },
}: PageProps) {
  const pageNumber = parseInt(page ?? "1");
  const perPageNumber = parseInt(perPage ?? "10");
  const query = q ?? "";

  const input: Prisma.DeckFindManyArgs = {
    take: perPageNumber,
    skip: (pageNumber - 1) * perPageNumber,
  };
  if (q && q.length > 0) {
    addWhereToContentInput(input, q);
  }

  const items = await getManyDecks(input);
  // const count = await findAllDeckCount(input);

  return (
    <SearchPage
      title="All Deck"
      newHref="/flash-card/create"
      description="Checkout our deck, and test your skills."
      pageNumber={pageNumber}
      perPageNumber={perPageNumber}
      totalResults={items.length}
    >
      <FlashCardSetSearchGrid
        items={items}
        pageNumber={pageNumber}
        perPageNumber={perPageNumber}
        query={query}
      />
    </SearchPage>
  );
}
