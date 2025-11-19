import { FullWidthSection } from "@/components/Layout/Section/FullWidthSection/FullWidthSection";
import db from "@/db";
import { LogoIcon } from "@/components/Icons/LogoIcon";
import { HeadingFive } from "@/components/Native/Heading/HeadingFive";
import { XIcon } from "lucide-react";
import Link from "next/link";
import { FlashCardNav } from "@/components/Navigation/FlashCardNav";
import { getFirstDeck } from "@/db/actions/deck.actions";

export default async function DashboardLayout({
  children,
  params: { slug },
}: {
  children: React.ReactNode;
  params: { slug: string };
}) {
  const slugToUse = decodeURIComponent(slug);

  // const deck = await getFirstDeck({
  //     content: {
  //       slug: slugToUse,
  //     },
  //   });

  return (
    <FullWidthSection
      extraClasses={["bg-black-100", "p-0", "h-full w-full overflow-x-hidden"]}
    >
      {children}
    </FullWidthSection>
  );
}
