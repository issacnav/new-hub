import { Paragraph } from "@/components/Native/Paragraph/Paragraph";

export const FlashCardPageNumber = ({
  pageNumber,
  totalPages,
  indexFromOne = false,
}: {
  pageNumber: number;
  totalPages: number;
  indexFromOne?: boolean;
}) => {
  const numToUse = indexFromOne ? pageNumber : pageNumber + 1;
  return (
    <Paragraph
      textColor="text-black-400"
      textSize="text-sm"
      extraClasses={["text-opacity-50"]}
    >
      Card {numToUse}/{totalPages}
    </Paragraph>
  );
};
