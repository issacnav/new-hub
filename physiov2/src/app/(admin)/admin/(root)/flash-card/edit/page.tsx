import { redirect } from "next/navigation";

export default function NoPage() {
    return redirect("/admin/flash-card")
}