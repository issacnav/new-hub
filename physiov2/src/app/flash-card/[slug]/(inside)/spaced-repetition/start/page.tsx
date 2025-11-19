
import { validateSession } from "@/db/User/actions";
import { redirect } from "next/navigation";
import { getSPUserDeckInstance } from "@/db/UserDeck";
import FlashCardSPInside from "../Inside";

export default async function FlashCardSPStartPage({
  params: { slug },
}: {
  params: { slug: string };
}) {
  const user = await validateSession();

  if (!user) {
    return redirect(
      `/sign-in?next=/flash-card/${encodeURIComponent(slug)}/spaced-repetition/start`,
    );
  }

  return redirect(
    `/flash-card/${encodeURIComponent(slug)}/spaced-repetition`,
  );
  // let deck = await getSPUserDeckInstance(user.id, slug);
  // console.log("deck", slug, deck)
  // if (!deck) {
  // }

  // return <FlashCardSPInside deck={deck} />

}
