'use server';

import type { Prisma } from '@prisma/client';
import type { FullBlogPost } from '../types';
import db from '..';


export const getUniqueBlogPost = async (id: string): Promise<FullBlogPost | null> => {
    return db.blogPost.findFirst({
        where: { id },
        include: {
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
export const getFirstBlogPost = async (where: Prisma.BlogPostWhereInput): Promise<FullBlogPost | null> => {
    return db.blogPost.findFirst({
        where,
        include: {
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
export const getManyBlogPosts = async (input?: Prisma.BlogPostFindManyArgs): Promise<FullBlogPost[]> => {
    return db.blogPost.findMany({
        ...input,
        include: {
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