import { ContainedWidthSection } from "@/components/Layout/Section/ContainedWidthSection/ContainedWidthSection";
import { FullWidthSection } from "@/components/Layout/Section/FullWidthSection/FullWidthSection";
import { validateSession } from "@/db/User/actions";
import { redirect } from "next/navigation";

export default async function Page() {
  const user = await validateSession();
  if (!user) {
    return redirect("/sign-in");
  }

  return (
    <FullWidthSection extraClasses={["bg-black-100", "h-full"]}>
      <ContainedWidthSection extraClasses={["group/search", "h-full"]}>
        <h1>Dashboard</h1>
      </ContainedWidthSection>
    </FullWidthSection>
  );
}
