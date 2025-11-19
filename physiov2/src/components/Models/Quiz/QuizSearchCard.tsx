import { Pill } from "@/components/Common/Pill/Pill";
import { CommentVerify } from "@/components/Icons/CommentVerify";
import { SearchCard } from "@/components/Layout/Cards/SearchCard";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { Star } from "lucide-react";
// import { User } from "@prisma/client";
// import Image from "next/image";

import { FullQuiz } from "@/db/types";
import { User } from "@prisma/client";
export interface QuizSearchCardProps {
  user?: User;
  item: FullQuiz;
}

export const QuizSearchCard = ({ item }: QuizSearchCardProps) => {
  const instanceHref = `/quiz-setting?slug=${item.content.slug}`;
  return (
    <SearchCard
      href={instanceHref}
      thumbnail={item.content.thumbnail}
      title={item.content.title}
      slug={item.content.slug}
      questionsLength={item.questions.length}
      adminVerified={true /*item.adminVerified*/}
      extraClasses={["border-4", "border-blue-100"]}
    >
      <div className="absolute left-12 top-11 flex flex-row items-center justify-end gap-2 rounded-lg bg-white px-2 py-1">
        <CommentVerify />
        <Paragraph textSize="text-sm">
          {item.questions.length} Questions
        </Paragraph>
      </div>
      <div className="absolute right-12 top-10 flex h-[40px] w-[40px] flex-row items-center justify-center gap-2 rounded-full bg-white px-2">
        <Star className="text-purple-500" />
      </div>
      <div className="mb-3 flex flex-row items-center gap-2">
        {item.content.categories &&
          item.content.categories.map((category) => (
            <Pill
              size="small"
              variant="black"
              label={category.name}
              key={category.id}
              extraClasses={["rounded-lg", "px-2", "py-1"]}
            />
          ))}
      </div>
    </SearchCard>
  );
};
