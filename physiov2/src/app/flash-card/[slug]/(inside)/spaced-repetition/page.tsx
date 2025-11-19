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
import FlashCardSPInside from "./Inside";

export default async function FlashCardSettingPage({
  params: { slug },
}: {
  params: { slug: string };
}) {
  const user = await validateSession();
  // console.log("user", user)
  if (!user) {
    return redirect(
      `/sign-in?next=/flash-card/${encodeURIComponent(slug)}/spaced-repetition`,
    );
  }

  return <SPForm slug={slug} userId={user.id} />;
  // let deck = await getSPUserDeckInstance(user.id, slug);
  // console.log("deck", user.id, slug, deck)
  // if (!deck) {
  // }

  // return redirect(
  //   `/flash-card/${encodeURIComponent(slug)}/spaced-repetition/start`,
  // );
}
