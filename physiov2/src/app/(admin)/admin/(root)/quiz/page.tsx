import { FullWidthSection } from "@/components/Layout/Section/FullWidthSection/FullWidthSection";
import { validateSession } from "@/db/User/actions";
import { Role } from "@prisma/client";
import { redirect } from "next/navigation";
import { AdminSearchPage } from "../AdminSearchPage";
import { findAllBlogPosts } from "@/db/Blog";
import React from "react";
import { AdminSearchPageItem } from "../AdminSearchPageItem";
import { findAllQuiz } from "@/db/Quiz";
import prisma from "@/db";
import { getManyQuizzes } from "@/db/actions/quiz.actions";

export default async function AdminDashboardPage() {
  const user = await validateSession();

  if (!user || user.role !== Role.ADMIN) {
    return redirect("/admin/auth?next=/admin/quiz");
  }

  const allQuizzes = await getManyQuizzes({
    orderBy: {
      content: {
        createdAt: "desc",
      },
    },
    include: {
      content: {
        include: {
          thumbnail: true,
        },
      },
      questions: true,
    },
  });

  return (
    <AdminSearchPage variant="quiz">
      {allQuizzes.map((quiz) => {
        return (
          <React.Fragment key={quiz.id}>
            <div className=" h-[1px] w-full bg-black-200" />
            <AdminSearchPageItem
              variant="quiz"
              item={quiz.content}
              extraData={quiz}
            />
          </React.Fragment>
        );
      })}
    </AdminSearchPage>
  );
}
