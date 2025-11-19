import { HeadingThree } from "@/components/Native/Heading/HeadingThree";
import { findDeckById } from "@/db/Deck";
import { Button } from "@/components/Native/Button/Button";
import { validateSession } from "@/db/User/actions";
import { Role } from "@prisma/client";
import { redirect } from "next/navigation";
import { AdminInstanceHeading } from "@/components/instance/AdminInstanceHeading";
import { getUniqueDeck } from "@/db/actions/deck.actions";
import { findAllCategories } from "@/db/Quiz";
import { EditDeck } from "@/components/Models/Deck/editDeck";

export default async function IdPage({
  params: { id },
}: {
  params: { id: string };
}) {
  const user = await validateSession();

  if (!user || user.role !== Role.ADMIN) {
    return redirect("/admin/auth?next=/admin/flash-card/edit/[id]");
  }

  const deck = await getUniqueDeck(id);

  const categories = await findAllCategories();

  if (!deck) {
    return redirect("/admin/flash-card");
  }

  return <EditDeck deck={deck} categories={categories} />;
}
