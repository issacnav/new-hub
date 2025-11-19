import { Prisma, PrismaClient } from "@prisma/client";
type Models = Prisma.TypeMap["meta"]["modelProps"];

type BaseWhere = {
  where: Record<string, any>;
};

export const addWhereToContentInput = <T extends PrismaClient[Models]>(
  input: Prisma.Args<T, "findMany">,
  q: string,
) => {
  input.where = {
    OR: [
      {
        content: {
          title: { contains: q, mode: "insensitive" },
          description: { contains: q, mode: "insensitive" },
          slug: { contains: q, mode: "insensitive" },
        },
      },
      {
        content: {
          categories: {
            some: {
              name: { contains: q, mode: "insensitive" },
            },
          },
        },
      },
    ],
  };
};

export const toWhereContent = (q: string) => {
  return;
};
