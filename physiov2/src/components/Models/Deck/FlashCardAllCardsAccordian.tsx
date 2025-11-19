import { Button } from "@/components/Native/Button/Button";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { FullNote } from "@/db/types";
import { Note, Image as DBImage } from "@prisma/client";
import { ChevronDownIcon } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export const FlashCardAllCardsAccordian = ({
  cards,
  order,
}: {
  cards: FullNote[];
  order: PrismaJson.UserDeckOrderStore;
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="w-full overflow-y-hidden rounded-2xl border-4 border-blue-100 bg-white px-6 py-9">
      <div
        className="z-20 flex items-center justify-between bg-white"
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <div className="flex items-center gap-1">
          <div className="relative h-4 w-6 before:absolute before:left-0 before:top-0 before:block before:h-5 before:w-5 before:rounded before:bg-purple-500 after:absolute after:-top-1 after:left-1 after:block after:h-5 after:w-5 after:rounded after:bg-purple-900"></div>
          <Paragraph textColor="text-purple-500">View All Cards</Paragraph>
        </div>
        <Button
          type="button"
          variant="ghost"
          round={true}
          extraClasses={["!py-2 !px-2 mx-0", menuOpen ? "scale-y-[-1]" : ""]}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <ChevronDownIcon />
        </Button>
      </div>
      {menuOpen ? <div className="my-4 border-t border-black-300"></div> : null}
      <div
        className={`z-10 transition-opacity duration-300 ${menuOpen ? "h-fit opacity-100" : "h-0 opacity-0"}`}
      >
        {cards.map((card, index) => {
          return (
            <div
              key={index}
              className="grid w-full grid-cols-2 bg-black-200 p-9"
            >
              <div className="flex">
                <div className="relative h-20 w-20 rounded-lg">
                  <Image
                    src={card.questionImage!.url}
                    alt={card.question}
                    layout="fill"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col">
                  <Paragraph textColor="text-black-400" textSize="text-xs">
                    Front
                  </Paragraph>
                  <Paragraph textSize="text-xs">{card.question}</Paragraph>
                </div>
              </div>
              <div className="flex flex-col">
                <Paragraph textColor="text-black-400" textSize="text-xs">
                  Back
                </Paragraph>
                <Paragraph textSize="text-xs">{card.answer}</Paragraph>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
