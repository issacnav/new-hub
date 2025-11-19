import { QuizCompleted } from "@/components/Models/Quiz/QuizCompleted";
import { FullWidthSection } from "@/components/Layout/Section/FullWidthSection/FullWidthSection";
import { findQuizAttemptById } from "@/db/Quiz";
import { QuizCompletedLight } from "@/components/Models/Quiz/QuizCompletedLight";

interface PageProps {
  searchParams: { [key: string]: string };
}

export default async function Page({ searchParams }: PageProps) {
  const quizAttempt = await findQuizAttemptById(searchParams.id);
  let duration = 0;
  let correctAnswers = 0;
  if (quizAttempt) {
    for (let i = 0; i < quizAttempt.answers.durations.length; i++) {
      duration += quizAttempt.answers.durations[i];
      if (quizAttempt.answers.choices[i]) {
        correctAnswers++;
      }
    }
  }
  return (
    <FullWidthSection extraClasses={["bg-black-100", "p-0"]}>
      <QuizCompletedLight
        endTime={String(quizAttempt?.endTime)}
        duration={duration}
        total={quizAttempt?.questions.length}
        correct={correctAnswers}
      />
    </FullWidthSection>
  );
}
