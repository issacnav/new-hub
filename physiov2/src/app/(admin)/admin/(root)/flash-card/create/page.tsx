import { HeadingThree } from "@/components/Native/Heading/HeadingThree";
import { findDeckById } from "@/db/Deck";
import { validateSession } from "@/db/User/actions";
import { Role } from "@prisma/client";
import { redirect } from "next/navigation";
import { AdminInstanceHeading } from "@/components/instance/AdminInstanceHeading";
import { Button } from "@/components/Native/Button/Button";
import { CreatePageInside } from "./CreatePageInside";
import { findAllCategories } from "@/db/Quiz";

export default async function CreatePage() {
  const user = await validateSession();

  if (!user || user.role !== Role.ADMIN) {
    return redirect(`/admin/auth?next=/admin/flash-card/create`);
  }

  const categories = await findAllCategories();

  return <CreatePageInside userId={user.id} categories={categories} />;
}
