import { validateSession } from "@/db/User/actions";
import { Role } from "@prisma/client";
import { findAllCategories } from "@/db/Quiz";
import { redirect } from "next/navigation";
import { getUniqueBlogPost } from "@/db/actions/blog.actions";
import { EditBlogPost } from "@/components/Models/BlogPost/EditBlogPost";

export default async function IdPage({
  params: { id },
}: {
  params: { id: string };
}) {
  const user = await validateSession();

  if (!user || user.role !== Role.ADMIN) {
    return redirect(`/admin/auth?next=/admin/blog/edit/${id}`);
  }

  const blog = await getUniqueBlogPost(id);

  const categories = await findAllCategories();

  if (!blog) {
    return redirect("/admin/blog");
  }

  return <EditBlogPost blog={blog} categories={categories} />;
}
