'use server';

import type { Prisma } from '@prisma/client';
import type { FullRehabPlan } from '../types';
import db from '..';


export const getUniqueRehabPlan = async (id: string): Promise<FullRehabPlan | null> => {
    return db.rehabPlan.findFirst({
        where: { id },
        include: {
            protocols: {
                include: {
                    steps: true
                }
            },
            content: {
                include: {
                    categories: true,
                    thumbnail: true,
                },
            },
            user: true
        },
    });
}
export const getFirstRehabPlan = async (where: Prisma.RehabPlanWhereInput): Promise<FullRehabPlan | null> => {
    return db.rehabPlan.findFirst({
        where,
        include: {
            protocols: {
                include: {
                    steps: true
                }
            },
            content: {
                include: {
                    categories: true,
                    thumbnail: true,
                },
            },
            user: true
        },
    });
}
export const getManyRehabPlans = async (input?: Prisma.RehabPlanFindManyArgs): Promise<FullRehabPlan[]> => {
    return db.rehabPlan.findMany({
        ...input,
        include: {
            protocols: {
                include: {
                    steps: true
                }
            },
            content: {
                include: {
                    categories: true,
                    thumbnail: true,
                },
            },
            user: true
        },
    });
}