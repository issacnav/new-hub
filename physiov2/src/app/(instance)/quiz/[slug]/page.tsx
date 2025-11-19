import { findAllQuiz, findQuizAttemptLast, findQuizBySlug } from "@/db/Quiz";
import { FullWidthSection } from "@/components/Layout/Section/FullWidthSection/FullWidthSection";
import { Question } from "@/components/Models/Quiz/Question";
import { XIcon } from "lucide-react";
import { LogoIcon } from "@/components/Icons/LogoIcon";
import { HeadingFive } from "@/components/Native/Heading/HeadingFive";
import Link from "next/link";
import { Metadata, ResolvingMetadata } from "next";
import { validateSession } from "@/db/User/actions";
import { redirect } from "next/navigation";
import { getFirstQuiz } from "@/db/actions/quiz.actions";

export const dynamicParams = true;
export const revalidate = 3600000;
interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const allQuizzes = await findAllQuiz({});

  return allQuizzes.map((quiz) => ({
    slug: quiz.content.slug,
  }));
}

export async function generateMetadata(
  { params }: PageProps,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const response = {
    title: "Quiz not found",
    description: "Quiz not found",
  };
  const slug = decodeURIComponent(params.slug);
  const quiz = await findQuizBySlug(slug);
  if (quiz) {
    response.title = quiz.content.title;
    response.description = quiz.content.description ?? "";
  }
  return response;
}

export default async function Page({ params: { slug } }: PageProps) {
  const user = await validateSession();

  const quiz = await getFirstQuiz({ content: { slug } });

  if (!quiz) {
    throw new Error(`Quiz with slug: ${slug} , not found`);
  }

  return (
    <FullWidthSection extraClasses={["bg-black-100", "p-0"]}>
      <div className="relative flex flex-row items-center justify-between bg-white px-6 py-4">
        <Link href="/">
          <LogoIcon />
        </Link>
        <HeadingFive
          extraClasses={[
            "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
          ]}
        >
          {quiz.content.title}
        </HeadingFive>
        <Link href="/quiz">
          <button type="button" title="Go Back">
            <XIcon className="font-thin" />
          </button>
        </Link>
      </div>
      {user ? <Question slug={slug} user={user} /> : null}
    </FullWidthSection>
  );
}
