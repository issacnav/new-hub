"use client";

import { ContainedWidthSection } from "@/components/Layout/Section/ContainedWidthSection/ContainedWidthSection";
import {
  BlogPostSearchCard,
  BlogPostSearchCardProps,
} from "./BlogPostSearchCard";
import { useQuery } from "@tanstack/react-query";
import { findAllBlogPosts } from "@/db/Blog";
import { useCallback } from "react";
import { Prisma } from "@prisma/client";
import { addWhereToContentInput } from "@/utils/whereContent";
import { FullBlogPost } from "@/db/types";
import { getManyBlogPosts } from "@/db/actions/blog.actions";

export interface BlogPostSearchGridProps {
  items: FullBlogPost[];
  pageNumber: number;
  perPageNumber: number;
  query: string;
}

export const BlogPostSearchGrid = ({
  items,
  pageNumber,
  perPageNumber,
  query,
}: BlogPostSearchGridProps) => {
  const findAllBlogPostCB = useCallback(() => {
    const input: Prisma.BlogPostFindManyArgs = {
      take: perPageNumber,
      skip: (pageNumber - 1) * perPageNumber,
    };
    if (query && query.length > 0) {
      addWhereToContentInput(input, query);
    }

    return getManyBlogPosts(input);;
  }, [query, pageNumber, perPageNumber]);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["blog-post"],
    queryFn: () => findAllBlogPostCB(),
  });

  return (
    <ContainedWidthSection
      extraClasses={["grid", "grid-cols-3", "gap-4", "px-0"]}
    >
      {isError
        ? "Error..."
        : isLoading
          ? "Loading..."
          : data && data.length > 0
            ? items.map((item, index) => (
                <BlogPostSearchCard key={index} item={item} />
              ))
            : "No items found"}
    </ContainedWidthSection>
  );
};
