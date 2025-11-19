
import InstanceLayout from "@/components/Layout/TopLevel/InstanceLayout";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <InstanceLayout title="Create A Flashcard">
      {children}
    </InstanceLayout >
  );
}
