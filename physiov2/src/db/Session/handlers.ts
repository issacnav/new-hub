import db from "@/db";
import { setSessionCookie } from "./actions";
import { v4 } from "uuid";

export const newValidSession = async (userId: string) => {
  const now = new Date();
  // add thirty days
  now.setDate(now.getDate() + 30);

  const session = await db.session.create({
    data: {
      userId,
      expires: now,
      sessionToken: v4(),
    },
  });

  setSessionCookie(session.id, session.expires);

  return session;
};
