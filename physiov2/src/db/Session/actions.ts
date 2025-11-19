"use server";
import { cookies } from "next/headers";
export const getSessionCookie = async (): Promise<string | undefined> => {
  const cookie = cookies().get(process.env.AUTH_SECRET!);

  return cookie ? cookie.value : undefined;
};
export const setSessionCookie = (
  sessionId: string,
  expiry: Date | string,
): boolean => {
  try {
    cookies().set(process.env.AUTH_SECRET!, sessionId, {
      expires: new Date(expiry),
      secure: process.env.NODE_ENV === "production",
    });
    return true;
  } catch (error) {
    // console.error(error)
    return false;
  }
};
export const clearSessionCookie = async (): Promise<boolean> => {
  try {
    cookies().set(process.env.AUTH_SECRET!, "", {
      expires: new Date(),
    });
    return true;
  } catch (error) {
    // console.error(error)
    return false;
  }
};
