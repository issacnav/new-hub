import { UserContextProvider } from "@/components/Providers/UserProvider";
import { FullWidthSection } from "../Section/FullWidthSection/FullWidthSection";
import { auth } from "@/auth";
import { PropsWithChildren } from "react";
import { InstanceHeader } from "@/components/Navigation/InstanceHeader";
import { validateSession } from "@/db/User/actions";
import { Footer } from "../Footer/Footer";

interface InstanceLayoutProps extends PropsWithChildren {
  title: string;
  returnTo?: string;
  goBack?: boolean;
}

export default async function InstanceLayout({
  children,
  title,
  returnTo,
  goBack,
}: InstanceLayoutProps) {
  const user = await validateSession();

  return (
    <UserContextProvider initialUser={user}>
      <InstanceHeader title={title} returnTo={returnTo} goBack={goBack} />
      <FullWidthSection isRoot>{children}</FullWidthSection>
      <Footer />
    </UserContextProvider>
  );
}
