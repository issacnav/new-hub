"use client";

import { Button } from "@/components/Native/Button/Button";
import { HeadingFive } from "@/components/Native/Heading/HeadingFive";
import { HeadingThree } from "@/components/Native/Heading/HeadingThree";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { UpdateUserDeckErrors, updateUserDeck } from "@/db/UserDeck";
import { answerWithUnits } from "@/db/UserDeck/schema";
import { cn } from "@/utils/className";
import { UserDeck } from "@prisma/client";
import { CheckIcon } from "lucide-react";
import { ChangeEvent, useEffect, useState } from "react";
import { useFormState } from "react-dom";

const initData: UpdateUserDeckErrors = {
  errors: {
    answerWith: "",
    shuffle: "",
    starred: "",
  }
}

export const SettingsForm = ({ deck }: { deck?: UserDeck | null }) => {
  // console.log(deck);
  const [isShuffleChecked, setIsShuffleChecked] = useState(deck?.shuffle ?? false);
  const [isStarredChecked, setIsStarredChecked] = useState(deck?.starredOnly ?? false);
  const [questionFormat, setQuestionFormat] =
    useState<(typeof answerWithUnits)[number]>(deck?.answerWithDefinition ? "definition" : "term");

  const handleShuffleToggle = (event: ChangeEvent<HTMLInputElement>) => {
    setIsShuffleChecked(event.target.checked);
  };

  const handleStarredToggle = (event: ChangeEvent<HTMLInputElement>) => {
    setIsStarredChecked(event.target.checked);
  };

  const handleQuestionFormatChange = (event: ChangeEvent<HTMLInputElement>) => {
    setQuestionFormat(event.target.value as (typeof answerWithUnits)[number]);
  };

  const [state, action] = useFormState(updateUserDeck, initData)


  // useEffect(() => {
  //   console.log(state)
  // }, [state])

  return (
    <form action={action} className="flex flex-col items-center justify-center gap-4 bg-black-100 align-top">
      <div className="flex h-fit w-full flex-col justify-center gap-4 rounded-2xl bg-white p-10">
        <HeadingThree>Settings</HeadingThree>
        <div className="flex flex-col gap-4">
          <HeadingFive>Question Format</HeadingFive>
          <input type="text" name="id" id="id" hidden readOnly value={deck?.id} />
          <div className="flex items-center justify-start gap-16">
            {answerWithUnits.map((format) => {
              return (
                <label
                  key={format}
                  htmlFor={`answerWith${format}`}
                  className="flex flex-row-reverse items-center justify-start gap-2"
                >
                  <Paragraph>
                    {format === "term"
                      ? "Answer with Term"
                      : "Answer with Definition"}
                  </Paragraph>
                  <input
                    className=""
                    type="radio"
                    id={`answerWith${format}`}
                    name="answerWith"
                    hidden
                    value={format}
                    checked={questionFormat === format}
                    onChange={handleQuestionFormatChange}
                  />
                  <div
                    className={cn(
                      "flex h-7 w-7 items-center justify-center rounded-lg transition-colors",
                      questionFormat === format
                        ? "bg-purple-500"
                        : "border-2 border-purple-500 bg-white",
                    )}
                  >
                    <CheckIcon className={cn("text-white")} />
                  </div>
                </label>
              );
            })}
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <HeadingFive>Learning Options</HeadingFive>
          <div className="flex items-center justify-start gap-16">
            <label
              htmlFor="starred"
              className="flex flex-row-reverse items-center justify-start gap-2"
            >
              <Paragraph>Study starred terms only</Paragraph>
              <input
                className=""
                type="checkbox"
                id="starred"
                name="starred"
                hidden
                checked={isStarredChecked}
                onChange={handleStarredToggle}
              />
              <div
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-lg transition-colors",
                  isStarredChecked
                    ? "bg-purple-500"
                    : "border-2 border-purple-500 bg-white",
                )}
              >
                <CheckIcon className={cn("text-white")} />
              </div>
            </label>
            <label
              htmlFor="shuffle"
              className="flex flex-row-reverse items-center justify-start gap-2"
            >
              <Paragraph>Shuffle terms</Paragraph>
              <input
                className=""
                type="checkbox"
                id="shuffle"
                name="shuffle"
                hidden
                checked={isShuffleChecked}
                onChange={handleShuffleToggle}
              />
              <div
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-lg transition-colors",
                  isShuffleChecked
                    ? "bg-purple-500"
                    : "border-2 border-purple-500 bg-white",
                )}
              >
                <CheckIcon className={cn("text-white")} />
              </div>
            </label>
          </div>
        </div>

        <Button type="submit" variant="purple" extraClasses={[""]}>
          Save Options
        </Button>

      </div>
    </form>
  );
};
