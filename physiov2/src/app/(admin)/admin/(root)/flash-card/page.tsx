import { FullWidthSection } from "@/components/Layout/Section/FullWidthSection/FullWidthSection";
import { validateSession } from "@/db/User/actions";
import { Role } from "@prisma/client";
import { redirect } from "next/navigation";
import { AdminSearchPage } from "../AdminSearchPage";
import { findAllDecks } from "@/db/Deck";
import React from "react";
import Image from "next/image";
import { HeadingFive } from "@/components/Native/Heading/HeadingFive";
import { Paragraph } from "@/components/Native/Paragraph/Paragraph";
import { Button } from "@/components/Native/Button/Button";
import { FilePenLineIcon, Trash2Icon } from "lucide-react";
import Link from "next/link";
import { AdminSearchPageItem } from "../AdminSearchPageItem";
import prisma from "@/db";
import { getManyDecks } from "@/db/actions/deck.actions";

export default async function AdminDashboardPage() {
    const user = await validateSession()

    if (!user || user.role !== Role.ADMIN) {
        return redirect("/admin/auth?next=/admin/flash-card")
    }

    const allFlashCards = await getManyDecks({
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
            cards: true
        }
    })

    return (
        <AdminSearchPage variant="flash-card">
            {allFlashCards.map((flashCard) => {
                return (
                    <React.Fragment key={flashCard.id}>
                        <div className=" w-full h-[1px] bg-black-200" />
                        <AdminSearchPageItem variant="flash-card" item={flashCard.content} extraData={flashCard} />
                    </React.Fragment>
                )
            })}
        </AdminSearchPage>
    )
}