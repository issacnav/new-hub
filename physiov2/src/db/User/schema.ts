import { z } from "zod";

export const emailZodField = z
  .string({
    invalid_type_error: "Invalid Email",
  })
  .email({
    message: "Invalid Email Format",
  });

export const nameZodField = z
  .string({
    invalid_type_error: "Invalid Name",
  })
  .min(2, {
    message: "Name must have at least 2 characters",
  });

export const passwordZodField = z
  .string({
    invalid_type_error: "Invalid Password",
  })
  .min(8, {
    message: "Password must have at least 8 characters",
  });

export const loginSchema = z.object({
  email: emailZodField,
  password: passwordZodField,
});

export const registerSchema = z.object({
  email: emailZodField,
  name: nameZodField,
  password: passwordZodField,
});

export const forgotPasswordSchema = z.object({
  email: emailZodField,
});
