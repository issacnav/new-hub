import { Pill } from "@/components/Common/Pill/Pill";
import { CommentVerify } from "@/components/Icons/CommentVerify";
import { SearchCard } from "@/components/Layout/Cards/SearchCard";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { BlankCard, ResizableImage } from "@/db/Deck";
import { HorizontalChoices, VerticalChoices } from "@prisma/client";
import Image from "next/image";
import { v4 } from "uuid";

export const defaultResizableImage: ResizableImage = {
  src: {
      url: "",
      deletehash: ""
  },
  width: 100,
  height: 100,
  horizontal: HorizontalChoices.CENTER,
  vertical: VerticalChoices.MIDDLE
}

export const blankCard = (): BlankCard => ({
  id: v4(),
  question: "",
  hint: "",
  questionImage: defaultResizableImage,
  answer: "",
  answerImage: defaultResizableImage,
  extras: ""
})
export interface FlashCardSetSearchCardProps {
  item: {
    content: {
      title: string;
      slug: string;
      thumbnail: string;
      categories?: { name: string; id: string }[];
    };
    cards: any[];
    // adminVerfied: boolean;
  };
}

export const EmptyFlashCardSetSearchCard = () => {
  const instanceHref = `/flash-card/`;
  return (
    <SearchCard
      href={instanceHref}
      title={"Loading"}
      adminVerified={false /*item.adminVerfied*/}
      extraClasses={["animate-pulse"]}
    >
      <div className="absolute right-6 top-5 flex animate-pulse flex-row items-center justify-end gap-2 rounded bg-white px-2 py-1">
        <CommentVerify />
        <Paragraph>--- Questions</Paragraph>
      </div>
      <div className="flex flex-row items-center gap-2">
        {["Loading"].map((category) => (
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
