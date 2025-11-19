import { Pill } from "@/components/Common/Pill/Pill";
import { CommentVerify } from "@/components/Icons/CommentVerify";
import { SearchCard } from "@/components/Layout/Cards/SearchCard";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import Image from "next/image";

export interface QuizSearchCardProps {
  item: {
    content: {
      title: string;
      slug: string;
      thumbnail: string;
      categories?: { name: string; id: string }[];
    };
    questions: any[];
    // adminVerfied: boolean;
  };
}

export const EmptyQuizSearchCard = () => {
  const instanceHref = `/quiz/`;
  return (
    <SearchCard
      href={instanceHref}
      title={"Loading"}
      adminVerified={true /*item.adminVerfied*/}
    >
      <div className="absolute right-6 top-5 flex flex-row items-center justify-end gap-2 rounded bg-white px-2 py-1">
        <CommentVerify />
        <Paragraph>--- Questions</Paragraph>
      </div>
      <div className="flex flex-row items-center gap-2">
        {["loading"].map((category) => (
          <Pill
            size="small"
            variant="black"
            extraClasses={["animate-pulse"]}
            label={category}
            key={category}
          />
        ))}
      </div>
    </SearchCard>
  );
};
