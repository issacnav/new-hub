import { FullWidthSection } from "@/components/Layout/Section/FullWidthSection/FullWidthSection";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { findIndexOfIdInDeckStore } from "@/utils/deck";
import { notFound, redirect } from "next/navigation";
import { PropsWithChildren } from "react";
import Carousel from "./Carousel";
import { RatingBar } from "@/components/Common/RatingBar";
import { validateSession } from "@/db/User/actions";
import { getUserDeckInstance } from "@/db/UserDeck";
import { ConfidenceBar } from "./ConfidenceBar";
import { ActionBar } from "./ActionBar";
import { FullContent, FullNote } from "@/db/types";
import { getDeckMetaAction } from "@/actions/Meta/deck";
import InstanceLayout from "@/components/Layout/TopLevel/InstanceLayout";

export default async function Layout(
  props: PropsWithChildren<{
    params: { slug: string; id: string };
  }>,
) {
  const user = await validateSession();

  // if (!user) {
  //   return redirect(
  //     `/sign-in?next=/flash-card/${encodeURIComponent(props.params.slug)}/${props.params.id}`,
  //   );
  // }

  // let deck = await getUserDeckInstance(user.id, props.params.slug);
  // if (!deck) {
  //   notFound();
  // }

  // const deckMeta = await getDeckMetaAction(props.params.slug);
  // if (!deckMeta) {
  //   notFound();
  // }

  return (
    <InstanceLayout
      title={"test"}
      returnTo={`/flash-card/${props.params.slug}`}
    >
      <div className="h-full w-full bg-black-100">
        <FullWidthSection extraClasses={["bg-black-100", "p-0", "relative"]}>
          {/* <AnimationLink prefetch={true} className={"absolute inset-4"} href={`/flash-card/${deck.deck.content.slug}/${getPreviousCardFromDeckStore(deck.userConfig, props.params.id)}`}>Back</AnimationLink>
                <AnimationLink prefetch={true} className={"absolute inset-4 left-8"} href={`/flash-card/${deck.deck.content.slug}/${getNextCardFromDeckStore(deck.userConfig, props.params.id)}`}>Next</AnimationLink> */}
          <div className="mx-auto flex w-fit flex-col gap-8 py-8">
            <div className="h-fit w-full px-16">
              <Paragraph>Studied by -- people</Paragraph>
              <RatingBar rating={4.5} />
            </div>
            {props.children}
            {/* <Carousel
              initIndex={index}
              deck={deck}
              content={deck.deck.content as unknown as FullContent}
              cards={deck.deck.cards as FullNote[]}
              order={deck.order}
            /> */}
            <div className="h-fit w-full px-16">
              {/* <ConfidenceBar deck={deck} /> */}
            </div>
            <div className="h-fit w-full px-16">
              {/* <ActionBar deck={deck} /> */}
            </div>
          </div>
        </FullWidthSection>
      </div>
    </InstanceLayout>
  );
}
