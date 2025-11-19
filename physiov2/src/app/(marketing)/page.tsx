"use client";

import { useState } from "react";
import Lottie from "lottie-react";
import { Pill } from "@/components/Common/Pill/Pill";
import { ContainedWidthSection } from "@/components/Layout/Section/ContainedWidthSection/ContainedWidthSection";
import { FullWidthSection } from "@/components/Layout/Section/FullWidthSection/FullWidthSection";
import { Button } from "@/components/Native/Button/Button";
import { HeadingFive } from "@/components/Native/Heading/HeadingFive";
import { HeadingFour } from "@/components/Native/Heading/HeadingFour";
import { HeadingOne } from "@/components/Native/Heading/HeadingOne";
import { HeadingThree } from "@/components/Native/Heading/HeadingThree";
import { HeadingTwo } from "@/components/Native/Heading/HeadingTwo";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Timer,
  MessageCircleMore,
  NotebookPen,
  LineChart,
} from "lucide-react";
import Image from "next/image";
import HiMascot from "@/components/lottie/Hi.json";
import "./app.css";

export default function Home() {
  const faqs = [
    "Who can benefit from using Physiohub?",
    "How often is the content updated?",
    "Do I need to create an account to use the platform?",
    "Who can benefit from using Physiohub?",
    "Is there a subscription fee to use the platform?",
    "How do you handle user data and privacy?",
    "Can I suggest topics or features for the platform?",
    "What should I do if I encounter technical issues on the platform?",
  ];

  const [openFaqs, setOpenFaqs] = useState([
    false,
    false,
    false,
    false,
    false,
    false,
    false,
  ]);

  return (
    <main>
      <FullWidthSection
        extraClasses={[
          "flex",
          "flex-col",
          "justify-center",
          "items-center",
          "w-full",
        ]}
      >
        <div className="flex h-[calc(100vh-32px)] w-full md:h-[550px] lg:h-[600px] xl:h-[calc(100vh-32px)]">
          <Image
            src="/images/Top.svg"
            width={0}
            height={0}
            className="absolute left-0 top-0 -z-10 h-full w-full"
            alt="top grid background"
          />
          <div className="mt-8 w-0 md:w-[400px] lg:w-[500px]">
            <Image
              src="/images/left.svg"
              alt="left"
              width={0}
              height={0}
              className="mt-8 w-full md:mt-24 md:h-[300px] lg:mt-12 lg:h-[500px]"
              priority
            />
          </div>
          <div className="mt-16 flex flex-grow flex-col items-center gap-8 p-4 md:mt-24 md:gap-8 md:p-0 lg:gap-8">
            <div className="rounded-full bg-white p-4 drop-shadow-[0_5px_5px_#E9E6FF]">
              <Image
                src="/images/icon.svg"
                alt="icon"
                width={0}
                height={0}
                className="h-8 w-8"
              />
            </div>
            <HeadingOne
              extraClasses={[
                "text-center",
                "hidden xl:block",
                "text-[72px]",
                "leading-[97px]",
              ]}
            >
              A place to level up your{" "}
              <span className="text-purple-500">Physiotherapy</span> game
            </HeadingOne>
            <HeadingOne
              extraClasses={[
                "text-center",
                "hidden lg:block xl:hidden",
                "text-[48px]",
              ]}
            >
              A place to level up your{" "}
              <span className="text-purple-500">Physiotherapy</span> game
            </HeadingOne>
            <HeadingTwo
              extraClasses={[
                "text-center",
                "max-w-screen-md",
                "hidden md:block lg:hidden",
                "!text-[32px]",
                "leading-[48px]",
              ]}
            >
              A place to level up your <br></br>
              <span className="text-purple-500">Physiotherapy</span> game
            </HeadingTwo>
            <HeadingFour
              extraClasses={[
                "text-center",
                "max-w-screen-md",
                "sm:hidden md:hidden lg:hidden",
              ]}
            >
              A place to level up your <br></br>
              <span className="text-purple-500">Physiotherapy</span> game
            </HeadingFour>
            <Paragraph
              textSize="text-xs"
              textColor="text-black-400"
              extraClasses={["text-center"]}
            >
              Maximize your physiotherapy skills with our expert-led courses and
              tailored resources.
            </Paragraph>
            <div className="flex flex-col justify-center gap-2 md:flex-row">
              <Button
                type="link"
                href="/flash-card"
                variant={"purple"}
                extraClasses={["!w-[200px]", "text-center", "!py-3"]}
              >
                Learn with flashcards
              </Button>
              <Button
                type="link"
                href="/quiz"
                variant={"white"}
                extraClasses={[
                  "!w-[200px]",
                  "text-center",
                  "!py-3",
                  "!border-[2px]",
                  "!border-gray-400",
                  "drop-shadow-[0_3px_3px_#E8E5FF66]",
                ]}
              >
                Complete a Quiz
              </Button>
            </div>
          </div>
          <div className="w-0 md:w-[400px] lg:w-[500px]">
            <Image
              src="/images/right.svg"
              alt="right image 1"
              width={0}
              height={0}
              className="mt-8 w-full md:mt-32 md:h-[300px] lg:mt-20 lg:h-[500px]"
            />
          </div>
        </div>
        <div className="w-full bg-gray-100">
          <ContainedWidthSection
            extraClasses={[
              "bg-transparent",
              "flex",
              "flex-col",
              "gap-6",
              "justify-center",
              "items-center",
              "px-4",
              "md:px-8",
              "lg:px-16",
              "py-16",
              "lg:py-32",
            ]}
          >
            <div className="flex w-full gap-2">
              <div className="justify-start">
                <Paragraph textSize="text-xs" textColor="text-gray-200">
                  OVER 200+ RESOURCES
                </Paragraph>
                <div className="mt-3 flex flex-col gap-8 lg:flex-row">
                  <HeadingTwo
                    extraClasses={[
                      "w-full",
                      "lg:w-1/2",
                      "hidden",
                      "md:block",
                      "leading-[52px]",
                    ]}
                  >
                    Revolutionize your physiotherapy learning experience
                  </HeadingTwo>
                  <HeadingThree
                    extraClasses={[
                      "w-full",
                      "lg:w-1/2",
                      "block",
                      "md:hidden",
                      "leading-10",
                    ]}
                  >
                    Revolutionize your physiotherapy learning experience
                  </HeadingThree>
                  <Paragraph
                    textColor="text-black-400"
                    extraClasses={["w-full", "lg:w-1/2"]}
                  >
                    Physiohub is a learning platform designed to help budding
                    physiotherapists perfect their craft and become industry
                    experts. Our platform uses interactive tools such as
                    flashcards, quiz, and over 100+ articles to help pace up
                    your physio journey.
                  </Paragraph>
                </div>
              </div>
            </div>
            <div className="mt-12 hidden w-full rounded-[20px] border-[2px] border-gray-400 bg-white shadow-custom-combined lg:flex">
              <div className="w-1/2 px-4 py-8 md:pb-14 md:pl-12 md:pt-12">
                <Paragraph textColor="text-gray-200" textSize="text-xs">
                  NO SIGN UP REQUIRED
                </Paragraph>
                <Paragraph
                  textColor="text-purple-500"
                  extraClasses={[
                    "mt-2",
                    "text-[32px]",
                    "font-bold",
                    "hidden",
                    "lg:block",
                  ]}
                >
                  Learn with <br></br> Flash Cards
                </Paragraph>
                <Paragraph
                  textColor="text-purple-500"
                  extraClasses={[
                    "mt-4",
                    "text-[32px]",
                    "font-bold",
                    "block",
                    "lg:hidden",
                  ]}
                >
                  Learn with Flash Cards
                </Paragraph>
                <Paragraph
                  textColor="text-black-400"
                  textSize="text-sm"
                  extraClasses={["mt-16"]}
                >
                  Master key concepts and terms with our interactive flashcards.
                  <br></br>A perfect tool for quick revisions and reinforcing
                  your learning, making complex information easy to remember.
                </Paragraph>
                <div className="mt-6 flex gap-4">
                  <Check className="rounded-full bg-blue-100 p-1 text-purple-500" />
                  <Paragraph textColor="text-black-400" textSize="text-sm">
                    1000+ pre made flashcard
                  </Paragraph>
                </div>
                <div className="mt-5 flex gap-4">
                  <Check className="rounded-full bg-blue-100 p-1 text-purple-500" />
                  <Paragraph textColor="text-black-400" textSize="text-sm">
                    Effortless Memorization with spaced repetition
                  </Paragraph>
                </div>
                <div className="mt-8">
                  <Button
                    type="link"
                    href="/flash-card"
                    variant={"purple"}
                    extraClasses={["!w-[200px]", "text-center", "!py-3"]}
                  >
                    Learn with flashcards
                  </Button>
                </div>
              </div>
              <div className="relative z-10 w-1/2">
                <Image
                  src="/images/muscle.svg"
                  width={0}
                  height={0}
                  alt="foot image"
                  className="absolute right-[5px] top-0 z-20 -mr-8 h-[272px] w-full rounded-[20px] md:h-[492px] lg:h-full"
                ></Image>
                <Image
                  src="/images/grid2.svg"
                  width={0}
                  height={0}
                  className="absolute left-0 top-0 -z-10 h-full w-full opacity-50"
                  alt="grid"
                />
                <Image
                  src="/images/stargroup.svg"
                  width={0}
                  height={0}
                  alt="star image 1"
                  className="absolute right-[500px] top-[150px] z-20 h-8 w-8"
                ></Image>
                <Image
                  src="/images/purplestar.svg"
                  width={25}
                  height={25}
                  alt="star image 2"
                  className="absolute bottom-[100px] right-[115px] z-20"
                ></Image>
              </div>
            </div>
            <div className="mt-12 flex w-full flex-col rounded-[20px] border-[2px] border-gray-400 bg-white shadow-custom-combined lg:hidden">
              <div className="w-full px-4 py-8 md:p-12">
                <Paragraph textColor="text-gray-200" textSize="text-xs">
                  NO SIGN UP REQUIRED
                </Paragraph>
                <Paragraph
                  textColor="text-purple-500"
                  extraClasses={[
                    "mt-2",
                    "text-[32px]",
                    "font-bold",
                    "hidden",
                    "lg:block",
                  ]}
                >
                  Learn with <br></br> Flash Cards
                </Paragraph>
                <Paragraph
                  textColor="text-purple-500"
                  extraClasses={[
                    "mt-4",
                    "text-[32px]",
                    "font-bold",
                    "block",
                    "lg:hidden",
                  ]}
                >
                  Learn with Flash Cards
                </Paragraph>
                <Paragraph
                  textColor="text-black-400"
                  textSize="text-sm"
                  extraClasses={["mt-16"]}
                >
                  Master key concepts and terms with our interactive flashcards.
                  <br></br>A perfect tool for quick revisions and reinforcing
                  your learning, making complex information easy to remember.
                </Paragraph>
                <div className="mt-4 flex gap-4">
                  <Check className="rounded-full bg-blue-100 p-1 text-purple-500" />
                  <Paragraph textColor="text-black-400" textSize="text-sm">
                    1000+ pre made flashcard
                  </Paragraph>
                </div>
                <div className="mt-4 flex gap-4">
                  <Check className="rounded-full bg-blue-100 p-1 text-purple-500" />
                  <Paragraph textColor="text-black-400" textSize="text-sm">
                    Effortless Memorization with spaced repetition
                  </Paragraph>
                </div>
                <div className="mt-8">
                  <Button
                    type="link"
                    href="/flash-card"
                    variant={"purple"}
                    extraClasses={["!w-[200px]", "text-center", "!py-3"]}
                  >
                    Learn with flashcards
                  </Button>
                </div>
              </div>
              <div className="relative z-10 w-full">
                <Image
                  src="/images/muscle.svg"
                  width={0}
                  height={0}
                  alt="foot image"
                  className="z-20 -mr-8 h-[272px] w-full rounded-[20px] md:h-[492px] lg:h-full"
                ></Image>
              </div>
            </div>
            <div className="flex flex-col gap-8 lg:flex-row">
              <div className="w-full rounded-[20px] border-[2px] border-gray-400 bg-white shadow-custom-combined lg:w-1/2">
                <div className="px-4 pt-8 md:px-12 md:pt-12">
                  <Paragraph textColor="text-gray-200" textSize="text-xs">
                    100+ MULTIPLE CHOICE QUIZZES
                  </Paragraph>
                  <Paragraph
                    textColor="text-purple-500"
                    extraClasses={["mt-2", "text-[32px]", "font-bold"]}
                  >
                    Interesting quiz
                  </Paragraph>
                  <Paragraph
                    textColor="text-black-400"
                    textSize="text-sm"
                    extraClasses={["mt-4"]}
                  >
                    Designed exclusively for aspiring and practicing
                    physiotherapists, our comprehensive quiz are crafted to
                    enhance your knowledge, skills, and confidence.
                  </Paragraph>
                  <div className="mt-4 flex items-center gap-4">
                    <Check className="rounded-full bg-blue-100 p-1 text-purple-500" />
                    <Paragraph textColor="text-black-400" textSize="text-sm">
                      Time-based quizzes to improve your quick thinking and
                      diagnostics
                    </Paragraph>
                  </div>
                  <div className="mt-4 flex gap-4">
                    <Check className="rounded-full bg-blue-100 p-1 text-purple-500" />
                    <Paragraph textColor="text-black-400" textSize="text-sm">
                      Personalized Dashboard
                    </Paragraph>
                  </div>
                  <div className="mt-4 flex gap-4">
                    <Check className="rounded-full bg-blue-100 p-1 text-purple-500" />
                    <Paragraph textColor="text-black-400" textSize="text-sm">
                      Accessible anywhere anytime
                    </Paragraph>
                  </div>
                  <div className="mt-8">
                    <Button
                      type="link"
                      href="/flash-card"
                      variant={"purple"}
                      extraClasses={["!w-[200px]", "text-center", "!py-3"]}
                    >
                      Learn with flashcards
                    </Button>
                  </div>
                </div>
                <Image
                  src="/images/Quiz.svg"
                  width={0}
                  height={514}
                  alt="quiz image"
                  className="mt-4 w-full rounded-[20px]"
                  unoptimized
                ></Image>
              </div>
              <div className="w-full rounded-[20px] border-[2px] border-gray-400 bg-white shadow-custom-combined lg:w-1/2">
                <div className="px-4 pt-8 md:px-12 md:pt-12">
                  <Paragraph textColor="text-gray-200" textSize="text-xs">
                    75+ INFORMATIVE ARTICLES
                  </Paragraph>
                  <Paragraph
                    textColor="text-purple-500"
                    extraClasses={["mt-2", "text-[32px]", "font-bold"]}
                  >
                    Informative Blogs
                  </Paragraph>
                  <Paragraph
                    textColor="text-black-400"
                    textSize="text-sm"
                    extraClasses={["mt-4"]}
                  >
                    Stay updated with the latest trends, research, and best
                    practices in physiotherapy. Our blogs are written by
                    experienced professionals, providing valuable insights and
                    continuous learning opportunities.
                  </Paragraph>
                  <div className="mt-4 flex items-center gap-4">
                    <Check className="rounded-full bg-blue-100 p-1 text-purple-500" />
                    <Paragraph textColor="text-black-400" textSize="text-sm">
                      75+ informative articles and rehab protocols
                    </Paragraph>
                  </div>
                  <div className="mt-4 flex gap-4">
                    <Check className="rounded-full bg-blue-100 p-1 text-purple-500" />
                    <Paragraph textColor="text-black-400" textSize="text-sm">
                      No sign up required, access our blog completely free
                    </Paragraph>
                  </div>
                  <div className="mt-4 flex gap-4">
                    <Check className="rounded-full bg-blue-100 p-1 text-purple-500" />
                    <Paragraph textColor="text-black-400" textSize="text-sm">
                      Complete guide to physio
                    </Paragraph>
                  </div>
                  <div className="mt-8">
                    <Button
                      type="link"
                      href="/flash-card"
                      variant={"purple"}
                      extraClasses={[
                        "!w-[200px]",
                        "text-center",
                        "!py-3",
                        "float-left",
                      ]}
                    >
                      Learn with flashcards
                    </Button>
                  </div>
                </div>
                <Image
                  src="/images/Blog.svg"
                  width={0}
                  height={444}
                  alt="quiz image"
                  className="w-full rounded-[20px]"
                  unoptimized
                ></Image>
              </div>
            </div>
          </ContainedWidthSection>
        </div>
        <div className="w-full bg-white">
          <ContainedWidthSection
            extraClasses={[
              "bg-transparent",
              "flex",
              "flex-col",
              "gap-6",
              "justify-center",
              "items-center",
              "px-4",
              "md:px-8",
              "lg:px-16",
              "py-16",
              "lg:py-32",
            ]}
          >
            <div className="flex w-full gap-2">
              <div className="justify-start">
                <Paragraph textSize="text-xs" textColor="text-gray-200">
                  YOUR OWN DASHBOARD
                </Paragraph>
                <div className="flex flex-col gap-4 lg:flex-row">
                  <HeadingTwo
                    extraClasses={[
                      "w-full",
                      "lg:w-[30%]",
                      "mt-8",
                      "leading-[52px]",
                    ]}
                  >
                    The tools you really need
                  </HeadingTwo>
                  <div className="w-full lg:w-[70%]">
                    <Paragraph textColor="text-black-400">
                      Physiohub’s smart dashboard provides their users with the
                      most adavnaced analytics to stay on track with their
                      physio journey. Whether you’re starting out or looking to
                      specialize further, our tailored courses are designed to
                      align with your career goals. Engage in structured
                      learning paths, gain certifications, and advance your
                      expertise in specific areas of physiotherapy.
                    </Paragraph>
                    <div className="mt-10 hidden lg:block">
                      <Button
                        type="link"
                        href="/flash-card"
                        variant={"purple"}
                        extraClasses={["!w-[200px]", "text-center", "!py-3"]}
                      >
                        Learn with flashcards
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative mt-16 flex h-[178px] w-full items-center rounded-[20px] bg-gradient-to-b from-purple-500 to-pink-200 p-[4%] md:h-[360px] lg:h-[550px] lg:p-12">
              <Image
                src="/images/image_8.svg"
                height={154}
                width={0}
                className="absolute bottom-0 w-[92%]"
                alt="dashboard image"
                unoptimized
              ></Image>
              <Image
                src="/images/stargroup.svg"
                alt="pink star1"
                width={0}
                height={0}
                className="absolute -right-9 -top-10 hidden h-20 w-20 md:block"
              />
            </div>
            <div className="flex w-full flex-col gap-6 lg:flex-row">
              <div className="[&>.online-support-icon]:hover:text-red-300 card-1010 card-1010-purple w-full rounded-[20px] border-2 border-gray-500 p-6 lg:w-1/3 lg:border-[2px]">
                <MessageCircleMore
                  width={40}
                  height={40}
                  className="card-1010-icon"
                />
                <HeadingThree
                  extraClasses={["leading-10", "card-1010-heading"]}
                >
                  Online support
                </HeadingThree>
                <Paragraph extraClasses={["mt-4", "card-1010-desc"]}>
                  We’re here for you 24/7 including holidays and more
                </Paragraph>
              </div>
              <div className=" card-1010 card-1010-pink w-full rounded-[20px] border-2 border-gray-500 p-6 lg:w-1/3 lg:border-[2px]">
                <LineChart width={40} height={40} className="card-1010-icon" />
                <HeadingThree
                  extraClasses={["card-1010-heading", "leading-10"]}
                >
                  Analytics
                </HeadingThree>
                <Paragraph extraClasses={["card-1010-desc"]}>
                  Dive deep into comprehensive analytics to track your goals
                </Paragraph>
              </div>
              <div className="card-1010 card-1010-gray w-full rounded-[20px] border-2 border-gray-500 p-6 lg:w-1/3 lg:border-[2px]">
                <NotebookPen width={40} height={40} />
                <HeadingThree
                  extraClasses={["card-1010-heading", "leading-10"]}
                >
                  Reports
                </HeadingThree>
                <Paragraph extraClasses={["card-1010-desc"]}>
                  Hyper detailed reports with team information across all
                  channels.
                </Paragraph>
              </div>
            </div>
          </ContainedWidthSection>
        </div>
        <div className="w-full bg-gray-100">
          <ContainedWidthSection
            extraClasses={[
              "bg-transparent",
              "w-full",
              "justify-center",
              "items-center",
              "px-4",
              "md:px-8",
              "lg:px-16",
              "py-16",
              "lg:py-32",
            ]}
          >
            <div className="relative hidden h-[400px] gap-6 lg:flex">
              <Image
                src="/images/star1.svg"
                alt="white star 1"
                width={25}
                height={25}
                className="absolute left-60 top-14 animate-star-spin"
              />
              <Image
                src="/images/star2.svg"
                alt="white star 2"
                width={16}
                height={16}
                className="absolute bottom-28 left-14 animate-star-spin"
              />
              <Image
                src="/images/star3.svg"
                alt="white star 3"
                width={0}
                height={0}
                className="absolute bottom-6 left-80 h-16 w-16 animate-star-spin"
              />
              <div className="flex w-[400px] flex-col items-center justify-center rounded-[20px] bg-purple-500">
                <div className="relative flex w-full items-center justify-center">
                  <Image
                    alt="avatar 1"
                    src="/avatars/dentist1.jpg"
                    width={70}
                    height={70}
                    className="z-30 rounded-full border-4 border-pink-200"
                  ></Image>
                  <Image
                    alt="avatar 2"
                    src="/avatars/dentist2.jpg"
                    width={70}
                    height={70}
                    className="z-20 -ml-4 rounded-full border-4 border-pink-200"
                  ></Image>
                  <Image
                    alt="avatar 3"
                    src="/avatars/dentist3.jpg"
                    width={70}
                    height={70}
                    className="z-10 -ml-4 rounded-full border-4 border-pink-200"
                  ></Image>
                </div>
                <HeadingOne extraClasses={["text-white"]}>2,100+</HeadingOne>
                <Paragraph textSize="text-xs" textColor="text-black-200">
                  Success stories
                </Paragraph>
              </div>
              <div className="relative flex-grow overflow-hidden rounded-[20px] bg-gradient-to-b from-purple-500 to-pink-200 bg-cover pl-8">
                <Lottie
                  animationData={HiMascot}
                  loop={true}
                  className="absolute -bottom-[80px] -right-[30px] h-[380px] w-[380px]"
                />
                <Paragraph
                  textSize="text-xs"
                  textColor="text-white"
                  extraClasses={["mt-32"]}
                >
                  THE PHYSIOHUB MASCOT
                </Paragraph>
                <HeadingThree extraClasses={["text-white", "leading-10"]}>
                  Our mascot will keep will <br></br>support you through your{" "}
                  <br></br>learning journey
                </HeadingThree>
                <div className="mt-8">
                  <Button
                    type="link"
                    href="/flash-card"
                    variant={"purple"}
                    extraClasses={["!w-[200px]", "text-center", "!py-3"]}
                  >
                    Learn with flashcards
                  </Button>
                </div>
              </div>
            </div>
            <div className="relative hidden flex-col gap-4 md:flex lg:hidden">
              <Image
                src="/images/pinkstar.svg"
                alt="pink star1"
                width={25}
                height={25}
                className="absolute left-20 top-14"
              />
              <Image
                src="/images/pinkstar.svg"
                alt="pink star1"
                width={16}
                height={16}
                className="absolute left-48 top-40"
              />
              <Image
                src="/images/stargroup.svg"
                alt="pink star1"
                width={0}
                height={0}
                className="absolute right-20 top-28 h-16 w-16"
              />
              <div className="flex h-[268px] flex-col items-center justify-center rounded-[20px] bg-purple-500">
                <div className="relative flex w-full items-center justify-center">
                  <Image
                    alt="avatar 1"
                    src="/avatars/dentist1.jpg"
                    width={70}
                    height={70}
                    className="z-30 rounded-full border-4 border-pink-200"
                  ></Image>
                  <Image
                    alt="avatar 2"
                    src="/avatars/dentist2.jpg"
                    width={70}
                    height={70}
                    className="z-20 -ml-4 rounded-full border-4 border-pink-200"
                  ></Image>
                  <Image
                    alt="avatar 3"
                    src="/avatars/dentist3.jpg"
                    width={70}
                    height={70}
                    className="z-10 -ml-4 rounded-full border-4 border-pink-200"
                  ></Image>
                </div>
                <HeadingTwo extraClasses={["text-pink-200"]}>2,100+</HeadingTwo>
                <Paragraph textSize="text-sm" textColor="text-black-200">
                  Success stories
                </Paragraph>
              </div>
              <div
                className="flex flex-col items-center justify-center rounded-[20px] bg-cover pb-8 pl-8"
                style={{
                  backgroundImage: "url(images/register-background.svg)",
                }}
              >
                <HeadingTwo
                  extraClasses={["text-white", "mt-32", "text-center"]}
                >
                  Get started today and <br></br>change the way you study
                </HeadingTwo>
                <div className="mt-8">
                  <Button
                    type="link"
                    href="/flash-card"
                    variant={"purple"}
                    extraClasses={["!w-[200px]", "text-center", "!py-3"]}
                  >
                    Learn with flashcards
                  </Button>
                </div>
              </div>
            </div>
            <div className="relative flex flex-col gap-4 sm:hidden">
              <Image
                src="/images/pinkstar.svg"
                alt="pink star1"
                width={25}
                height={25}
                className="absolute left-20 top-14"
              />
              <Image
                src="/images/pinkstar.svg"
                alt="pink star1"
                width={16}
                height={16}
                className="absolute right-20 top-14"
              />
              <Image
                src="/images/stargroup.svg"
                alt="pink star1"
                width={0}
                height={0}
                className="absolute right-12 top-64 h-16 w-16"
              />
              <div className="flex h-[400px] flex-col items-center justify-center rounded-[20px] bg-purple-500">
                <div className="relative flex w-full items-center justify-center">
                  <Image
                    alt="avatar 1"
                    src="/avatars/dentist1.jpg"
                    width={70}
                    height={70}
                    className="z-30 rounded-full border-4 border-pink-200"
                  ></Image>
                  <Image
                    alt="avatar 2"
                    src="/avatars/dentist2.jpg"
                    width={70}
                    height={70}
                    className="z-20 -ml-4 rounded-full border-4 border-pink-200"
                  ></Image>
                  <Image
                    alt="avatar 3"
                    src="/avatars/dentist3.jpg"
                    width={70}
                    height={70}
                    className="z-10 -ml-4 rounded-full border-4 border-pink-200"
                  ></Image>
                </div>
                <HeadingTwo extraClasses={["text-pink-200"]}>2,100+</HeadingTwo>
                <Paragraph textSize="text-sm" textColor="text-black-200">
                  Success stories
                </Paragraph>
              </div>
              <div
                className="flex flex-col items-center justify-center rounded-[20px] bg-cover px-4 pb-8"
                style={{
                  backgroundImage: "url(images/register-background.svg)",
                }}
              >
                <HeadingThree
                  extraClasses={["text-white", "mt-32", "leading-10"]}
                >
                  Get started today and change the way you study
                </HeadingThree>
                <div className="mt-8">
                  <Button
                    type="link"
                    href="/flash-card"
                    variant={"purple"}
                    extraClasses={["text-center", "!py-3", "!px-16"]}
                  >
                    Learn with flashcards
                  </Button>
                </div>
              </div>
            </div>
            <div className="mt-32 flex flex-col items-start gap-3 lg:items-center">
              <Paragraph textSize="text-xs" textColor="text-gray-200">
                TESTIMONIALS
              </Paragraph>
              <HeadingTwo extraClasses={["hidden", "md:block"]}>
                Hear from our happy users
              </HeadingTwo>
              <HeadingThree extraClasses={["block", "md:hidden", "leading-10"]}>
                Hear from our happy users
              </HeadingThree>
              <div className="mt-12 flex w-full flex-col gap-4 lg:flex-row">
                <div className="w-full rounded-[20px] border-[1px] border-gray-500 bg-white p-8 lg:w-1/3">
                  <div className="flex items-center gap-4">
                    <Image
                      src="/avatars/dentist2.jpg"
                      alt="testimonial 1"
                      width={70}
                      height={70}
                      className="rounded-full"
                    ></Image>
                    <div>
                      <Paragraph textColor="text-black-700">
                        Mila McSabbu
                      </Paragraph>
                      <Paragraph textSize="text-xs" textColor="text-gray-200">
                        /milascabu
                      </Paragraph>
                    </div>
                  </div>
                  <Paragraph
                    textSize="text-xs"
                    textColor="text-black-400"
                    extraClasses={["mt-4"]}
                  >
                    “We were blown away when we saw Mixland. The combination of
                    social, email, knowledge base, mobile, ets.”
                  </Paragraph>
                </div>
                <div className="w-full rounded-[20px] border-[1px] border-gray-500 bg-white p-8 lg:w-1/3">
                  <div className="flex items-center gap-4">
                    <Image
                      src="/avatars/dentist2.jpg"
                      alt="testimonial 1"
                      width={70}
                      height={70}
                      className="rounded-full"
                    ></Image>
                    <div>
                      <Paragraph textColor="text-black-700">
                        Robert Fox
                      </Paragraph>
                      <Paragraph textSize="text-xs" textColor="text-gray-200">
                        /robfox
                      </Paragraph>
                    </div>
                  </div>
                  <Paragraph
                    textSize="text-xs"
                    textColor="text-black-400"
                    extraClasses={["mt-4"]}
                  >
                    “We were blown away when we saw Mixland. The combination of
                    social, email, knowledge base, mobile, ets.”
                  </Paragraph>
                </div>
                <div className="w-full rounded-[20px] border-[1px] border-gray-500 bg-white p-8 lg:w-1/3">
                  <div className="flex items-center gap-4">
                    <Image
                      src="/avatars/dentist2.jpg"
                      alt="testimonial 1"
                      width={70}
                      height={70}
                      className="rounded-full"
                    ></Image>
                    <div>
                      <Paragraph textColor="text-black-700">
                        Jenny Wilson
                      </Paragraph>
                      <Paragraph textSize="text-xs" textColor="text-gray-200">
                        /jennywilson
                      </Paragraph>
                    </div>
                  </div>
                  <Paragraph
                    textSize="text-xs"
                    textColor="text-black-400"
                    extraClasses={["mt-4"]}
                  >
                    “We were blown away when we saw Mixland. The combination of
                    social, email, knowledge base, mobile, ets.”
                  </Paragraph>
                </div>
              </div>
              <div className="mt-6 flex w-full flex-col gap-4 lg:flex-row">
                <div className="w-full rounded-[20px] border-[1px] border-gray-500 bg-white p-8 lg:w-1/3">
                  <div className="flex items-center gap-4">
                    <Image
                      src="/avatars/dentist2.jpg"
                      alt="testimonial 1"
                      width={70}
                      height={70}
                      className="rounded-full"
                    ></Image>
                    <div>
                      <Paragraph textColor="text-black-700">
                        Mila McSabbu
                      </Paragraph>
                      <Paragraph textSize="text-xs" textColor="text-gray-200">
                        /milascabu
                      </Paragraph>
                    </div>
                  </div>
                  <Paragraph
                    textSize="text-xs"
                    textColor="text-black-400"
                    extraClasses={["mt-4"]}
                  >
                    “We were blown away when we saw Mixland. The combination of
                    social, email, knowledge base, mobile, ets.”
                  </Paragraph>
                </div>
                <div className="w-full rounded-[20px] border-[1px] border-gray-500 bg-white p-8 lg:w-1/3">
                  <div className="flex items-center gap-4">
                    <Image
                      src="/avatars/dentist2.jpg"
                      alt="testimonial 1"
                      width={70}
                      height={70}
                      className="rounded-full"
                    ></Image>
                    <div>
                      <Paragraph textColor="text-black-700">
                        Robert Fox
                      </Paragraph>
                      <Paragraph textSize="text-xs" textColor="text-gray-200">
                        /robfox
                      </Paragraph>
                    </div>
                  </div>
                  <Paragraph
                    textSize="text-xs"
                    textColor="text-black-400"
                    extraClasses={["mt-4"]}
                  >
                    “We were blown away when we saw Mixland. The combination of
                    social, email, knowledge base, mobile, ets.”
                  </Paragraph>
                </div>
                <div className="w-full rounded-[20px] border-[1px] border-gray-500 bg-white p-8 lg:w-1/3">
                  <div className="flex items-center gap-4">
                    <Image
                      src="/avatars/dentist2.jpg"
                      alt="testimonial 1"
                      width={70}
                      height={70}
                      className="rounded-full"
                    ></Image>
                    <div>
                      <Paragraph textColor="text-black-700">
                        Jenny Wilson
                      </Paragraph>
                      <Paragraph textSize="text-xs" textColor="text-gray-200">
                        /jennywilson
                      </Paragraph>
                    </div>
                  </div>
                  <Paragraph
                    textSize="text-xs"
                    textColor="text-black-400"
                    extraClasses={["mt-4"]}
                  >
                    “We were blown away when we saw Mixland. The combination of
                    social, email, knowledge base, mobile, ets.”
                  </Paragraph>
                </div>
              </div>
              <HeadingTwo extraClasses={["mt-24", "hidden", "md:block"]}>
                Frequently asked questions
              </HeadingTwo>
              <HeadingThree extraClasses={["mt-8", "block", "md:hidden"]}>
                Frequently asked questions
              </HeadingThree>
            </div>
            <div className="mt-8 flex flex-col gap-3 md:mt-12">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="flex cursor-pointer flex-col rounded-[20px] border-[2px] border-gray-400 bg-white px-10 py-8"
                  onClick={() => {
                    setOpenFaqs((prev) => {
                      let newState = [...prev];
                      newState[index] = !prev[index];
                      return newState;
                    });
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <Paragraph textColor="text-black-900">{faq}</Paragraph>
                    {openFaqs[index] ? (
                      <ChevronUp size={32} />
                    ) : (
                      <ChevronDown size={32} />
                    )}
                  </div>
                  <div
                    className={`faq-content pr-12 ${openFaqs[index] ? "open" : ""}`}
                  >
                    <Paragraph textSize="text-sm" textColor="text-black-400">
                      Lorem Ipsum is simply dummy text of the printing and
                      typesetting industry. Lorem Ipsum has been the
                      industry&apos;s standard dummy text ever since the 1500s,
                      when an unknown printer took a galley of type and
                      scrambled it to make a type specimen book. It has survived
                      not only five centuries, but also the leap into electronic
                      typesetting, remaining essentially unchanged. It was
                      popularised in the 1960s with the release of Letraset
                      sheets containing Lorem Ipsum passages, and more recently
                      with desktop publishing software like Aldus PageMaker
                      including versions of Lorem Ipsum.
                    </Paragraph>
                  </div>
                </div>
              ))}
            </div>
            <HeadingTwo
              extraClasses={[
                "mt-[75px]",
                "lg:text-center",
                "hidden",
                "sm:block",
              ]}
            >
              Blog
            </HeadingTwo>
            <div className="mt-[73px] hidden h-[630px] gap-4 lg:flex">
              <div
                className="relative w-[580px] rounded-[20px] bg-cover p-8"
                style={{
                  backgroundImage: "url(images/doctor_seeing_foot.svg)",
                }}
              >
                <div className="absolute bottom-0 left-0 h-1/2 w-full rounded-[20px] bg-gradient-to-b from-transparent to-purple-500">
                  <div className="mt-24 flex flex-col gap-4 p-8">
                    <Pill
                      size="small"
                      variant="black"
                      label="Muscle"
                      extraClasses={["rounded-lg", "px-4", "text-white"]}
                    />
                    <HeadingFour extraClasses={["text-white"]}>
                      Rehab after total knee replacement
                    </HeadingFour>
                    <div className="flex items-center gap-2">
                      <Image
                        className="rounded-full"
                        alt="avatar"
                        width={32}
                        height={32}
                        src="/avatars/dentist1.jpg"
                      ></Image>
                      <Paragraph textSize="text-xs" textColor="text-white">
                        {" "}
                        Dr John Doe
                      </Paragraph>
                    </div>
                  </div>
                </div>
                <div className="flex w-32 items-center justify-center gap-2 rounded-lg bg-white p-2">
                  <Timer />
                  <Paragraph textColor="text-black-500" textSize="text-xs">
                    6 min read
                  </Paragraph>
                </div>
              </div>
              <div className="flex flex-grow flex-col gap-8">
                <div
                  className="relative h-1/2 rounded-[20px] bg-cover p-8"
                  style={{
                    backgroundImage: "url(images/doctor_seeing_shoulder.svg)",
                  }}
                >
                  <div className="absolute bottom-0 left-0 h-full w-full rounded-[20px] bg-gradient-to-b from-transparent to-purple-500">
                    <div className="mt-24 flex flex-col gap-4 p-8">
                      <Pill
                        size="small"
                        variant="black"
                        label="Cardiovascular"
                        extraClasses={["rounded-lg", "px-4", "text-white"]}
                      />
                      <HeadingFive extraClasses={["text-white"]}>
                        Rehab after total knee replacement
                      </HeadingFive>
                      <div className="flex items-center gap-2">
                        <Image
                          className="rounded-full"
                          alt="avatar"
                          width={32}
                          height={32}
                          src="/avatars/dentist1.jpg"
                        ></Image>
                        <Paragraph textSize="text-xs" textColor="text-white">
                          {" "}
                          Dr John Doe
                        </Paragraph>
                      </div>
                    </div>
                  </div>
                  <div className="flex w-32 items-center justify-center gap-2 rounded-lg bg-white p-2">
                    <Timer />
                    <Paragraph textColor="text-black-500" textSize="text-xs">
                      6 min read
                    </Paragraph>
                  </div>
                </div>
                <div
                  className="relative h-1/2 rounded-[20px] bg-cover p-8"
                  style={{
                    backgroundImage: "url(images/doctor_seeing_palm.svg)",
                  }}
                >
                  <div className="absolute bottom-0 left-0 h-full w-full rounded-[20px] bg-gradient-to-b from-transparent to-purple-500">
                    <div className="mt-24 flex flex-col gap-4 p-8">
                      <Pill
                        size="small"
                        variant="black"
                        label="Cardiovascular"
                        extraClasses={["rounded-lg", "px-4", "text-white"]}
                      />
                      <HeadingFive extraClasses={["text-white"]}>
                        Rehab after total knee replacement
                      </HeadingFive>
                      <div className="flex items-center gap-2">
                        <Image
                          className="rounded-full"
                          alt="avatar"
                          width={32}
                          height={32}
                          src="/avatars/dentist1.jpg"
                        ></Image>
                        <Paragraph textSize="text-xs" textColor="text-white">
                          {" "}
                          Dr John Doe
                        </Paragraph>
                      </div>
                    </div>
                  </div>
                  <div className="flex w-32 items-center justify-center gap-2 rounded-lg bg-white p-2">
                    <Timer />
                    <Paragraph textColor="text-black-500" textSize="text-xs">
                      6 min read
                    </Paragraph>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-16 hidden flex-col gap-4 md:flex lg:hidden">
              <div
                className="relative h-[630px] rounded-[20px] bg-cover p-8"
                style={{
                  backgroundImage: "url(images/doctor_seeing_foot.svg)",
                }}
              >
                <div className="absolute bottom-0 left-0 h-1/2 w-full rounded-[20px] bg-gradient-to-b from-transparent to-purple-500">
                  <div className="mt-24 flex flex-col gap-4 p-8">
                    <Pill
                      size="small"
                      variant="black"
                      label="Muscle"
                      extraClasses={["rounded-lg", "px-4", "text-white"]}
                    />
                    <HeadingFour extraClasses={["text-white"]}>
                      Rehab after total knee replacement
                    </HeadingFour>
                    <div className="flex items-center gap-2">
                      <Image
                        className="rounded-full"
                        alt="avatar"
                        width={32}
                        height={32}
                        src="/avatars/dentist1.jpg"
                      ></Image>
                      <Paragraph textSize="text-xs" textColor="text-white">
                        {" "}
                        Dr John Doe
                      </Paragraph>
                    </div>
                  </div>
                </div>
                <div className="flex w-32 items-center justify-center gap-2 rounded-lg bg-white p-2">
                  <Timer />
                  <Paragraph textColor="text-black-500" textSize="text-xs">
                    6 min read
                  </Paragraph>
                </div>
              </div>
              <div
                className="relative h-[390px] rounded-[20px] bg-cover p-8"
                style={{
                  backgroundImage: "url(images/doctor_seeing_shoulder.svg)",
                }}
              >
                <div className="absolute bottom-0 left-0 h-1/2 w-full rounded-[20px] bg-gradient-to-b from-transparent to-purple-500">
                  <div className="flex flex-col gap-4 p-8">
                    <Pill
                      size="small"
                      variant="black"
                      label="Cardiovascular"
                      extraClasses={["rounded-lg", "px-4", "text-white"]}
                    />
                    <HeadingFive extraClasses={["text-white"]}>
                      Rehab after total knee replacement
                    </HeadingFive>
                    <div className="flex items-center gap-2">
                      <Image
                        className="rounded-full"
                        alt="avatar"
                        width={32}
                        height={32}
                        src="/avatars/dentist1.jpg"
                      ></Image>
                      <Paragraph textSize="text-xs" textColor="text-white">
                        {" "}
                        Dr John Doe
                      </Paragraph>
                    </div>
                  </div>
                </div>
                <div className="flex w-32 items-center justify-center gap-2 rounded-lg bg-white p-2">
                  <Timer />
                  <Paragraph textColor="text-black-500" textSize="text-xs">
                    6 min read
                  </Paragraph>
                </div>
              </div>
              <div
                className="relative h-[390px] rounded-[20px] bg-cover p-8"
                style={{
                  backgroundImage: "url(images/doctor_seeing_palm.svg)",
                }}
              >
                <div className="absolute bottom-0 left-0 h-1/2 w-full rounded-[20px] bg-gradient-to-b from-transparent to-purple-500">
                  <div className="flex flex-col gap-4 p-8">
                    <Pill
                      size="small"
                      variant="black"
                      label="Cardiovascular"
                      extraClasses={["rounded-lg", "px-4", "text-white"]}
                    />
                    <HeadingFive extraClasses={["text-white"]}>
                      Rehab after total knee replacement
                    </HeadingFive>
                    <div className="flex items-center gap-2">
                      <Image
                        className="rounded-full"
                        alt="avatar"
                        width={32}
                        height={32}
                        src="/avatars/dentist1.jpg"
                      ></Image>
                      <Paragraph textSize="text-xs" textColor="text-white">
                        {" "}
                        Dr John Doe
                      </Paragraph>
                    </div>
                  </div>
                </div>
                <div className="flex w-32 items-center justify-center gap-2 rounded-lg bg-white p-2">
                  <Timer />
                  <Paragraph textColor="text-black-500" textSize="text-xs">
                    6 min read
                  </Paragraph>
                </div>
              </div>
            </div>
            <div className="mt-[60px] hidden justify-center md:flex">
              <Button
                type="link"
                href="/blog"
                variant={"purple"}
                extraClasses={["!w-[200px]", "text-center", "!py-3"]}
              >
                View all
              </Button>
            </div>
          </ContainedWidthSection>
        </div>
        {/* <Footer /> */}
      </FullWidthSection>
    </main>
  );
}
