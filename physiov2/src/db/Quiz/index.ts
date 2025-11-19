"use server";

import db from "@/db";
import {
  Prisma,
  ContentType,
  HorizontalChoices,
  VerticalChoices,
} from "@prisma/client";
import { v4 } from "uuid";
import { FullQuizQuestion } from "../types";
import got from "got";

interface QuestionProps {
  content: string;
  thumbnail: string;
  explanation: string;
  options: {
    content: string;
    correct: Boolean;
  }[];
}

export const findQuizBySlug = async (slug: string) => {
  return db.quiz.findFirst({
    where: { content: { slug } },
    include: quizInclude,
  }) as Promise<FullQuiz | undefined>;
};

const quizInclude: Prisma.QuizInclude = {
  questions: {
    include: {
      options: true,
    },
  },
  content: {
    include: {
      categories: {
        select: {
          name: true,
          id: true,
        },
      },
      thumbnail: true,
    },
  },
};
const fullQuiz = Prisma.validator<Prisma.QuizDefaultArgs>()({
  include: quizInclude,
});
type FullQuiz = Prisma.QuizGetPayload<typeof fullQuiz>;

export const findQuizById = async (id: string) => {
  return db.quiz.findFirst({
    where: { id },
    include: quizInclude,
  }) as Promise<FullQuiz | undefined>;
};
export const findAllQuiz = async (input: Prisma.QuizFindManyArgs) => {
  return db.quiz.findMany({ ...input, include: quizInclude }) as Promise<
    FullQuiz[]
  >;
};

export const findAllQuizCount = async (input: Prisma.QuizFindManyArgs) => {
  return db.quiz.count({ where: input.where });
};

