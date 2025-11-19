// import { DeckFrom } from "@/components/Models/Deck/DeckForm";
// import { Button } from "@/components/Native/Button/Button";
// import { HeadingFour } from "@/components/Native/Heading/HeadingFour";
// import { HeadingThree } from "@/components/Native/Heading/HeadingThree";
// import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
// import { FullContent, FullNote } from "@/db/types";
// import Carousel from "../[slug]/[id]/Carousel";
// import { getDeckMetaAction } from "@/actions/Meta/deck";
// import { validateSession } from "@/db/User/actions";
// import { getSPUserDeckInstance } from "@/db/UserDeck";
// import { findIndexOfIdInDeckStore } from "@/utils/deck";
// import { redirect, notFound } from "next/navigation";
// import { PropsWithChildren, useMemo } from "react";
// import { InsidePage } from "./Inside";

export default async function FlashCardSPPage() {
  // const user = await validateSession();

  // if (!user) {
  //   return redirect(
  //     `/sign-in?next=/flash-card/spaced-repetition`,
  //   );
  // }

  // let cards = await getSPUserDeckInstance(user.id);
  // if (!cards) {
  //   notFound()
  // }

  // // const index = findIndexOfIdInDeckStore(deck.order, props.params.id);
  // // if (index !== 0 && !index) {
  // //   notFound()
  // // }

  // const index = 0;

  // // const deckMeta = await getDeckMetaAction(props.params.slug)
  // // if (!deckMeta) {
  // //   notFound()
  // // }

  // console.log("cards", cards);
  return (
    <div className="align-to mx-auto flex max-w-[1280px] flex-col justify-center gap-6">
      {/* <InsidePage cards={cards} user={user} /> */}
    </div>
  );
}
