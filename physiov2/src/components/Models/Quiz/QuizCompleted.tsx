import { HeadingTwo } from "@/components/Native/Heading/HeadingTwo";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { Pill } from "@/components/Common/Pill/Pill";
import { Button } from "@/components/Native/Button/Button";
import Image from "next/image";

interface QuizCompletedProps {
  endTime: string;
  duration: number;
  total: number;
  correct: number;
}

export const QuizCompleted = ({
  endTime,
  duration,
  total,
  correct,
}: QuizCompletedProps) => {
  return (
    <div className="px-32 py-12">
      <div className="flex flex-col items-center justify-center">
        <Image
          alt="award"
          src="/images/award.png"
          width={128}
          height={128}
          className="rounded-full bg-white object-cover p-10"
        />
        <Paragraph
          extraClasses={["mt-8"]}
          textColor="text-blue-300"
          textSize="text-xs"
        >
          Completed
        </Paragraph>
        <HeadingTwo extraClasses={["text-black-500"]}>
          Exercise Therapy
        </HeadingTwo>
        <div className="mt-4 flex gap-2">
          <Pill
            size="small"
            variant="black"
            label="Muscle"
            extraClasses={["rounded-lg", "px-4", "py-2"]}
          />
          <Pill
            size="small"
            variant="black"
            label="Muscle"
            extraClasses={["rounded-lg", "px-4", "py-2"]}
          />
        </div>
        <div className="mt-8 w-full rounded-md bg-white">
          <div className="flex justify-between border-b-[1px] border-black-200 px-8 py-4">
            <Paragraph textColor="text-black-400">Completed</Paragraph>
            <Paragraph textColor="text-blue-300">
              {new Date(endTime).toLocaleString("en-US", {
                year: "numeric",
                month: "long",
                day: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
              })}
            </Paragraph>
          </div>
          <div className="flex justify-between border-b-[1px] border-black-200 px-8 py-4">
            <Paragraph textColor="text-black-400">Duration</Paragraph>
            <Paragraph textColor="text-blue-300">
              {Math.floor(duration / 60)}m {duration % 60}s
            </Paragraph>
          </div>
          <div className="flex justify-between border-b-[1px] border-black-200 px-8 py-4">
            <Paragraph textColor="text-black-400">Total Question</Paragraph>
            <Paragraph textColor="text-blue-300">{total}</Paragraph>
          </div>
          <div className="flex justify-between px-8 py-4">
            <Paragraph textColor="text-black-400">Correct Answers</Paragraph>
            <Paragraph textColor="text-blue-300">{correct}</Paragraph>
          </div>
        </div>
        <Button
          variant="purple"
          type="link"
          href="/quiz"
          extraClasses={["mt-8", "!w-[265px]", "text-center"]}
        >
          Done
        </Button>
      </div>
    </div>
  );
};
