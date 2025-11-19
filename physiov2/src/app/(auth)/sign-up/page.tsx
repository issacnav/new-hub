import { SignUpPage } from "@/components/Pages/Auth/SignUpPage";
import { validateSession } from "@/db/User/actions";
import { redirect } from "next/navigation";

export default async function Page({
  searchParams: { next },
}: {
  searchParams: { next: string };
}) {
  const user = await validateSession();
  if (user) {
    return redirect("/dashboard/my-dashboard");
  }
  return <SignUpPage next={next} />;
}
