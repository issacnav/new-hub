import db from "@/db";
import { hash } from "@node-rs/bcrypt";
import { cache } from "react";

export const createUser = async (
  name: string,
  email: string,
  password: string,
) => {
  try {
    return db.user.create({
      data: {
        name,
        email,
        password: await hash(password, 10),
      },
    });
  } catch (error) {
    // console.error(error)
    throw new Error("Error creating user");
  }
};

type AtLeastOne<T, U = { [K in keyof T]: Pick<T, K> }> = Partial<T> &
  U[keyof U];

export const getUser = async (
  where: AtLeastOne<{ name?: string; email?: string; id?: string }>,
) => {
  try {
    return db.user.findFirst({
      where,
    });
  } catch (error) {
    // console.error(error)
    throw new Error("Error finding user");
  }
};

export const getSafeUser = async (
  where: AtLeastOne<{ name?: string; email?: string; id?: string }>,
) => {
  try {
    const user = await db.user.findFirst({
      where,
    });

    if (user) {
      user.password = "REMOVED";
    }

    return user;
  } catch (error) {
    // console.error(error)
    throw new Error("Error finding user");
  }
};

export const getFullUserFromSessionId = async (sessionId: string) => {
  try {
    const user = await db.user.findFirst({
      where: {
        sessions: {
          some: {
            id: sessionId,
          },
        },
      },
      include: {
        blogs: true,
        decks: true,
        quizzes: true,
        rehabplans: true,
      },
    });

    if (user) {
      user.password = "REMOVED";
    }

    return user;
  } catch (error) {
    // console.error(error)
    throw new Error("Error finding session and user");
  }
};

export const getFullUserFromUserId = async (userId: string) => { 
  try {
    const user = await db.user.findFirst({
      where: {
        id: userId
      },
      include: {
        blogs: true,
        decks: true,
        quizzes: true,
        rehabplans: true,
      },
    });

    if (user) {
      user.password = "REMOVED";
    }

    return user;
  } catch (error) {
    // console.error(error)
    throw new Error("Error finding session and user");
  }
}
export const getFullUserFromUserEmail = async (email: string) => { 
  try {
    // console.log("email", email)
    const user = await db.user.findFirst({
      where: {
        email
      },
      include: {
        blogs: true,
        decks: true,
        quizzes: true,
        rehabplans: true,
      },
    });

    if (user) {
      user.password = "REMOVED";
    }

    return user;
  } catch (error) {
    console.error(error)
    throw new Error("Error finding session and user");
  }
}
export type FullUserWithRelations = NonNullable<Awaited<ReturnType<typeof getFullUserFromUserId>>>
