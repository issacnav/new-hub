import { Category } from "@prisma/client";

export const getRandCategory = (categories: Category[]) => {
  return categories[Math.floor(Math.random() * categories.length)];
};
