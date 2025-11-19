import { Pill } from "@/components/Common/Pill/Pill";
import { CommentVerify } from "@/components/Icons/CommentVerify";
import { SearchCard } from "@/components/Layout/Cards/SearchCard";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import Image from "next/image";
import { Image as DBImage } from "@prisma/client";
import { FullBlogPost } from "@/db/types";
export interface BlogPostSearchCardProps {
  item: FullBlogPost;
}

export const BlogPostSearchCard = ({ item }: BlogPostSearchCardProps) => {
  const instanceHref = `/flash-card/${item.content.slug}`;
  return (
    <SearchCard
      href={instanceHref}
      thumbnail={item.content.thumbnail}
      title={item.content.title}
      adminVerified={true /*item.adminVerfied*/}
    >
      <div className="absolute right-6 top-5 flex flex-row items-center justify-end gap-2 rounded bg-white px-2 py-1">
        <CommentVerify />
        {/* <Paragraph>{item.questions.length} Questions</Paragraph> */}
      </div>
      <div className="flex flex-row items-center gap-2">
        {item.content.categories &&
          item.content.categories.map((category) => (
            <Pill
              size="small"
              variant="black"
              label={category.name}
              key={category.id}
            />
          ))}
      </div>
    </SearchCard>
  );
};
