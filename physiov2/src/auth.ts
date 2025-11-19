import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Facebook from "next-auth/providers/facebook";
import Google from "next-auth/providers/google";
import { signInSchema } from "./config/auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import prisma from "./db";

const parseAuthCredentials: (
  credentials: Partial<Record<"email" | "password", unknown>>,
) => Promise<{ email: string | null; password: string | null }> = async (
  credentials: Partial<Record<"email" | "password", unknown>>,
) => {
  return {
    email: credentials.email as string | null,
    password: credentials.password as string | null,
  };
};

const authorizeUser = async (userData: { email: string; password: string }) => {
  return await prisma.user.authorize(userData);
};

export const { auth, handlers, signIn, signOut } = NextAuth({
  session: {
    strategy: "jwt",
  },
  adapter: PrismaAdapter(prisma),
  providers: [
    Facebook,
    Google,
    Credentials({
      name: "credentials",
      id: "credentials",
      // You can specify which fields should be submitted, by adding keys to the `credentials` object.
      // e.g. domain, username, password, 2FA token, etc.
      credentials: {
        email: {
          label: "Email",
          type: "email",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },
      authorize: async (credentials) => {
        // console.log("credentials", credentials)
        try {
          const authCredentials = await parseAuthCredentials(credentials);
          if (!authCredentials.email || !authCredentials.password) {
            throw new Error("Credentials are missing");
          } else {
            const userData = {
              email: authCredentials.email!,
              password: authCredentials.password!,
            };
            const user = await authorizeUser(userData);
            // console.log("user2e4235324t5345", user)
            if (!user) {
              // console.log("user not found");
              // No user found, so this is their first attempt to login
              // meaning this is also the place you could do registration
              throw new Error("User not found.");
            }

            return user;
          }
        } catch (error) {
          // console.log("error", error);
          throw error;
        }
      },
    }),
    Credentials({
      name: "Guest",
      id: "guest",
      // You can specify which fields should be submitted, by adding keys to the `credentials` object.
      // e.g. domain, username, password, 2FA token, etc.
      credentials: {
        email: {
          label: "Email",
          type: "email",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },
      authorize: async (credentials) => {
        try {
          const authCredentials = await parseAuthCredentials(credentials);
          if (!authCredentials.email || !authCredentials.password) {
            throw new Error("Credentials are missing");
          } else {
            const userData = {
              email: authCredentials.email!,
              password: authCredentials.password!,
            };
            const user = await authorizeUser(userData);
            if (!user) {
              console.log("user not found");
              // No user found, so this is their first attempt to login
              // meaning this is also the place you could do registration
              throw new Error("User not found.");
            }

            return user;
          }
        } catch (error) {
          console.log("error", error);
          throw error;
        }
      },
    }),
  ],
  callbacks: {
    jwt(data) {
      // console.log("jwt", data)
      return data.token;
    },
    session(data) {
      // console.log("session iukufhehe", data)
      return data.session;
    },
  },
});
