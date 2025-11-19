import DashboardSidebar from "@/components/dashboard/Sidebar/DashboardSidebar";
import { UserContextProvider } from "@/components/Providers/UserProvider";
import { FullWidthSection } from "@/components/Layout/Section/FullWidthSection/FullWidthSection";
import { auth } from "@/auth";
import { MarketingHeader } from "@/components/Navigation/MarketingHeader";
import { validateSession } from "@/db/User/actions";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await validateSession();
  return (
    <UserContextProvider initialUser={user}>
      <MarketingHeader />
      <FullWidthSection isRoot>
        <div className="flex h-full bg-black-100 p-0">
          <DashboardSidebar />
          <div className="relative flex-grow">{children}</div>
        </div>
      </FullWidthSection>
    </UserContextProvider>
  );
}
