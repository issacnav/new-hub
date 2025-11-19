import { DeckFrom } from "@/components/Models/Deck/DeckForm";
import { Button } from "@/components/Native/Button/Button";
import { HeadingFive } from "@/components/Native/Heading/HeadingFive";
import { HeadingFour } from "@/components/Native/Heading/HeadingFour";
import { HeadingThree } from "@/components/Native/Heading/HeadingThree";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { validateSession } from "@/db/User/actions";
import Link from "next/link";
import { redirect } from "next/navigation";
import { SettingsForm } from "./SettingsForm";
import { getUserDeckInstance } from "@/db/UserDeck";

export default async function FlashCardSettingPage({
  params: { slug },
  searchParams: { id },
}: {
  params: { slug: string };
  searchParams: {
    id?: string
  }
}) {
  const user = await validateSession();

  if (!user) {
    const suffix = id ? `?id=${id}` : '';
    return redirect(
      `/sign-in?next=/flash-card/${encodeURIComponent(slug)}/settings${suffix}`,
    );
  }

  const exisitingDeck = await getUserDeckInstance(user.id, slug, false, id);

  return (
    <SettingsForm deck={exisitingDeck} />
  );
}