export const createQuiz = async (
  title: string,
  description: string,
  thumbnail: string,
  topic: string,
  questions: QuestionProps[],
  pills: {
    id: string;
  }[],
) => {
  const admin = await db.user.findFirst({
    where: {
      role: "ADMIN",
    },
  });
  if (!admin) {
    throw new Error("Admin user not found");
  }

  const quiz = await db.quiz.create({
    data: {
      content: {
        create: {
          title: title,
          description: description,
          slug: topic,
          contentType: ContentType.QUIZ,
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

  for (let i = 0; i < questions.length; i++) {
    const question = questions[i];
    const existingQuestion = await db.quizQuestion.findFirst({
      where: {
        quizId: quiz.id,
        question: question.content,
      },
    });
    let correctOptionId = v4();
    if (!existingQuestion) {
      const quizQuestion = await db.quizQuestion.create({
        data: {
          id: v4(),
          question: question.content,
          thumbnail: question.thumbnail,
          correctOptionId: correctOptionId,
          explanation: question.explanation,
          quizId: quiz.id,
        },
      });
      for (let j = 0; j < question.options.length; j++) {
        const existingQuestionOption = await db.quizQuestionOption.findFirst({
          where: {
            quizQuestionId: quiz.id,
            value: question.options[j].content,
          },
        });
        if (!existingQuestionOption) {
          let id = v4();
          if (question.options[j].correct) {
            id = correctOptionId;
          }
          await db.quizQuestionOption.create({
            data: {
              id,
              value: question.options[j].content,
              quizQuestionId: quizQuestion.id,
            },
          });
        }
      }
    }
  }
};

export const publishQuiz = async (
  title: string,
  description: string,
  thumbnail: string,
  topic: string,
  questions: QuestionProps[],
  pills: { id: string }[],
) => {
  const admin = await db.user.findFirst({
    where: {
      role: "ADMIN",
    },
  });
  if (!admin) {
    throw new Error("Admin user not found");
  }

  const quiz = await db.quiz.upsert({
    where: {
      id: "-1",
    },
    update: {},
    create: {
      content: {
        create: {
          title: title,
          description: description,
          slug: topic,
          contentType: ContentType.QUIZ,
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
          published: true,
        },
      },
      user: {
        connect: {
          id: admin.id,
        },
      },
    },
  });
  for (let i = 0; i < questions.length; i++) {
    const question = questions[i];
    let correctOptionId = v4();
    await db.quizQuestion.upsert({
      where: {
        quizId_question: {
          question: question.content,
          quizId: "-1",
        },
      },
      update: {},
      create: {
        question: question.content,
        thumbnail: question.thumbnail,
        correctOptionId: correctOptionId,
        options: {
          connectOrCreate: question.options.map(
            (option: { content: string; correct: Boolean }) => {
              let id = v4();
              if (option.correct) {
                id = correctOptionId;
              }
              return {
                where: {
                  id: "-1",
                },
                create: {
                  id,
                  value: option.content,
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
};

export const editQuiz = async (
  id: string,
  title: string,
  slug: string,
  thumbnail: string,
  description: string,
  updateQuestions: FullQuizQuestion[],
  newQuestions: QuestionProps[],
  removeQuestions: FullQuizQuestion[],
  pills: {
    id: string;
  }[],
) => {
  for (let i = 0; i < removeQuestions.length; i++) {
    await db.quizQuestionOption.deleteMany({
      where: {
        quizQuestionId: removeQuestions[i].id,
      },
    });
    await db.quizQuestion.delete({
      where: {
        id: removeQuestions[i].id,
      },
    });
  }
  const quiz = await db.quiz.findFirst({
    where: {
      id,
    },
  });

  const content = await db.content.update({
    where: {
      id: quiz?.contentId,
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

  for (let i = 0; i < updateQuestions.length; i++) {
    await db.quizQuestion.update({
      where: {
        id: updateQuestions[i].id,
      },
      data: {
        question: updateQuestions[i].question,
        thumbnail: updateQuestions[i].thumbnail,
        explanation: updateQuestions[i].explanation,
        correctOptionId: updateQuestions[i].correctOptionId,
      },
    });
    for (let j = 0; j < updateQuestions[i].options.length; j++) {
      await db.quizQuestionOption.update({
        where: {
          id: updateQuestions[i].options[j].id,
        },
        data: {
          value: updateQuestions[i].options[j].value,
        },
      });
    }
  }
  if (quiz) {
    for (let i = 0; i < newQuestions.length; i++) {
      let correctOptionId = v4();
      const quizQuestion = await db.quizQuestion.create({
        data: {
          quizId: quiz.id,
          question: newQuestions[i].content,
          thumbnail: newQuestions[i].thumbnail,
          explanation: newQuestions[i].explanation,
          correctOptionId: correctOptionId,
        },
      });
      for (let j = 0; j < newQuestions[i].options.length; j++) {
        const existingQuestionOption = await db.quizQuestionOption.findFirst({
          where: {
            quizQuestionId: quiz.id,
            value: newQuestions[i].options[j].content,
          },
        });
        if (!existingQuestionOption) {
          let optionId = v4();
          if (newQuestions[i].options[j].correct) {
            optionId = correctOptionId;
          }
          await db.quizQuestionOption.create({
            data: {
              quizQuestionId: quizQuestion.id,
              id: optionId,
              value: newQuestions[i].options[j].content,
            },
          });
        }
      }
    }
  }
};

export const editPublishQuiz = async (
  id: string,
  title: string,
  slug: string,
  thumbnail: string,
  description: string,
  questions: FullQuizQuestion[],
  newQuestions: QuestionProps[],
  removeQuestions: FullQuizQuestion[],
  pills: {
    id: string;
  }[],
) => {
  for (let i = 0; i < removeQuestions.length; i++) {
    await db.quizQuestionOption.deleteMany({
      where: {
        quizQuestionId: removeQuestions[i].id,
      },
    });
    await db.quizQuestion.delete({
      where: {
        id: removeQuestions[i].id,
      },
    });
  }
  const quiz = await db.quiz.findFirst({
    where: {
      id,
    },
  });

  const content = await db.content.update({
    where: {
      id: quiz?.contentId,
    },
    data: {
      title,
      slug,
      description,
      published: true,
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

  for (let i = 0; i < questions.length; i++) {
    await db.quizQuestion.update({
      where: {
        id: questions[i].id,
      },
      data: {
        question: questions[i].question,
        thumbnail: questions[i].thumbnail,
        explanation: questions[i].explanation,
        correctOptionId: questions[i].correctOptionId,
      },
    });
    for (let j = 0; j < questions[i].options.length; j++) {
      await db.quizQuestionOption.update({
        where: {
          id: questions[i].options[j].id,
        },
        data: {
          value: questions[i].options[j].value,
        },
      });
    }
  }
  if (quiz) {
    for (let i = 0; i < newQuestions.length; i++) {
      let correctOptionId = v4();
      const quizQuestion = await db.quizQuestion.create({
        data: {
          quizId: quiz.id,
          question: newQuestions[i].content,
          thumbnail: newQuestions[i].thumbnail,
          explanation: newQuestions[i].explanation,
          correctOptionId: correctOptionId,
        },
      });
      for (let j = 0; j < newQuestions[i].options.length; j++) {
        let optionId = v4();
        if (newQuestions[i].options[j].correct) {
          optionId = correctOptionId;
        }
        await db.quizQuestionOption.create({
          data: {
            quizQuestionId: quizQuestion.id,
            id: optionId,
            value: newQuestions[i].options[j].content,
          },
        });
      }
    }
  }
};

export const deleteQuiz = async (id: string) => {
  const quiz = await db.quiz.findUnique({
    where: { id },
    include: {
      content: {
        include: {
          thumbnail: true,
        },
      },
    },
  });

  if (quiz) {
    const quizQuestions = await db.quizQuestion.findMany({
      where: { quizId: id },
      select: { id: true },
    });

    const quizQuestionIds = quizQuestions.map((question) => question.id);

    await db.quizQuestionOption.deleteMany({
      where: {
        quizQuestionId: { in: quizQuestionIds },
      },
    });
    await db.quizQuestion.deleteMany({
      where: { quizId: id },
    });

    await db.quizAttempt.deleteMany({
      where: { quizId: id },
    });
    await db.quiz.delete({
      where: { id },
    });

    await db.content.delete({
      where: { id: quiz?.contentId },
    });

    await db.image.delete({
      where: {
        id: quiz.content?.thumbnail.id,
      },
    });
  }
};

export const createQuizAttempt = async (
  userId: string,
  isTimerOn: boolean,
  count: number,
  slug: string,
) => {
  const quiz = await db.quiz.findFirst({
    where: { content: { slug } },
    include: quizInclude,
  });
  if (quiz) {
    for (let i = count - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [quiz.questions[i], quiz.questions[j]] = [
        quiz.questions[j],
        quiz.questions[i],
      ];
    }
    const questions = quiz.questions.slice(0, count);
    const quizTest = db.quizAttempt.create({
      data: {
        userId,
        quizId: quiz.id,
        questions,
        startTime: new Date().toISOString(),
        isTimerOn,
        answers: {
          choices: [],
          durations: [],
        },
      },
    });
    return quizTest;
  }
};

export const findQuizAttemptLast = async (userId: string) => {
  const quizAttempts = await db.quizAttempt.findMany({
    where: { userId },
  });
  return quizAttempts[quizAttempts.length - 1];
};

export const updateQuizAttempt = async (
  id: string,
  answer: Boolean,
  duration: number,
  percentage: number,
) => {
  const quizAttempt = await db.quizAttempt.findFirst({
    where: {
      id: id,
    },
  });

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const existingRecord = await db.quizAttemptChoices.findFirst({
    where: {
      action_date: {
        gte: today, // action_date >= today 00:00:00
        lt: new Date(today.getTime() + 24 * 60 * 60 * 1000), // action_date < tomorrow 00:00:00
      },
    },
  });

  if (existingRecord) {
    await db.quizAttemptChoices.update({
      where: { id: existingRecord.id },
      data: {
        choices_count: { increment: 1 },
      },
    });
  } else {
    await db.quizAttemptChoices.create({
      data: {
        choices_count: 1,
        quizAttemptId: id,
        userId: quizAttempt?.userId!,
      },
    });
  }

  const tempChoices = quizAttempt?.answers.choices;
  tempChoices.push(answer);

  const temp = quizAttempt?.answers.durations;
  temp.push(duration);

  await db.quizAttempt.update({
    where: {
      id: id,
    },
    data: {
      answers: {
        choices: tempChoices,
        durations: temp,
      },
      percentage,
    },
  });
};

export const completeQuizAttempt = async (id: string) => {
  await db.quizAttempt.update({
    where: {
      id: id,
    },
    data: {
      endTime: new Date().toISOString(),
    },
  });
};

export const findQuizAttemptById = async (id: string) => {
  return await db.quizAttempt.findFirst({
    where: { id },
  });
};

export const uploadImage = async () => {
  const response = await got.post(
    `https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/images/v2/direct_upload`,
    {
      headers: {
        Authorization: `Bearer ${process.env.CLOUDFLARE_API_KEY}`,
        "Content-Type": "application/json",
      },
    },
  );
  return response.body;
};

export const findAllCategories = async () => {
  return await db.category.findMany();
};
