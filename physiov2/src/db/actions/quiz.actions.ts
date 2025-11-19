"use server";

import type { Prisma } from "@prisma/client";
import type { FullQuiz } from "../types";
import db from "..";

export const getUniqueQuiz = async (id: string): Promise<FullQuiz | null> => {
  return db.quiz.findFirst({
    where: { id },
    include: {
      questions: {
        include: {
          options: true,
        },
      },
      attempts: true,
      content: {
        include: {
          categories: true,
          thumbnail: true,
        },
      },
      user: true,
    },
  });
};
export const getFirstQuiz = async (
  where: Prisma.QuizWhereInput,
): Promise<FullQuiz | null> => {
  return db.quiz.findFirst({
    where,
    include: {
      questions: {
        include: {
          options: true,
        },
      },
      attempts: true,
      content: {
        include: {
          categories: true,
          thumbnail: true,
        },
      },
      user: true,
    },
  });
};
export const getManyQuizzes = async (
  input?: Prisma.QuizFindManyArgs,
): Promise<FullQuiz[]> => {
  return db.quiz.findMany({
    ...input,
    include: {
      questions: {
        include: {
          options: true,
        },
      },
      attempts: true,
      content: {
        include: {
          categories: true,
          thumbnail: true,
        },
      },
      user: true,
    },
  });
};
