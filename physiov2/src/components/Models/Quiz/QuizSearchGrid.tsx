"use client";

import { ContainedWidthSection } from "@/components/Layout/Section/ContainedWidthSection/ContainedWidthSection";
import { QuizSearchCard, QuizSearchCardProps } from "./QuizSearchCard";
import { useQuery } from "@tanstack/react-query";
import { findAllQuiz } from "@/db/Quiz";
import { useCallback } from "react";
import { Prisma } from "@prisma/client";
import { addWhereToContentInput } from "@/utils/whereContent";
import { EmptyQuizSearchCard } from "./EmptyQuizSearchCard";
import { getManyQuizzes } from "@/db/actions/quiz.actions";

export interface QuizSearchGridProps {
  items: QuizSearchCardProps["item"][];
  pageNumber: number;
  perPageNumber: number;
  query: string;
}

export const QuizSearchGrid = ({
  items,
  pageNumber,
  perPageNumber,
  query,
}: QuizSearchGridProps) => {
  const findAllQuizCB = useCallback(() => {
    const input: Prisma.QuizFindManyArgs = {
      take: perPageNumber,
      skip: (pageNumber - 1) * perPageNumber,
    };
    if (query && query.length > 0) {
      addWhereToContentInput(input, query);
    }

    return getManyQuizzes(input);
  }, [query, pageNumber, perPageNumber]);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["quiz"],
    queryFn: () => findAllQuizCB(),
    // @ts-ignore
    initialData: items,
  });

  return (
    <ContainedWidthSection
      extraClasses={[
        "grid",
        "xm:grid-cols-1",
        "md:grid-cols-2",
        "lg:grid-cols-3",
        "gap-4",
        "mt-2",
        "px-0",
      ]}
    >
      {isError ? (
        "Error..."
      ) : isLoading ? (
        <EmptyQuizSearchCard />
      ) : data && data.length > 0 ? (
        items.map((item, index) => <QuizSearchCard key={index} item={item} />)
      ) : (
        <EmptyQuizSearchCard />
      )}
    </ContainedWidthSection>
  );
};
