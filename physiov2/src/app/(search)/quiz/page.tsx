import {
  QuizSearchGrid,
  QuizSearchGridProps,
} from "@/components/Models/Quiz/QuizSearchGrid";
import { SearchPage } from "../SearchPage";
import db from "@/db";
import { findAllQuiz, findAllQuizCount } from "@/db/Quiz";
import { Prisma } from "@prisma/client";
import { addWhereToContentInput } from "@/utils/whereContent";
import { getManyQuizzes } from "@/db/actions/quiz.actions";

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

  const input: Prisma.QuizFindManyArgs = {
    take: perPageNumber,
    skip: (pageNumber - 1) * perPageNumber,
  };
  if (q && q.length > 0) {
    addWhereToContentInput(input, q);
  }

  const items = await getManyQuizzes(input);
  // const count = await findAllQuizCount(input);

  return (
    <SearchPage
      title="All Quiz"
      newHref="/quiz/create"
      description="Checkout our quiz, and test your skills."
      pageNumber={pageNumber}
      perPageNumber={perPageNumber}
      totalResults={items.length}
    >
      <QuizSearchGrid
        items={items}
        pageNumber={pageNumber}
        perPageNumber={perPageNumber}
        query={query}
      />
    </SearchPage>
  );
}
