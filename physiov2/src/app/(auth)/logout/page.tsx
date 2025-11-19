import { ContainedWidthSection } from "@/components/Layout/Section/ContainedWidthSection/ContainedWidthSection";
import { FullWidthSection } from "@/components/Layout/Section/FullWidthSection/FullWidthSection";
import { LogoutInside } from "./LogoutInside";
import { signOutAction } from "@/actions/Auth";
import { redirect } from "next/navigation";

export default async function Page() {

  // signOutAction({user: false}, new FormData()).then(() => {
  //   return redirect("/");
  // })
  return <LogoutInside />;
}
