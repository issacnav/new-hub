import { HeadingThree } from "@/components/Native/Heading/HeadingThree";
import { findDeckById } from "@/db/Deck";
import { validateSession } from "@/db/User/actions";
import { Button } from "@/components/Native/Button/Button";
import { Role } from "@prisma/client";
import { redirect } from "next/navigation";
import { AdminInstanceHeading } from "@/components/instance/AdminInstanceHeading";
import { getUniqueDeck } from "@/db/actions/deck.actions";

export default async function IdPage({
  params: { id },
}: {
  params: { id: string };
}) {
  const user = await validateSession();

  if (!user || user.role !== Role.ADMIN) {
    return redirect(`/admin/auth?next=/admin/flash-card/delete/${id}`);
  }

  const deck = await getUniqueDeck(id);

  if (!deck) {
    return redirect("/admin/flash-card");
  }

  return (
    <div>
      <AdminInstanceHeading title="Delete Flashcard">
        <Button
          type="link"
          href="/admin/flash-card"
          variant={"purple"}
          extraClasses={["!w-[200px]", "text-center", "!py-3"]}
        >
          Go Back
        </Button>
      </AdminInstanceHeading>
      <p>
        Are you sure you would like to delete the Flashcard: &quote;
        {deck.content.title}&quote;
      </p>
    </div>
  );
}
