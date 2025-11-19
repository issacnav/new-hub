import { FullWidthSection } from "@/components/Layout/Section/FullWidthSection/FullWidthSection";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { FlashCardNav } from "@/components/Navigation/FlashCardNav";
import { findDeckBySlug } from "@/db/Deck";
import { Loader } from "lucide-react";
import { PropsWithChildren } from "react";

export default async function Layout(props: PropsWithChildren<{ params: { slug: string } }>) {
  return (
    <div className="h-full w-full bg-black-100">
      <FullWidthSection extraClasses={["bg-black-100", "p-0", "relative"]}>
        <FlashCardNav title="Start" returnPath={`/flash-card/${props.params.slug}`} />
        <Paragraph extraClasses={["animate-pulse flex items-center justify-center w-full h-full gap-4"]}>
          Starting Your Deck
          <Loader className="animate-spin" />
        </Paragraph>
        <div className="mx-auto flex w-full max-w-[1140px] flex-col gap-8 py-8">
          {props.children}
        </div>
      </FullWidthSection>
    </div>
  );
}