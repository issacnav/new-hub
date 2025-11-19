"use server";
import db from "@/db";
import { Prisma } from "@prisma/client";


const deckInclude: Prisma.RehabPlanInclude = {
    protocols: {
        include: {
            steps: true,
        }
    },
    content: {
        include: {
            categories: {
                select: {
                    name: true,
                    id: true,
                },
            },
        },
    },
};
const fullRehabProtocol = Prisma.validator<Prisma.RehabPlanDefaultArgs>()({
    include: deckInclude,
});
export type FullRehabProtocol = Prisma.RehabPlanGetPayload<typeof fullRehabProtocol>;
export const findRehabProtocolBySlug = async (slug: string) => {
    return db.rehabPlan.findFirst({
        where: { content: { slug } },
        include: deckInclude,
    }) as Promise<FullRehabProtocol | undefined>;
};

export const findRehabProtocolById = async (id: string) => {
    return db.rehabPlan.findFirst({
        where: { id },
        include: deckInclude,
    }) as Promise<FullRehabProtocol | undefined>;
};
export const findAllRehabProtocols = async (input: Prisma.RehabPlanFindManyArgs) => {
    return db.rehabPlan.findMany({
        ...input,
        include: deckInclude,
    }) as Promise<FullRehabProtocol[]>;
};

export const findAllRehabProtocolCount = async (input: Prisma.RehabPlanFindManyArgs) => {
    return db.rehabPlan.count({ where: input.where });
};
