import { validateSession } from "@/db/User/actions";
import { Role } from "@prisma/client";
import { redirect } from "next/navigation";
import { findAllCategories } from "@/db/Quiz";
import { AddQuiz } from "@/components/Models/Quiz/AddQuiz";

export default async function CreatePage() {
  const user = await validateSession();

  const categories = await findAllCategories();

  if (!user || user.role !== Role.ADMIN) {
    return redirect(`/admin/auth?next=/admin/quiz/create`);
  }

  return <AddQuiz categories={categories} />;
}
