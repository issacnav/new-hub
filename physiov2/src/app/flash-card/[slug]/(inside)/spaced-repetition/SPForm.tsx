"use client";
import { Button } from "@/components/Native/Button/Button";
import { HeadingFive } from "@/components/Native/Heading/HeadingFive";
import { HeadingFour } from "@/components/Native/Heading/HeadingFour";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import Link from "next/link";
import { CheckBox } from "./CheckBox";
import { SPTimeInput } from "./SPTimeInput";
import { useFormState } from "react-dom";
import { SpacedRepetitionErrors, startSpacedRepetition } from "@/db/Flashcard";
import { useEffect } from "react";

const init: SpacedRepetitionErrors = {
  errors: {
    examDate: "",
    perDay: "",
    veryHardAmount: "",
    hardAmount: "",
    mediumAmount: "",
    easyAmount: "",
    veryHardUnit: "",
    hardUnit: "",
    mediumUnit: "",
    easyUnit: "",
    hasFlashcards: "",
    hasMultipleChoice: "",
    hasWritten: "",
    hasBoolean: "",
    shuffleTerms: "",
    smartGrading: "",
    soundEffects: "",
    backgroundMusic: "",
    slug: "",
  },
};
export const SPForm = ({ slug, userId }: { slug: string; userId: string }) => {
  const [state, action] = useFormState(startSpacedRepetition, init);

  //   useEffect(() => {
  //     console.log("state", state);
  //   }, [state]);
  return (
    <form
      className="flex flex-col items-center justify-center gap-4 bg-black-100 p-4 align-top lg:p-0"
      action={action}
    >
      <input type="hidden" name="slug" value={slug} className="hidden" />
      <input type="hidden" name="userId" value={userId} className="hidden" />
      <div className="flex flex-row items-start justify-between gap-4 rounded-2xl bg-purple-900 p-10">
        <div className="basis-4/5">
          <HeadingFour extraClasses={["text-white"]}>
            Spaced Repetition
          </HeadingFour>
          <Paragraph textColor="text-white">
            Spaced repetition is a learning technique that involves increasing
            intervals of time between subsequent reviews of previously learned
            material in order to exploit the psychological spacing effect.{" "}
            <Link href="/about/spaced-repetition" className="font-semibold">
              Keep Reading
            </Link>
          </Paragraph>
        </div>
        <div className="flex basis-1/5 flex-col items-center gap-4">
          <Button
            type="submit"
            variant="white"
            extraClasses={["grow !w-full flex justify-center"]}
          >
            Start
          </Button>
          <Link
            href="/about/spaced-repetition#watch"
            className="whitespace-nowrap text-sm font-bold text-white"
          >
            Watch Tutorial
          </Link>
        </div>
      </div>
      <div className="flex h-fit w-full flex-col items-start justify-between gap-4 rounded-2xl bg-white p-10">
        <div className="flex w-full flex-col">
          <div className="flex w-full items-center justify-between">
            <HeadingFive>
              <label htmlFor="examDate">When is your Exam?</label>
            </HeadingFive>
            <input
              type="date"
              name="examDate"
              id="examDate"
              defaultValue={new Date().toISOString().split("T")[0]}
              className=""
            />
          </div>

          {state.errors.examDate && (
            <Paragraph textColor="text-red-500" textSize="text-xs">
              {state.errors.examDate}
            </Paragraph>
          )}
        </div>
        <div className="flex w-full flex-col pt-8">
          <div className="flex w-full items-center justify-between">
            <HeadingFive>
              <label htmlFor="perDay">
                How many new cards do you want to see per day?
              </label>
            </HeadingFive>
            <input
              type="number"
              name="perDay"
              id="perDay"
              defaultValue={10}
              className=""
            />
          </div>
          {state.errors.perDay && (
            <Paragraph textColor="text-red-500" textSize="text-xs">
              {state.errors.perDay}
            </Paragraph>
          )}
        </div>
        <div className="flex w-full flex-col items-start pt-8">
          <HeadingFive>
            <span>What do you want the time intervals to be?</span>
          </HeadingFive>
          <div className="flex w-full flex-col gap-4 pt-4">
            <SPTimeInput
              variant="veryHard"
              amountError={state.errors.veryHardAmount}
              unitError={state.errors.veryHardUnit}
            />
            <SPTimeInput
              variant="hard"
              amountError={state.errors.hardAmount}
              unitError={state.errors.hardUnit}
            />
            <SPTimeInput
              variant="medium"
              amountError={state.errors.mediumAmount}
              unitError={state.errors.mediumUnit}
            />
            <SPTimeInput
              variant="easy"
              amountError={state.errors.easyAmount}
              unitError={state.errors.easyUnit}
            />
          </div>
        </div>
        <div className="flex w-full flex-col items-start pt-8">
          <HeadingFive>
            <span>Question Type</span>
          </HeadingFive>
          <div className="flex w-full flex-row flex-wrap gap-16 pt-4">
            <CheckBox
              name="hasFlashcards"
              title="Flashcards"
              error={state.errors.hasFlashcards}
            />
            <CheckBox
              name="hasMultipleChoice"
              title="Multiple Choice"
              error={state.errors.hasMultipleChoice}
            />
            <CheckBox
              name="hasWritten"
              title="Written"
              defaultChecked={false}
              error={state.errors.hasWritten}
            />
            <CheckBox
              name="hasBoolean"
              title="True & False"
              defaultChecked={false}
              error={state.errors.hasBoolean}
            />
          </div>
        </div>
        <div className="flex w-full flex-col items-start pt-8">
          <HeadingFive>
            <span>Learning Options</span>
          </HeadingFive>
          <div className="flex w-full flex-row flex-wrap gap-16 pt-4">
            <CheckBox
              name="shuffleTerms"
              title="Shuffle Terms"
              defaultChecked={false}
              error={state.errors.shuffleTerms}
            />
            <CheckBox
              name="smartGrading"
              title="Smart Grading"
              defaultChecked={false}
              error={state.errors.smartGrading}
            />
          </div>
        </div>
        <div className="flex w-full flex-col items-start gap-6 pt-8">
          <HeadingFive>
            <span>Audio</span>
          </HeadingFive>
          <div className="flex w-full items-center justify-between">
            <Paragraph>
              <label htmlFor="soundEffects">Sound effects</label>
            </Paragraph>
            <input
              type="checkbox"
              name="soundEffects"
              id="soundEffects"
              defaultChecked={true}
            />
          </div>
          <div className="flex w-full items-center justify-between">
            <Paragraph>
              <label htmlFor="backgroundMusic">Background Music</label>
            </Paragraph>
            <select
              name="backgroundMusic"
              id="backgroundMusic"
              className="min-w-[180px]"
              defaultValue={"none"}
            >
              <option value="none">None</option>
            </select>
          </div>
        </div>
      </div>
    </form>
  );
};
