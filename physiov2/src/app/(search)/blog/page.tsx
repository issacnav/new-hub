import { BlogPostSearchGrid } from "@/components/Models/BlogPost/BlogPostSearchGrid";
import { SearchPage } from "../SearchPage";
import db from "@/db";
import { findAllBlogPosts, findAllBlogPostCount } from "@/db/Blog";
import { BlogPost, Prisma } from "@prisma/client";
import { addWhereToContentInput, toWhereContent } from "@/utils/whereContent";
import { getManyBlogPosts } from "@/db/actions/blog.actions";

interface PageProps {
  searchParams: {
    q?: string;
    page?: string;
    perPage?: string;
  };
}

export default async function Page({
  searchParams: { q, page, perPage },
}: PageProps) {
  const pageNumber = parseInt(page ?? "1");
  const perPageNumber = parseInt(perPage ?? "10");
  const query = q ?? "";

  const input: Prisma.BlogPostFindManyArgs = {
    take: perPageNumber,
    skip: (pageNumber - 1) * perPageNumber,
  };
  if (q && q.length > 0) {
    addWhereToContentInput(input, q);
  }

  const items = await getManyBlogPosts(input);
  const count = await findAllBlogPostCount(input);

  const description = `We have the biggest collection of physio blogs online. Explore ${count} blogs now!`;

  return (
    <SearchPage
      title="Blog"
      newHref="/blog/create"
      description={description}
      pageNumber={pageNumber}
      perPageNumber={perPageNumber}
      totalResults={count}
    >
      <BlogPostSearchGrid
        items={items}
        pageNumber={pageNumber}
        perPageNumber={perPageNumber}
        query={query}
      />
    </SearchPage>
  );
}
