"use server";

import { signIn, signOut } from "@/auth";
import { revalidatePath } from "next/cache";

export async function signInCredentialsAction(formData: FormData) {
  // console.log("formData", formData)
  return await signIn("credentials", formData);
}

export async function signInGuestAction(formData: FormData) {
  return await signIn("guest", formData);
}

export async function signInFacebookAction() {
  return await signIn("facebook");
}

export async function signInGoogleAction() {
  return await signIn("google");
}

export async function signOutAction(
  prev: { user: boolean },
  formData: FormData,
) {
  try {
    revalidatePath("/sign-in");
    await signOut();
  } catch (error) {
    // console.log("error", error)
  } finally {
    return {
      user: false,
    };
  }
}
