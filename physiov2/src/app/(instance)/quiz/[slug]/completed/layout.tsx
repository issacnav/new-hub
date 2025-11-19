import { TopNav } from "@/components/Navigation/TopNav/TopNav";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <section className="group/instance h-full">{children}</section>;
}
