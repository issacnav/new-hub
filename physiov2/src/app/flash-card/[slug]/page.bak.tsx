import { ContainedWidthSection } from "@/components/Layout/Section/ContainedWidthSection/ContainedWidthSection";
import { findAllDecks, findDeckBySlug } from "@/db/Deck";
import { Metadata, ResolvingMetadata } from "next";

export const dynamicParams = true;
export const revalidate = 3600000;
interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const allBlogs = await findAllDecks({});

  return allBlogs.map((flashCard) => ({
    slug: flashCard.content.slug,
  }));
}

export async function generateMetadata(
  { params }: PageProps,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const response = {
    title: "Blog not found",
    description: "Blog not found",
  };
  const slug = decodeURIComponent(params.slug);
  const flashCard = await findDeckBySlug(slug);
  if (flashCard) {
    response.title = flashCard.content.title;
    response.description = flashCard.content.description ?? "";
  }
  return response;
}

export default async function Page({ params: { slug } }: PageProps) {
  const flashCard = await findDeckBySlug(slug);

  if (!flashCard) {
    throw new Error(`Flash Card with slug: ${slug} , not found`);
  }

  return (
    <ContainedWidthSection>
      <h1>{flashCard.content.title}</h1>
      <p>{flashCard.content.description}</p>
    </ContainedWidthSection>
  );
}
