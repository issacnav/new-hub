import { validateSession } from "@/db/User/actions";
import { Role } from "@prisma/client";
import { redirect } from "next/navigation";
import { AdminInstanceHeading } from "@/components/instance/AdminInstanceHeading";
import { findRehabProtocolById } from "@/db/RehabProtocol";
import { Button } from "@/components/Native/Button/Button";
import { getUniqueRehabPlan } from "@/db/actions/rehab.actions";

export default async function IdPage({
  params: { id },
}: {
  params: { id: string };
}) {
  const user = await validateSession();

  if (!user || user.role !== Role.ADMIN) {
    return redirect(`/admin/auth?next=/admin/rehab-protocol/delete/${id}`);
  }

  const rehabProtocol = await getUniqueRehabPlan(id);

  if (!rehabProtocol) {
    return redirect("/admin/rehab-protocol");
  }

  return (
    <div>
      <AdminInstanceHeading title="Delete Rehab Protocol">
        <Button
          type="link"
          href="/admin/rehab-protocol"
          variant={"purple"}
          extraClasses={["!w-[200px]", "text-center", "!py-3"]}
        >
          Go Back
        </Button>
      </AdminInstanceHeading>
      <p>
        Are you sure you would like to delete the Rehab Protocol: &quote;
        {rehabProtocol.content.title}&quote;
      </p>
    </div>
  );
}
