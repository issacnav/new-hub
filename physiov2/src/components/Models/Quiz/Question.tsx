"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import { Star, ChevronDown, XIcon, Check } from "lucide-react";
import { jakartaFont } from "@/fonts/jakarta";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import Image from "next/image";
import { Button } from "@/components/Native/Button/Button";
import { cn } from "@/utils/className";
import { FullQuizQuestionOption } from "@/db/types";
import { User } from "@prisma/client";
import { FullQuizQuestion } from "@/db/types";
import {
  updateQuizAttempt,
  completeQuizAttempt,
  createQuizAttempt,
} from "@/db/Quiz";
import { useRouter, useSearchParams } from "next/navigation";

export interface OptionProps {
  id: string;
  quizQuestionId: string;
  value: string;
}

interface QuestionProps {
  slug: string;
  user?: User;
}

export const Question = ({ slug, user }: QuestionProps) => {
  const searchParams = useSearchParams();
  const [questionCount, setQuestionCount] = useState<number>(0);
  const [isTimer, setIsTimer] = useState<Boolean>(false);
  const [id, setId] = useState("");
  const [questions, setQuestions] = useState<FullQuizQuestion[]>();
  const [isTestCompleted, setTestCompleted] = useState<Boolean>(false);
  const [point, setPoint] = useState<number>(0);
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [isCompleted, setCompleted] = useState<Boolean>(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Array<number>>([]);
  const [selected, setSelected] = useState<number>(-1);
  const [time, setTime] = useState<number>(0);
  const [show, setShow] = useState<Boolean>(false);
  const letters: { [key: number]: string } = {
    0: "A",
    1: "B",
    2: "C",
    3: "D",
  };
  const router = useRouter();

  useEffect(() => {
    let isOn = searchParams.get("isOn");
    let isTimerOn = false;
    if (isOn) {
      isTimerOn = isOn.valueOf() === "true";
      setIsTimer(isTimerOn);
    }
    let count = Number(searchParams.get("count"));
    setQuestionCount(count);
    createQuizAttempt(user?.id || "", isTimerOn, count, slug).then(
      (response) => {
        if (response) {
          setId(response.id);
          setQuestions([...response.questions]);
        }
      },
    );
  }, [questionCount, searchParams, isTimer, slug, user?.id]);

  const handleNext = useCallback(() => {
    const handleSetPoint = () => {
      let temp;
      if (
        selected !== -1 &&
        questions &&
        questions[questionIndex].options[selected].id ===
          questions[questionIndex].correctOptionId
      ) {
        temp = point + 2;
      } else {
        temp = point - 1;
      }
      setPoint(temp);
      return temp;
    };
    const addItem = (selected: number) => {
      const temp = [...selectedAnswers];
      temp.push(selected);
      setSelectedAnswers(temp);
    };
    const updateAnswer = async (pt: number) => {
      if (questions) {
        const response = await updateQuizAttempt(
          id,
          selected !== -1 &&
            questions[questionIndex].options[selected].id ===
              questions[questionIndex].correctOptionId,
          Math.floor(time),
          pt,
        );
      }
    };
    const completeTest = async () => {
      const response = await completeQuizAttempt(id);
    };
    const isCondition = questionCount > questionIndex + 1;
    const nextIndex = isCondition ? (prev: number) => prev + 1 : 0;
    if (isTestCompleted) {
      if (nextIndex === 0) {
        setCompleted(true);
        completeTest();
        router.push(`/quiz/${slug}/completed?id=${id}`);
      } else {
        setQuestionIndex(nextIndex);
        setSelected(-1);
        setShow(false);
        setTestCompleted(false);
        setTime(0);
      }
    } else {
      addItem(selected);
      setTestCompleted(true);
      const pt = handleSetPoint();
      updateAnswer(pt);
      setTime(30);
    }
  }, [
    questionIndex,
    questionCount,
    isTestCompleted,
    selected,
    questions,
    selectedAnswers,
    id,
    time,
    point,
    slug,
    router,
  ]);

  const handleSkip = useCallback(() => {
    const isCondition = questionCount > questionIndex + 1;
    const nextIndex = isCondition ? (prev: number) => prev + 1 : 0;
    if (nextIndex === 0) {
      setCompleted(true);
      setTime(0);
    } else {
      setQuestionIndex(nextIndex);
      setTime(0);
    }
  }, [questionCount, questionIndex]);

  useEffect(() => {
    if (isTimer && questions) {
      const timer = setTimeout(() => {
        let temp = time + 0.01;
        if (time > 30) {
          if (!isTestCompleted) {
            handleSkip();
          }
        } else {
          setTime(temp);
        }
      }, 10);
      if (isCompleted) {
        clearTimeout(timer);
      }
      return () => clearTimeout(timer);
    }
  }, [time, isTimer, isTestCompleted, isCompleted, handleSkip, questions]);

  return (
    <React.Fragment>
      <div className="sticky top-0">
        <div
          className="h-[5px] w-full "
          style={{
            background: `linear-gradient(to right, #7240FD ${(100 / 30) * time}%, #E5E5E5 0%)`,
          }}
        ></div>
      </div>
      <div className="mt-8 flex h-full flex-col items-center gap-4">
        {questions ? (
          <React.Fragment>
            <div className="hidden w-[90%] items-center justify-between gap-4 rounded-2xl bg-white p-6 shadow-md sm:flex lg:w-[72%]">
              <div className="flex w-[30%] items-center">
                <Image
                  className="rounded-full"
                  width={62}
                  height={62}
                  src={user?.image ? user.image : "/avatars/dentist1.jpg"}
                  alt="Rounded avatar"
                />
                <Paragraph
                  textSize="text-sm"
                  extraClasses={["ml-4", "font-bold"]}
                >
                  {user?.name}
                </Paragraph>
              </div>
              {isTimer && (
                <div className="flex w-[30%] flex-col items-center">
                  <Paragraph textSize="text-sm">Time remaining</Paragraph>
                  <Paragraph
                    textColor="text-black-900"
                    extraClasses={["font-bold", "text-[32px]"]}
                  >
                    00:
                    {30 - Math.floor(time) < 10
                      ? "0" + (30 - Math.floor(time))
                      : 30 - Math.floor(time)}
                  </Paragraph>
                </div>
              )}
              <div className="flex w-[30%] items-center justify-end">
                <Paragraph textSize="text-sm" extraClasses={["mr-4"]}>
                  {point} points
                </Paragraph>
                <div className="right-8 top-8 flex h-[44px] w-[44px] flex-row items-center justify-center gap-2 rounded-full bg-yellow-300 px-2 py-1">
                  <Star color="white" />
                </div>
              </div>
            </div>
            <div className="flex w-[90%] items-center justify-center gap-4 rounded-2xl bg-white p-6 shadow-md sm:hidden lg:w-[72%]">
              <div className="flex w-[50%] items-center">
                <Image
                  className="rounded-full"
                  width={30}
                  height={30}
                  src={user?.image ? user.image : "/avatars/dentist1.jpg"}
                  alt="Rounded avatar"
                />
                <Paragraph
                  textSize="text-sm"
                  extraClasses={["ml-4", "font-bold"]}
                >
                  {user?.name}
                </Paragraph>
              </div>
              <div className="flex w-[50%] items-center justify-end">
                <div className="right-8 top-8 flex h-[30px] w-[30px] flex-row items-center justify-center gap-2 rounded-full bg-yellow-300 px-2 py-1">
                  <Star color="white" />
                </div>
                <Paragraph
                  textSize="text-sm"
                  extraClasses={["ml-4", "font-bold"]}
                >
                  {point} points
                </Paragraph>
              </div>
            </div>
            <div className="flex w-[90%] items-center justify-between gap-4 rounded-2xl bg-white p-6 shadow-md sm:hidden lg:w-[72%]">
              <Paragraph textSize="text-sm" extraClasses={["font-bold"]}>
                Time remaining
              </Paragraph>
              <Paragraph
                textColor="text-black-900"
                extraClasses={["font-bold", "text-[20px]"]}
              >
                00:
                {30 - Math.floor(time) < 10
                  ? "0" + (30 - Math.floor(time))
                  : 30 - Math.floor(time)}
              </Paragraph>
            </div>
          </React.Fragment>
        ) : (
          <div className="hidden w-[90%] items-center justify-between gap-4 rounded-2xl bg-white p-6 shadow-md sm:flex lg:w-[72%]">
            <div className="w-full animate-pulse flex-row items-center justify-center space-x-1 rounded-xl">
              <div className="h-[60px] w-full rounded-md bg-black-200"></div>
            </div>
          </div>
        )}
        {questions ? (
          <div className="flex w-[90%] flex-col gap-4 rounded-2xl bg-white px-6 py-8 shadow-md lg:w-[72%]">
            <Paragraph textSize="text-xs">
              Question {questionIndex + 1} of {questionCount}
            </Paragraph>
            <div className="flex">
              <Paragraph
                textSize="text-base"
                textColor="text-black-500"
                extraClasses={["mb-4", "font-bold", "flex-grow"]}
              >
                {questions[questionIndex].question}
              </Paragraph>
              {/* {questions[questionIndex].thumbnail && (
                <Image
                  src=""
                  width={0}
                  height={0}
                  className="bg-black-250 h-64 min-w-64 rounded-lg"
                  alt="Question Image"
                />
              )} */}
            </div>
            {questions[questionIndex].options.map(
              (option: FullQuizQuestionOption, index: number) => {
                return (
                  <React.Fragment key={option.value}>
                    {isTestCompleted ? (
                      <React.Fragment>
                        <div
                          className={`flex w-full cursor-pointer flex-col justify-between gap-2 rounded-lg border-2 border-solid border-black-100 px-7 py-6 sm:flex-row ${questions[questionIndex].correctOptionId === option.id ? "bg-green-700" : index === selectedAnswers[questionIndex] ? "bg-pink-300" : "hover:bg-blue-200"} `}
                        >
                          {questions[questionIndex].correctOptionId ===
                          option.id ? (
                            <Paragraph
                              extraClasses={[
                                "flex",
                                "items-center",
                                `${questions[questionIndex].correctOptionId === option.id ? "text-white" : index === selectedAnswers[questionIndex] ? "text-white" : ""}`,
                              ]}
                            >
                              <div className="mr-6 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-white">
                                <Check />
                              </div>
                              {option.value}
                            </Paragraph>
                          ) : index === selectedAnswers[questionIndex] ? (
                            <Paragraph
                              extraClasses={[
                                "flex",
                                "items-center",
                                `${questions[questionIndex].correctOptionId === option.id ? "text-white" : index === selectedAnswers[questionIndex] ? "text-white" : ""}`,
                              ]}
                            >
                              <div className="mr-6 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-white">
                                <XIcon />
                              </div>{" "}
                              {option.value}
                            </Paragraph>
                          ) : (
                            <Paragraph
                              extraClasses={[
                                "flex",
                                "items-center",
                                `${questions[questionIndex].correctOptionId === option.id ? "text-white" : index === selectedAnswers[questionIndex] ? "text-white" : ""}`,
                              ]}
                            >
                              <div className="mr-6 flex h-8 w-8 items-center justify-center rounded-full border-2 border-black-250 bg-black-250">
                                <Paragraph>{letters[index]}</Paragraph>
                              </div>
                              {option.value}
                            </Paragraph>
                          )}

                          {questions[questionIndex].correctOptionId ===
                            option.id &&
                            isTestCompleted && (
                              <div
                                className={`flex w-[220px] items-center justify-between rounded-md border-2 border-white bg-transparent px-2 text-[10px] font-bold`}
                                onClick={() => {
                                  setShow((prev) => !prev);
                                }}
                              >
                                <Paragraph extraClasses={["text-white"]}>
                                  Show explanation
                                </Paragraph>
                                <ChevronDown
                                  className={`${show ? "scale-y-[-1]" : ""} text-white`}
                                />
                              </div>
                            )}
                        </div>
                        {show &&
                        questions[questionIndex].correctOptionId ===
                          option.id ? (
                          <div
                            className={`w-full cursor-pointer rounded-lg border-2 border-solid border-black-100 bg-black-200 p-4`}
                          >
                            <div className="mb-4 flex items-center justify-between">
                              <Paragraph
                                extraClasses={["font-bold", "text-[24px]"]}
                              >
                                Full explanation
                              </Paragraph>
                              <Button
                                variant={"default"}
                                type="button"
                                extraClasses={["m-0", "!p-0"]}
                                onClick={() => {
                                  setShow(false);
                                }}
                              >
                                <XIcon />
                              </Button>
                            </div>
                            <Paragraph extraClasses={["w-[80%]"]}>
                              {questions[questionIndex].explanation}
                            </Paragraph>
                          </div>
                        ) : null}
                      </React.Fragment>
                    ) : (
                      <div
                        className={`flex w-full cursor-pointer justify-between rounded-lg border-2 border-solid border-black-100 px-7 py-6 hover:border-black-300 hover:bg-blue-200 ${index === selected ? "border-black-300" : ""}`}
                        onClick={() => {
                          setSelected(index);
                        }}
                      >
                        <Paragraph extraClasses={["flex", "items-center"]}>
                          <div
                            className={`mr-6 flex h-8 w-8 items-center justify-center rounded-full border-2 border-black-200 bg-black-200 ${index === selected ? "border-black-500 bg-black-500" : ""}`}
                          >
                            <Paragraph
                              textColor={`${index === selected ? "text-white" : "text-black-400"}`}
                            >
                              {letters[index]}
                            </Paragraph>
                          </div>
                          {option.value}
                        </Paragraph>
                      </div>
                    )}
                  </React.Fragment>
                );
              },
            )}
          </div>
        ) : (
          <div className="flex w-[90%] flex-col gap-4 rounded-2xl bg-white px-6 py-8 shadow-md lg:w-[72%]">
            <div className="animate-pulse flex-row items-center justify-center space-x-1 rounded-xl">
              <div className="h-6 w-28 rounded-md bg-black-200"></div>
            </div>
            <div className="animate-pulse flex-row items-center justify-center space-x-1 rounded-xl">
              <div className="flex flex-col gap-4">
                <div className="h-[60px] w-full rounded-md bg-black-200"></div>
                <div className="mt-4 h-20 w-full rounded-md bg-black-200"></div>
                <div className="h-20 w-full rounded-md bg-black-200"></div>
                <div className="h-20 w-full rounded-md bg-black-200"></div>
                <div className="h-20 w-full rounded-md bg-black-200"></div>
              </div>
            </div>
          </div>
        )}
        <div className="mt-4 flex flex-col justify-center">
          <Button
            type="button"
            variant={"purple"}
            onClick={handleNext}
            extraClasses={["!w-[265px]", "!p-4"]}
          >
            Next Question
          </Button>
          <div
            onClick={handleSkip}
            className={cn(
              jakartaFont.className,
              "mb-[32px] mt-4 w-[265px] cursor-pointer border-none text-center text-purple-500",
            )}
          >
            Skip
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};
