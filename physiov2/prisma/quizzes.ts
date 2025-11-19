import {
  Category,
  ContentType,
  HorizontalChoices,
  PrismaClient,
  QuizQuestionOption,
  VerticalChoices,
} from "@prisma/client";
import { getRandCategory } from "./common";
import { quizzes } from "./data/quizData";

export const seedQuizzes = async (
  prisma: PrismaClient,
  adminId: string,
  categories: Category[],
) => {
  const allQuizzes = await quizzes();
  for (let i = 0; i < allQuizzes.length; i++) {
    const quizData = allQuizzes[i];
    const quiz = await prisma.quiz.upsert({
      where: {
        id: quizData.id,
      },
      update: {},
      create: {
        content: {
          connectOrCreate: {
            where: {
              contentType_slug: {
                contentType: ContentType.QUIZ,
                slug: quizData.content.slug,
              },
            },
            create: {
              title: quizData.content.title,
              description: quizData.content.description,
              slug: quizData.content.slug,
              contentType: ContentType.QUIZ,
              thumbnail: {
                create: {
                  url: quizData.content.thumbnail,
                  width: 100,
                  height: 100,
                  horizontal: HorizontalChoices.CENTER,
                  vertical: VerticalChoices.MIDDLE,
                  maintainAspectRatio: true,
                  deleteHash: ""
                }
              },
              categories: {
                connect: [
                  {
                    id: getRandCategory(categories).id,
                  },
                  {
                    id: getRandCategory(categories).id,
                  },
                  {
                    id: getRandCategory(categories).id,
                  },
                ].reduce(
                  (acc, curr) => {
                    if (acc.findIndex((item) => item.id === curr.id) === -1) {
                      acc.push(curr);
                    }
                    return acc;
                  },
                  [] as { id: string }[],
                ),
              },
            },
          },
        },
        user: {
          connect: {
            id: adminId,
          },
        },
      },
    });
    for (let i = 0; i < quizData.questions.length; i++) {
      const question = quizData.questions[i];
      await prisma.quizQuestion.upsert({
        where: {
          quizId_question: {
            question: question.question,
            quizId: quiz.id,
          },
        },
        update: {},
        create: {
          question: question.question,
          thumbnail: question.thumbnail,
          correctOptionId: question.correctOptionId,
          options: {
            connectOrCreate: Object.entries(question.options).map(
              ([id, value]) => {
                return {
                  where: {
                    id,
                  },
                  create: {
                    id,
                    value,
                  },
                };
              },
            ),
          },
          explanation: question.explanation,
          quiz: {
            connect: {
              id: quiz.id,
            },
          },
        },
      });
    }
  }
};
