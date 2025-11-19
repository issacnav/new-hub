
import { FullWidthSection } from "@/components/Layout/Section/FullWidthSection/FullWidthSection";
import { validateSession } from "@/db/User/actions";
import { Role } from "@prisma/client";
import { redirect } from "next/navigation";
import { AdminSearchPage } from "../AdminSearchPage";
import { findAllBlogPosts } from "@/db/Blog";
import React from "react";
import { AdminSearchPageItem } from "../AdminSearchPageItem";
import prisma from "@/db";
import { getManyBlogPosts } from "@/db/actions/blog.actions";

export default async function AdminDashboardPage() {
    const user = await validateSession()

    if (!user || user.role !== Role.ADMIN) {
        return redirect("/admin/auth?next=/admin/blog")
    }

    const allBlogPosts = await getManyBlogPosts({
        orderBy: {
            content: {
                createdAt: "desc"
            }
        },
        include: {
            content: {
                include: {
                    categories: {
                        select: {
                            name: true,
                            id: true,
                        },
                    },
                    thumbnail: true,
                },
            },
        },
    })

    return (
        <AdminSearchPage variant="blog">
            {allBlogPosts.map((blogPost) => {
                blogPost.content.thumbnail
                return (
                    <React.Fragment key={blogPost.id}>
                        <div className=" w-full h-[1px] bg-black-200" />
                        <AdminSearchPageItem variant="blog" item={blogPost.content} extraData={blogPost} />
                    </React.Fragment>
                )
            })}
        </AdminSearchPage>
    )
}