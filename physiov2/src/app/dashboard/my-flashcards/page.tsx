import { HeadingFive } from "@/components/Native/Heading/HeadingFive";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { FullWidthSection } from "@/components/Layout/Section/FullWidthSection/FullWidthSection";
import { ChevronRight, ChevronLeft } from "lucide-react";
import Tracker from "@/components/dashboard/my-dashboard/Tracker";
import Image from "next/image";
import CustomizedTooltip from "@/components/Common/Tooltip";

export default function Page() {
  return (
    <FullWidthSection extraClasses={["bg-black-100"]}>
      <div className="flex flex-col gap-5 px-[38px] py-8">
        <div>
          <div className="flex justify-between bg-blue-200 px-8 py-5">
            <HeadingFive>My Flashcards</HeadingFive>
            <div className="flex gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-purple-500">
                <ChevronLeft className="text-purple-500" />
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-purple-500">
                <ChevronRight className="text-purple-500" />
              </div>
            </div>
          </div>
          <div className="flex gap-5 bg-white px-8 py-5">
            <div className="w-1/3 rounded-xl border-4 border-black-100">
              <div className="p-5">
                <Image
                  width={0}
                  height={0}
                  unoptimized
                  className="h-56 w-full"
                  src={"/images/background1.jpg"}
                  alt="quiz"
                />
                <Paragraph textColor="text-black-900" extraClasses={["mt-4"]}>
                  Exercise Therapy
                </Paragraph>
                <Paragraph textColor="text-purple-900" textSize="text-xs">
                  15 questions left
                </Paragraph>
              </div>
            </div>
            <div className="w-1/3 rounded-xl border-4 border-black-100">
              <div className="p-5">
                <Image
                  width={0}
                  height={0}
                  unoptimized
                  className="h-56 w-full"
                  src={"/images/background1.jpg"}
                  alt="quiz"
                />
                <Paragraph textColor="text-black-900" extraClasses={["mt-4"]}>
                  Exercise Therapy
                </Paragraph>
                <Paragraph textColor="text-purple-900" textSize="text-xs">
                  15 questions left
                </Paragraph>
              </div>
            </div>
            <div className="w-1/3 rounded-xl border-4 border-black-100">
              <div className="p-5">
                <Image
                  width={0}
                  height={0}
                  unoptimized
                  className="h-56 w-full"
                  src={"/images/background1.jpg"}
                  alt="quiz"
                />
                <Paragraph textColor="text-black-900" extraClasses={["mt-4"]}>
                  Exercise Therapy
                </Paragraph>
                <Paragraph textColor="text-purple-900" textSize="text-xs">
                  15 questions left
                </Paragraph>
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-5">
          <div className="w-3/5 rounded-xl">
            <div className="flex items-center justify-between bg-blue-200 px-8 py-5">
              <HeadingFive>Performance over time</HeadingFive>
              <div className="relative inline-block w-64">
                <select className="focus:shadow-outline block w-full appearance-none rounded border border-gray-400 bg-white px-4 py-2 pr-8 leading-tight shadow hover:border-gray-500 focus:outline-none">
                  <option value="fd">fdsf</option>
                </select>
                <div className="text-gray-700 pointer-events-none absolute inset-y-0 right-0 flex items-center px-2">
                  <svg
                    className="fill-current h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 12l-4-4h8l-4 4z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="flex h-[460px] w-full justify-between bg-white p-8">
              <CustomizedTooltip id="performance-1" color="#F3A2D9">
                <div className="w-21 flex flex-col items-center gap-1">
                  <div className="relative h-full w-full rounded-bl-full rounded-br-full rounded-tl-full rounded-tr-full bg-black-200">
                    <div
                      data-tooltip-id="performance-1"
                      className="absolute bottom-0 left-0 h-40 w-full rounded-bl-full rounded-br-full rounded-tl-full rounded-tr-full bg-pink-200"
                    ></div>
                  </div>
                  <Paragraph
                    textSize="text-xs"
                    textColor="text-black-900"
                    extraClasses={["h-6"]}
                  >
                    Mar 12, 2024
                  </Paragraph>
                </div>
              </CustomizedTooltip>
              <CustomizedTooltip id="performance-2" color="#F3A2D9">
                <div className="w-21 flex flex-col items-center gap-1">
                  <div className="relative h-full w-full rounded-bl-full rounded-br-full rounded-tl-full rounded-tr-full bg-black-200">
                    <div
                      data-tooltip-id="performance-2"
                      className="absolute bottom-0 left-0 h-64 w-full rounded-bl-full rounded-br-full rounded-tl-full rounded-tr-full bg-pink-200"
                    ></div>
                  </div>
                  <Paragraph
                    textSize="text-xs"
                    textColor="text-black-900"
                    extraClasses={["h-6"]}
                  >
                    Mar 12, 2024
                  </Paragraph>
                </div>
              </CustomizedTooltip>
              <CustomizedTooltip id="performance-3" color="#F3A2D9">
                <div className="w-21 flex flex-col items-center gap-1">
                  <div className="relative h-full w-full rounded-bl-full rounded-br-full rounded-tl-full rounded-tr-full bg-black-200">
                    <div
                      data-tooltip-id="performance-3"
                      className="absolute bottom-0 left-0 h-40 w-full rounded-bl-full rounded-br-full rounded-tl-full rounded-tr-full bg-pink-200"
                    ></div>
                  </div>
                  <Paragraph
                    textSize="text-xs"
                    textColor="text-black-900"
                    extraClasses={["h-6"]}
                  >
                    Mar 12, 2024
                  </Paragraph>
                </div>
              </CustomizedTooltip>
              <CustomizedTooltip id="performance-4" color="#F3A2D9">
                <div className="w-21 flex flex-col items-center gap-1">
                  <div className="relative h-full w-full rounded-bl-full rounded-br-full rounded-tl-full rounded-tr-full bg-black-200">
                    <div
                      data-tooltip-id="performance-4"
                      className="absolute bottom-0 left-0 h-56 w-full rounded-bl-full rounded-br-full rounded-tl-full rounded-tr-full bg-pink-200"
                    ></div>
                  </div>
                  <Paragraph
                    textSize="text-xs"
                    textColor="text-black-900"
                    extraClasses={["h-6"]}
                  >
                    Mar 12, 2024
                  </Paragraph>
                </div>
              </CustomizedTooltip>
              <CustomizedTooltip id="performance-5" color="#F3A2D9">
                <div className="w-21 flex flex-col items-center gap-1">
                  <div className="relative h-full w-full rounded-bl-full rounded-br-full rounded-tl-full rounded-tr-full bg-black-200">
                    <div
                      data-tooltip-id="performance-5"
                      className="absolute bottom-0 left-0 h-40 w-full rounded-bl-full rounded-br-full rounded-tl-full rounded-tr-full bg-pink-200"
                    ></div>
                  </div>
                  <Paragraph
                    textSize="text-xs"
                    textColor="text-black-900"
                    extraClasses={["h-6"]}
                  >
                    Mar 12, 2024
                  </Paragraph>
                </div>
              </CustomizedTooltip>
            </div>
          </div>
          <div className="w-2/5 rounded-xl">
            <div className="flex items-center justify-between bg-blue-200 px-8 py-5">
              <HeadingFive>Activity Tracker</HeadingFive>
              <div className="relative inline-block">
                <select className=" focus:shadow-outline block w-full appearance-none rounded border border-gray-400 bg-white px-4 py-2 pr-8 leading-tight shadow hover:border-gray-500 focus:outline-none">
                  <option value="fd">February</option>
                </select>
                <div className="text-gray-700 pointer-events-none absolute inset-y-0 right-0 flex items-center px-2">
                  <svg
                    className="fill-current h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 12l-4-4h8l-4 4z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="flex h-[460px] w-full flex-col justify-between bg-white p-12">
              <Tracker />
            </div>
          </div>
        </div>
        <div>
          <div className="flex justify-between bg-blue-200 px-8 py-5">
            <HeadingFive>Saved Flashcards</HeadingFive>
            <div className="flex gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-purple-500">
                <ChevronLeft className="text-purple-500" />
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-purple-500">
                <ChevronRight className="text-purple-500" />
              </div>
            </div>
          </div>
          <div className="flex gap-5 bg-white px-8 py-5">
            <div className="w-1/3 rounded-xl border-4 border-black-100">
              <div className="p-5">
                <Image
                  width={0}
                  height={0}
                  unoptimized
                  className="h-56 w-full"
                  src={"/images/background1.jpg"}
                  alt="quiz"
                />
                <Paragraph textColor="text-black-900" extraClasses={["mt-4"]}>
                  Exercise Therapy
                </Paragraph>
                <Paragraph textColor="text-purple-900" textSize="text-xs">
                  15 questions left
                </Paragraph>
              </div>
            </div>
            <div className="w-1/3 rounded-xl border-4 border-black-100">
              <div className="p-5">
                <Image
                  width={0}
                  height={0}
                  unoptimized
                  className="h-56 w-full"
                  src={"/images/background1.jpg"}
                  alt="quiz"
                />
                <Paragraph textColor="text-black-900" extraClasses={["mt-4"]}>
                  Exercise Therapy
                </Paragraph>
                <Paragraph textColor="text-purple-900" textSize="text-xs">
                  15 questions left
                </Paragraph>
              </div>
            </div>
            <div className="w-1/3 rounded-xl border-4 border-black-100">
              <div className="p-5">
                <Image
                  width={0}
                  height={0}
                  unoptimized
                  className="h-56 w-full"
                  src={"/images/background1.jpg"}
                  alt="quiz"
                />
                <Paragraph textColor="text-black-900" extraClasses={["mt-4"]}>
                  Exercise Therapy
                </Paragraph>
                <Paragraph textColor="text-purple-900" textSize="text-xs">
                  15 questions left
                </Paragraph>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FullWidthSection>
  );
}
