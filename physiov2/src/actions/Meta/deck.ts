'use server';

import prisma from "@/db";
import { cache } from "react";
import { getDeckMeta, getQuizMeta } from "./functions";


export const getDeckMetaAction =async (slug: string) => {  
    return getDeckMeta(slug)
}

export const getQuizMetaAction = async (slug: string) => {  
    return getQuizMeta(slug)
}