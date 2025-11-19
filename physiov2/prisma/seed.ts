import { PrismaClient } from "@prisma/client";
import { hash } from "@node-rs/bcrypt";
import { seedCategories } from "./categories";
import { seedQuizzes } from "./quizzes";
import { seedFlashCards } from "./deck";
const prisma = new PrismaClient();
async function main() {
  await prisma.iDGen.deleteMany();
  await prisma.card.deleteMany();
  await prisma.note.deleteMany();
  await prisma.userDeck.deleteMany();
  await prisma.deck.deleteMany();
  await prisma.quizQuestionOption.deleteMany();
  await prisma.quizQuestion.deleteMany();
  await prisma.quizAttempt.deleteMany();
  await prisma.quiz.deleteMany();
  await prisma.content.deleteMany();
  const admin = await prisma.user.upsert({
    where: { email: "admin@physiohub.io" },
    update: {},
    create: {
      email: "admin@physiohub.io",
      name: "Admin",
      role: "ADMIN",
      password: await hash("password", 10),
    },
  });
  const user = await prisma.user.upsert({
    where: { email: "bob@physiohub.io" },
    update: {},
    create: {
      email: "bob@physiohub.io",
      name: "User",
      role: "USER",
      password: await hash("password", 10),
    },
  });
  const categories = await seedCategories(prisma);
  await seedQuizzes(prisma, admin.id, categories);
  await seedFlashCards(prisma, admin.id, categories);
}
main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
