import prisma from "@/db";
import { cache } from "react";


export const getDeckMeta = cache(async (slug: string) => {  
    const deck = await prisma.deck.findFirst({
        where: {
            content: {
                slug
            }
        },
        include: {
            content: true
        }
    })

    if (deck && deck.content) {
        return deck
    }

    return false
})

export const getQuizMeta = cache(async (slug: string) => {  
    const quiz = await prisma.quiz.findFirst({
        where: {
            content: {
                slug
            }
        },
        include: {
            content: true
        }
    })

    if (quiz && quiz.content) {
        return quiz.content.title
    }

    return false
})