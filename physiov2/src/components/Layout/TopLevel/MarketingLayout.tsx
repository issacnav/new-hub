import { UserContextProvider } from "@/components/Providers/UserProvider";
import { FullWidthSection } from "../Section/FullWidthSection/FullWidthSection";
import { auth } from "@/auth";
import { PropsWithChildren } from "react";
import { MarketingHeader } from "@/components/Navigation/MarketingHeader";
import { validateSession } from "@/db/User/actions";
import { Footer } from "../Footer/Footer";

interface MarketingLayoutProps extends PropsWithChildren {}

export default async function MarketingLayout({
  children,
}: MarketingLayoutProps) {
  const user = await validateSession();
  return (
    <UserContextProvider initialUser={user}>
      <MarketingHeader />
      <FullWidthSection isRoot>{children}</FullWidthSection>
      <Footer />
    </UserContextProvider>
  );
}
