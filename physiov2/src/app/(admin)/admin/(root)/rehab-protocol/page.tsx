import { FullWidthSection } from "@/components/Layout/Section/FullWidthSection/FullWidthSection";
import { validateSession } from "@/db/User/actions";
import { Role } from "@prisma/client";
import { redirect } from "next/navigation";
import { AdminSearchPage } from "../AdminSearchPage";
import { findAllRehabProtocols } from "@/db/RehabProtocol";
import { AdminSearchPageItem } from "../AdminSearchPageItem";
import React from "react";
import prisma from "@/db";
import { getManyRehabPlans } from "@/db/actions/rehab.actions";

export default async function AdminDashboardPage() {
    const user = await validateSession()

    if (!user || user.role !== Role.ADMIN) {
        return redirect("/admin/auth?next=/admin/rehab-protocol")
    }

    const allRehabProtocols = await getManyRehabPlans({
        orderBy: {
            content: {
                createdAt: "desc"
            }
        },
        include: {
            content: {
                include: {
                    thumbnail: true
                }
            },
            protocols: true
        }
    })

    return (
        <AdminSearchPage variant="rehab-protocol">
            {allRehabProtocols.map((rehabProtocol) => {
                return (
                    <React.Fragment key={rehabProtocol.id}>
                        <div className=" w-full h-[1px] bg-black-200" />
                        <AdminSearchPageItem variant="rehab-protocol" item={rehabProtocol.content} extraData={rehabProtocol} />
                    </React.Fragment>
                )
            })}
        </AdminSearchPage>
    )
}