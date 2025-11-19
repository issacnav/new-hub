import { DeckFrom } from "@/components/Models/Deck/DeckForm";
import { Button } from "@/components/Native/Button/Button";
import { HeadingFive } from "@/components/Native/Heading/HeadingFive";
import { HeadingFour } from "@/components/Native/Heading/HeadingFour";
import { HeadingThree } from "@/components/Native/Heading/HeadingThree";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { validateSession } from "@/db/User/actions";
import Link from "next/link";
import { redirect } from "next/navigation";
import { SPTimeInput } from "./SPTimeInput";
import { CheckIcon } from "lucide-react";
import { CheckBox } from "./CheckBox";
import { SPForm } from "./SPForm";
import { getSPUserDeckInstance } from "@/db/UserDeck";
import { RatingBar } from "@/components/Common/RatingBar";
import { FullWidthSection } from "@/components/Layout/Section/FullWidthSection/FullWidthSection";
import { FlashCardNav } from "@/components/Navigation/FlashCardNav";
import { FullContent, FullDeck, FullNote } from "@/db/types";
// import { ActionBar } from "../../[id]/ActionBar";
// import Carousel from "../../[id]/Carousel";
// import { ConfidenceBar } from "../../[id]/ConfidenceBar";
import { Card, UserDeck } from "@prisma/client";

export default function FlashCardSPInside({
  deck,
}: {
  deck: {
    deck: UserDeck;
    learn: Card[];
    new: Card[];
    review: Card[];
  };
}) {
  const initIndex = 0;

  const cardIds = deck.learn.map((card) => card.noteId);
  const cards = (deck.deck as unknown as FullDeck).cards.filter((card) =>
    cardIds.includes(card.id),
  );
  // console.log("cards", cards);

  return <></>;
  // return (
  //   <>
  //     <FlashCardNav
  //       title={
  //         ((deck.deck as unknown as FullDeck).content as FullContent).title ??
  //         "Title"
  //       }
  //     />
  //     <div className="h-full w-full bg-black-100">
  //       <FullWidthSection extraClasses={["bg-black-100", "p-0", "relative"]}>
  //         {/* <AnimationLink prefetch={true} className={"absolute inset-4"} href={`/flash-card/${deck.deck.content.slug}/${getPreviousCardFromDeckStore(deck.userConfig, props.params.id)}`}>Back</AnimationLink>
  //               <AnimationLink prefetch={true} className={"absolute inset-4 left-8"} href={`/flash-card/${deck.deck.content.slug}/${getNextCardFromDeckStore(deck.userConfig, props.params.id)}`}>Next</AnimationLink> */}
  //         <div className="mx-auto flex w-fit flex-col gap-8 py-8">
  //           <div className="h-fit w-full px-16">
  //             <Paragraph>Studied by -- people</Paragraph>
  //             <RatingBar rating={4.5} />
  //           </div>
  //           <Carousel
  //             initIndex={initIndex}
  //             deck={deck.deck}
  //             content={
  //               (deck.deck as unknown as FullDeck).content as FullContent
  //             }
  //             cards={cards as FullNote[]}
  //             order={deck.deck.order}
  //           />
  //           <div className="h-fit w-full px-16">
  //             <ConfidenceBar deck={deck.deck} />
  //           </div>
  //           <div className="h-fit w-full px-16">
  //             <ActionBar deck={deck.deck} />
  //           </div>
  //         </div>
  //       </FullWidthSection>
  //     </div>
  //   </>
  // );
}
