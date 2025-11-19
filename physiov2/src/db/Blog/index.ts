"use server";

import db from "@/db";
import {
  Prisma,
  ContentType,
  HorizontalChoices,
  VerticalChoices,
} from "@prisma/client";
import { RawDraftContentState } from "draft-js";

const blogPostInclude: Prisma.BlogPostInclude = {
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
};

const fullBlogPost = Prisma.validator<Prisma.BlogPostDefaultArgs>()({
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
});
type FullBlogPost = Prisma.BlogPostGetPayload<typeof fullBlogPost>;
type Inside = FullBlogPost["content"]["thumbnail"];
export const findBlogPostBySlug = async (slug: string) => {
  return db.blogPost.findFirst({
    where: { content: { slug } },
    include: blogPostInclude,
  });
};
export const findBlogPostById = async (id: string) => {
  return db.blogPost.findFirst({
    where: { id },
    include: blogPostInclude,
  });
};
export const findAllBlogPosts = async (input: Prisma.BlogPostFindManyArgs) => {
  return db.blogPost.findMany({
    ...input,
    include: blogPostInclude,
  });
};

export const findAllBlogPostCount = async (
  input: Prisma.BlogPostFindManyArgs,
) => {
  return db.blogPost.count({ where: input.where });
};

export const createBlogPost = async (
  title: string,
  readTime: number,
  description: string,
  thumbnail: string,
  content: RawDraftContentState,
  pills: {
    id: string;
  }[],
) => {
  const admin = await db.user.findFirst({
    where: {
      role: "ADMIN",
    },
  });
  if (!admin) {
    throw new Error("Admin user not found");
  }

  await db.blogPost.create({
    data: {
      body: content,
      readingTime: readTime,
      content: {
        create: {
          title: title,
          description: description,
          slug: title.toLowerCase(),
          contentType: ContentType.BLOG_POST,
          thumbnail: {
            create: {
              url: thumbnail,
              width: 100,
              height: 100,
              horizontal: HorizontalChoices.CENTER,
              vertical: VerticalChoices.MIDDLE,
              maintainAspectRatio: true,
              deleteHash: "",
            },
          },
          categories: {
            connect: pills,
          },
        },
      },
      user: {
        connect: {
          id: admin.id,
        },
      },
    },
  });
};

export const publishBlogPost = async (
  title: string,
  readTime: number,
  description: string,
  thumbnail: string,
  content: RawDraftContentState,
  pills: {
    id: string;
  }[],
) => {
  const admin = await db.user.findFirst({
    where: {
      role: "ADMIN",
    },
  });
  if (!admin) {
    throw new Error("Admin user not found");
  }

  await db.blogPost.create({
    data: {
      body: content,
      readingTime: readTime,
      content: {
        create: {
          title: title,
          description: description,
          slug: title.toLowerCase(),
          contentType: ContentType.BLOG_POST,
          thumbnail: {
            create: {
              url: thumbnail,
              width: 100,
              height: 100,
              horizontal: HorizontalChoices.CENTER,
              vertical: VerticalChoices.MIDDLE,
              maintainAspectRatio: true,
              deleteHash: "",
            },
          },
          categories: {
            connect: pills,
          },
          published: true,
        },
      },
      user: {
        connect: {
          id: admin.id,
        },
      },
    },
  });
};

export const editBlogPost = async (
  id: string,
  title: string,
  readTime: number,
  description: string,
  thumbnail: string,
  contentState: RawDraftContentState,
  pills: {
    id: string;
  }[],
) => {
  const blogPost = await db.blogPost.findFirst({
    where: { id },
  });

  await db.blogPost.update({
    where: {
      id,
    },
    data: {
      body: contentState,
      readingTime: readTime,
    },
  });

  const content = await db.content.update({
    where: {
      id: blogPost?.contentId,
    },
    data: {
      title,
      slug: title.toLowerCase(),
      description,
      categories: {
        connect: pills,
      },
    },
  });

  await db.image.update({
    where: {
      id: content.thumbnailId,
    },
    data: {
      url: thumbnail,
    },
  });
};

export const publishEditBlogPost = async (
  id: string,
  title: string,
  readTime: number,
  description: string,
  thumbnail: string,
  contentState: RawDraftContentState,
  pills: {
    id: string;
  }[],
) => {
  const blogPost = await db.blogPost.findFirst({
    where: { id },
  });

  await db.blogPost.update({
    where: {
      id,
    },
    data: {
      body: contentState,
      readingTime: readTime,
    },
  });

  const content = await db.content.update({
    where: {
      id: blogPost?.contentId,
    },
    data: {
      title,
      slug: title.toLowerCase(),
      description,
      categories: {
        connect: pills,
      },
      published: true,
    },
  });

  await db.image.update({
    where: {
      id: content.thumbnailId,
    },
    data: {
      url: thumbnail,
    },
  });
};

export const deleteBlogPost = async (id: string) => {
  const blogPost = await db.blogPost.findUnique({
    where: { id },
    include: {
      content: {
        include: {
          thumbnail: true,
        },
      },
    },
  });

  if (blogPost) {
    await db.blogPost.delete({
      where: { id },
    });

    await db.content.delete({
      where: { id: blogPost.contentId },
    });

    await db.image.delete({
      where: {
        id: blogPost.content?.thumbnail.id,
      },
    });
  }
};
