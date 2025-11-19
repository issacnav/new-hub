import { validateSession } from "@/db/User/actions";
import { Role } from "@prisma/client";
import { redirect } from "next/navigation";

export default async function AdminDashboardPage() {
    const user = await validateSession()

    if (!user || user.role !== Role.ADMIN) {
        return redirect("/admin/auth?next=/admin/blog")
    } else {
        return redirect("/admin/blog")
    }
}