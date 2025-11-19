"use server";

import { compare } from "@node-rs/bcrypt";
import {
  FullUserWithRelations,
  createUser,
  getFullUserFromSessionId,
  getFullUserFromUserEmail,
  getFullUserFromUserId,
  getUser,
} from "./handlers";
import { forgotPasswordSchema, loginSchema, registerSchema } from "./schema";
import { newValidSession } from "../Session/handlers";
import { redirect } from "next/navigation";
import { clearSessionCookie, getSessionCookie } from "../Session/actions";
import { cache } from "react";
import { auth } from "@/auth";
import { convertDatesToStrings } from "@/utils/date";

export const login = async (
  prevState: {
    email: string;
    password: string;
    general: string;
  },
  formData: FormData,
) => {
  const validatedFields = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  let emailError = "";
  let passwordError = "";

  if (!validatedFields.success) {
    validatedFields.error.errors.forEach((error) => {
      if (error.path[0] === "email") {
        emailError = error.message;
      } else if (error.path[0] === "password") {
        passwordError = error.message;
      }
    });

    if (emailError.length > 0 || passwordError.length > 0) {
      return {
        email: emailError,
        password: passwordError,
        general: "",
      };
    }
  } else {
    const user = await getUser({ email: validatedFields.data.email });
    if (user) {
      const isPassValid = user.password
        ? await compare(validatedFields.data.password, user.password)
        : true;
      if (isPassValid) {
        await newValidSession(user.id);

        const next = formData.get("next");

        redirect(next ? next.toString() : "/dashboard/my-dashboard");
      }
    }
  }
  return {
    email: "",
    password: "",
    general: "Unable To Authenticate User",
  };
};

export const register = async (
  prevState: {
    email: string;
    name: string;
    password: string;
    general: string;
  },
  formData: FormData,
) => {
  const validatedFields = registerSchema.safeParse({
    email: formData.get("email"),
    name: formData.get("name"),
    password: formData.get("password"),
  });

  let emailError = "";
  let nameError = "";
  let passwordError = "";

  if (!validatedFields.success) {
    validatedFields.error.errors.forEach((error) => {
      if (error.path[0] === "email") {
        emailError = error.message;
      } else if (error.path[0] === "password") {
        passwordError = error.message;
      } else if (error.path[0] === "name") {
        passwordError = error.message;
      }
    });

    if (
      emailError.length > 0 ||
      passwordError.length > 0 ||
      nameError.length > 0
    ) {
      return {
        email: emailError,
        name: nameError,
        password: passwordError,
        general: "",
      };
    }
  } else {
    const user = await getUser({ email: validatedFields.data.email });
    if (user) {
      return {
        email: "User Already Exists",
        name: "",
        password: "",
        general: "",
      };
    } else {
      const user = await createUser(
        validatedFields.data.name,
        validatedFields.data.email,
        validatedFields.data.password,
      );
      await newValidSession(user.id);

      const next = formData.get("next");

      redirect(next ? next.toString() : "/dashboard/my-dashboard");
    }
  }
  return {
    email: "",
    name: "",
    password: "",
    general: "Unable To Register User",
  };
};

// [ ] TODO: Implement forgotPassword
export const forgotPassword = async (
  prevState: {
    email: string;
    general: string;
  },
  formData: FormData,
) => {
  const validatedFields = forgotPasswordSchema.safeParse({
    email: formData.get("email"),
  });

  let emailError = "";

  if (!validatedFields.success) {
    validatedFields.error.errors.forEach((error) => {
      if (error.path[0] === "email") {
        emailError = error.message;
      }
    });

    if (emailError.length > 0) {
      return {
        email: emailError,
        general: "",
      };
    }
  } else {
    const user = await getUser({ email: validatedFields.data.email });
    // if (user) {
    //     const isPassValid = await compare(validatedFields.data.password, user.password)
    //     if (isPassValid) {
    //         const session = await newValidSession(user.id)

    //         return getFullUserFromSessionId(session.id)
    //     }
    // }

    return "success";
  }
  return {
    email: "",
    general: "Unable To Register User",
  };
};

export const validateSession = async () => {
  const session = await auth();
  // console.log(session)

  if (session && session.user && session.user?.email) {
    const user = await getFullUserFromUserEmail(session.user.email);
    if (user) {
      return user;
    }
  }

  return null;
};

export const logout: () => Promise<void> = async () => {
  await clearSessionCookie();
};
