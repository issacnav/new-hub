"use client";

import React, { useState, ChangeEvent } from "react";
import { HeadingFour } from "@/components/Native/Heading/HeadingFour";
import { Button } from "@/components/Native/Button/Button";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { useRouter } from "next/navigation";
import "./index.scss";

export interface QuizSettingProps {
  slug: string;
  questionsLength: number;
  userId: string;
  removeModal: () => void;
}

export function QuizSetting({
  slug,
  questionsLength,
  userId,
  removeModal,
}: QuizSettingProps) {
  const router = useRouter();
  const min = 0;
  const max = questionsLength;
  const middle = max > 0 ? Math.floor((min + max) / 2) : max;
  const [isOn, setIsOn] = useState(false);
  const [sliderValue, setSliderValue] = useState(middle);

  const handleToggle = () => {
    setIsOn((prev) => !prev);
  };

  const handleChangeSlider = (e: ChangeEvent<HTMLInputElement>) => {
    if (Number(e.target.value) === 0) {
      setSliderValue(1);
    } else {
      setSliderValue(parseInt(e.target.value));
    }
  };

  const handleStart = async () => {
    if (userId) {
      router.push(
        `/quiz/${slug}?isOn=${String(isOn)}&count=${String(sliderValue)}`,
      );
    }
    removeModal();
  };

  return (
    <div className="relative flex w-[300px] flex-col rounded-2xl border-4 border-blue-100 bg-white p-8 shadow-quiz-modal focus:outline-none md:w-[480px] lg:w-[896px]">
      {/*header*/}
      <div className="flex items-start justify-between rounded-t">
        <HeadingFour>Quiz Setting</HeadingFour>
      </div>
      {/*body*/}
      <div className="mt-8 flex flex-col items-start justify-between gap-2 lg:flex-row lg:items-center">
        <Paragraph
          textSize="text-base"
          textColor="text-black-500"
          extraClasses={["font-semibold"]}
        >
          Timer
        </Paragraph>
        <div
          className={`bg-purple-200 focus:shadow-purple-200 relative h-[48px] w-[100px] cursor-default rounded-full outline-none ${isOn ? "bg-purple-500/80" : "bg-purple-500/40"}`}
        >
          <input
            type="checkbox"
            checked={isOn}
            onChange={handleToggle}
            id="toggle"
            className="sr-only"
          />
          <label htmlFor="toggle" className="cursor-pointer">
            <span
              className={`bg-purple-400 ml-[4px] mt-[6px] block h-[36px] w-[36px] translate-x-0.5 rounded-full ${isOn ? "bg-purple-700" : "bg-purple-500"} transition-transform duration-100 will-change-transform ${
                isOn ? "translate-x-[56px]" : ""
              }`}
            />
          </label>
        </div>
      </div>
      <div className="mt-8 flex flex-col items-start justify-between gap-2 lg:flex-row lg:items-center">
        <Paragraph
          textSize="text-base"
          textColor="text-black-500"
          extraClasses={["font-semibold"]}
        >
          Maximum questions
        </Paragraph>
        <div className="hidden w-[418px] md:block">
          <div
            className="relative h-6 w-5"
            style={{
              transform: `translateX(${-2 + (400 / Number(max)) * sliderValue}px)`,
            }}
          >
            <span className="absolute left-1/2 inline-block min-h-6 min-w-6 -translate-x-1/2 rounded-full bg-blue-500 px-1 text-center text-white">
              {sliderValue}
            </span>
            <div className="absolute bottom-[-1px] left-2.5 -translate-x-1/2 transform">
              <div className="h-[5px] w-[5px] rotate-45 transform bg-blue-500"></div>
            </div>
          </div>
          <input
            type="range"
            className="slider h-1 w-full appearance-none rounded-md border-none outline-none"
            min="0"
            max={max}
            value={sliderValue}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              handleChangeSlider(e)
            }
            step="1"
            style={{
              background:
                max > 0
                  ? `linear-gradient(to right, #7240FD ${(100 / Number(max)) * sliderValue}%, #E5E5E5 0%)`
                  : "",
            }}
          />
          <div className="mt-1 flex justify-between">
            <span className="ml-1">0</span>
            <span>{max}</span>
          </div>
        </div>
        <div className="block w-[218px] md:hidden">
          <div
            className="relative h-6 w-5"
            style={{
              transform: `translateX(${-2 + (200 / Number(max)) * sliderValue}px)`,
            }}
          >
            <span className="absolute left-1/2 inline-block min-h-6 min-w-6 -translate-x-1/2 rounded-full bg-blue-500 px-1 text-center text-white">
              {sliderValue}
            </span>
            <div className="absolute bottom-[-1px] left-2.5 -translate-x-1/2 transform">
              <div className="h-1 w-1 rotate-45 transform bg-blue-500"></div>
            </div>
          </div>
          <input
            type="range"
            className="slider h-1 w-full appearance-none rounded-md border-none outline-none"
            min="0"
            max={max}
            value={sliderValue}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              handleChangeSlider(e)
            }
            step="1"
            style={{
              background:
                max > 0
                  ? `linear-gradient(to right, #7240FD ${(100 / Number(max)) * sliderValue}%, #E5E5E5 0%)`
                  : "",
            }}
          />
          <div className="mt-1 flex justify-between">
            <span className="ml-1">0</span>
            <span>{max}</span>
          </div>
        </div>
      </div>
      <div className="mb-4 mt-12 flex justify-center">
        <Button
          variant={"purple"}
          type="button"
          onClick={handleStart}
          extraClasses={[
            "!w-[265px]",
            "!h-[60px]",
            "!rounded-full",
            "!flex",
            "!items-center",
            "!justify-center",
            "!text-sm",
          ]}
        >
          Start Quiz
        </Button>
      </div>
    </div>
  );
}
