import { findDeckBySlug } from "@/db/Deck";
import { validateSession } from "@/db/User/actions";
import { getNextCardFromDeckStoreOrder, getUserDeckInstance } from "@/db/UserDeck";
import { redirect } from "next/navigation";

export default async function Page({
    params: { slug },
}: {
    params: { slug: string };
}) {
    const user = await validateSession();
    if (!user) {
        return redirect(`/sign-in?next=/flash-card/${encodeURIComponent(slug)}/start`);
    }
    const slugToUse = decodeURIComponent(slug);
    let deck = await getUserDeckInstance(user.id, slugToUse, true);
    const flashCardId = await getNextCardFromDeckStoreOrder(deck!);
    const url = `/flash-card/${slug}/${flashCardId}`;
    if (flashCardId) {
        return redirect(url);
    }

    return null;
}