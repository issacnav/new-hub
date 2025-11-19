import { HeadingThree } from "@/components/Native/Heading/HeadingThree";
import { findQuizById } from "@/db/Quiz";
import { validateSession } from "@/db/User/actions";
import { Button } from "@/components/Native/Button/Button";
import { Role } from "@prisma/client";
import { redirect } from "next/navigation";
import { findAllCategories } from "@/db/Quiz";
import { getUniqueQuiz } from "@/db/actions/quiz.actions";
import { EditQuiz } from "@/components/Models/Quiz/EditQuiz";

export default async function IdPage({
  params: { id },
}: {
  params: { id: string };
}) {
  const user = await validateSession();

  if (!user || user.role !== Role.ADMIN) {
    return redirect(`/admin/auth?next=/admin/quiz/edit/${id}`);
  }

  const quiz = await getUniqueQuiz(id);

  const categories = await findAllCategories();

  if (!quiz) {
    return redirect("/admin/quiz");
  }

  return <EditQuiz quiz={quiz} categories={categories} />;
}
