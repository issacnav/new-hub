import { FullWidthSection } from "@/components/Layout/Section/FullWidthSection/FullWidthSection";
import { HeadingFive } from "@/components/Native/Heading/HeadingFive";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { LoaderCircleIcon } from "lucide-react";
import { RatingBar } from "@/components/Common/RatingBar";

export const FlashCardLoadingInstance = () => {
  return (
    <FullWidthSection
      extraClasses={[
        "min-w-full flex flex-row justify-center transition-transform duration-700",
      ]}
    >
      <div className="flex w-fit min-w-[100vw] max-w-[800px] flex-col gap-6 sm:min-w-[80vw] md:min-w-[60vw]">
        <div className="flex w-full flex-col gap-1">
          <Paragraph>Studied by --- people</Paragraph>
          <RatingBar rating={0} />
        </div>
        <div className=" h-[700px] min-h-[700px] w-full">
          <div className={`relative h-full duration-700`}>
            <div className="absolute h-full w-full animate-pulse">
              <div className="relative flex min-h-[700px] w-full flex-col items-center justify-start gap-2.5 rounded-2xl border-4 border-blue-100 bg-white px-6 py-9">
                <div className="flex h-full w-full grow items-center justify-center">
                  <HeadingFive extraClasses={["text-center"]}>
                    Loading Card Deck
                  </HeadingFive>
                </div>
                <div className="flex h-full w-full items-center justify-center">
                  <LoaderCircleIcon className="h-6 w-6 animate-spin" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FullWidthSection>
  );
};
