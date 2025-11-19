"use client";

import { ContainedWidthSection } from "@/components/Layout/Section/ContainedWidthSection/ContainedWidthSection";
import { useEffect, useRef, useState } from "react";
import lottie from "lottie-web";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { HeadingTwo } from "@/components/Native/Heading/HeadingTwo";
import Image from "next/image";
import { Button } from "@/components/Native/Button/Button";
import { Footer } from "@/components/Layout/Footer/Footer";
import { HeadingThree } from "@/components/Native/Heading/HeadingThree";
import Fireworks from "react-canvas-confetti/dist/presets/fireworks";
import { motion } from "framer-motion";

const variants = {
  hidden: { opacity: 0, x: -500, y: 0 },
  enter: { opacity: 1, x: 0, y: 0 },
};

interface QuizCompletedLightProps {
  endTime: string;
  duration: number;
  total: number;
  correct: number;
}

export const QuizCompletedLight = ({
  endTime,
  duration,
  total,
  correct,
}: QuizCompletedLightProps) => {
  const animationContainer = useRef(null);
  const [run, setRun] = useState(true);
  const [time, setTime] = useState<number>(0);

  useEffect(() => {
    let animationInstance: any;

    if (animationContainer.current) {
      animationInstance = lottie.loadAnimation({
        container: animationContainer.current as Element,
        renderer: "svg",
        loop: true,
        autoplay: true,
        path: "/lottie/Cup.json",
      });
    }

    return () => {
      if (animationInstance) {
        animationInstance.destroy();
      }
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      let temp = time + 1;
      if (time > 20) {
        setRun(false);
        clearTimeout(timer);
      } else {
        setTime(temp);
      }
    }, 100);

    return () => {
      clearTimeout(timer);
    };
  }, [time]);

  return (
    <motion.main
      variants={variants}
      initial="hidden"
      animate="enter"
      transition={{ type: "linear" }}
    >
      <div className="bg-blue-100">
        <div className="h-screen">
          {run && <Fireworks autorun={{ speed: 1.5 }} />}
          <ContainedWidthSection extraClasses={["py-8"]}>
            <div className="flex flex-col items-center justify-center">
              <div
                ref={animationContainer}
                className="h-40 w-40 rounded-full border-[1px] border-gray-500 bg-white p-4"
              ></div>
              <Paragraph
                textColor="text-gray-200"
                textSize="text-xs"
                extraClasses={["mt-2"]}
              >
                COMPLETED
              </Paragraph>
              <HeadingTwo>Exercise Therapy</HeadingTwo>
              <Paragraph textColor="text-black-400">
                {new Date(endTime).toLocaleString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "2-digit",
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: true,
                })}
              </Paragraph>
              <div className="mt-8 flex w-full gap-6">
                <div className="flex w-1/3 flex-col rounded-lg bg-white">
                  <div className="h-3 w-full rounded-t-lg bg-green-500"></div>
                  <div className=" relative flex overflow-hidden">
                    <div className="flex-grow flex-col gap-1 p-8">
                      <HeadingThree>Duration</HeadingThree>
                      <Paragraph>
                        {Math.floor(duration / 60)}m {duration % 60}s
                      </Paragraph>
                    </div>
                    <Image
                      alt="timer"
                      src="/images/timer.svg"
                      width={0}
                      height={0}
                      className="absolute -bottom-[41px] -right-6 h-auto w-auto"
                    />
                  </div>
                </div>
                <div className="flex w-1/3 flex-col rounded-lg bg-white">
                  <div className="h-3 w-full rounded-t-lg bg-purple-500"></div>
                  <div className=" relative flex overflow-hidden">
                    <div className="flex-grow flex-col gap-1 p-8">
                      <HeadingThree>{total}</HeadingThree>
                      <Paragraph>Total Questions</Paragraph>
                    </div>
                    <Image
                      alt="question mark"
                      src="/images/questionmark.svg"
                      width={0}
                      height={0}
                      className="absolute -bottom-8 -right-4 h-auto w-auto"
                    />
                  </div>
                </div>
                <div className="flex w-1/3 flex-col rounded-lg bg-white">
                  <div className="h-3 w-full rounded-t-lg bg-pink-200"></div>
                  <div className=" relative flex overflow-hidden">
                    <div className="flex-grow flex-col gap-1 p-8">
                      <HeadingThree>{correct}</HeadingThree>
                      <Paragraph>Correct Answers</Paragraph>
                    </div>
                    <Image
                      alt="cup"
                      src="/images/cup.svg"
                      width={0}
                      height={0}
                      className="absolute -bottom-[18px] -right-[10px] h-auto w-auto"
                    />
                  </div>
                </div>
              </div>
              <div className="mt-16 flex gap-3">
                <Button
                  type="link"
                  href="/flashcard"
                  variant={"purple"}
                  extraClasses={[
                    "!w-[200px]",
                    "text-center",
                    "!py-4",
                    "!rounded-xl",
                  ]}
                >
                  Share
                </Button>
                <Button
                  type="link"
                  href="/quiz"
                  variant={"white"}
                  extraClasses={[
                    "!w-[200px]",
                    "text-center",
                    "!py-4",
                    "!border-2",
                    "!border-gray-400",
                    "!rounded-xl",
                  ]}
                >
                  Done
                </Button>
              </div>
            </div>
          </ContainedWidthSection>
        </div>
        <Footer />
      </div>
    </motion.main>
  );
};
