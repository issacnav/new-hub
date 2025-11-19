import MarketingLayout from "@/components/Layout/TopLevel/MarketingLayout";
import { TopNav } from "@/components/Navigation/TopNav/TopNav";
import { QueryProvider } from "@/components/Providers/QueryProvider";

export default function SearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <MarketingLayout>
      <QueryProvider>{children}</QueryProvider>
    </MarketingLayout>
  );
}
