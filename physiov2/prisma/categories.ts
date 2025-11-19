import { PrismaClient } from "@prisma/client";

const categoryNames = [
  "Back",
  "Neck",
  "Shoulder",
  "Elbow",
  "Wrist",
  "Hip",
  "Knee",
  "Ankle",
  "Foot",
  "Other",
];

export const seedCategories = async (prisma: PrismaClient) => {
  const categories = categoryNames.map((name) => {
    return prisma.category.upsert({
      where: { name },
      update: {},
      create: {
        name,
      },
    });
  });

  return await Promise.all(categories);
};
