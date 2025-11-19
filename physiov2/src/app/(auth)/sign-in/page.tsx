import { SignInPage } from "@/components/Pages/Auth/SignInPage";
import { validateSession } from "@/db/User/actions";
import { redirect } from "next/navigation";

export default async function Page({
  searchParams: { next },
}: {
  searchParams: { next: string };
}) {
  const user = await validateSession();
  if (user) {
    if (next) {
      return redirect(`${next}`);
    }
    return redirect("/dashboard/my-dashboard");
  }
  return <SignInPage next={next} />;
}
