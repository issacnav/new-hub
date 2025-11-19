import { PrismaClient, Role, Prisma } from "@prisma/client";
import { compare } from "bcryptjs";

const prismaClientSingleton = () => {
  const _prisma = new PrismaClient().$extends({
    model: {
      user: {
        async authorize(data: { email: string; password: string }) {
          const user = await Prisma.getExtensionContext(this).findFirst({
            where: {
              email: data.email,
            },
          });
          if (user && user.password) {
            const isValid = await compare(data.password, user.password);
            if (isValid) {
              return user;
            }
          }
          return false;
        },
      },
    },
    result: {
      user: {
        isAdmin: {
          needs: { role: true },
          compute(user) {
            return user.role === Role.ADMIN;
          },
        },
      },
    },
  });
  return _prisma;
};

declare global {
  var prismaGlobal: undefined | ReturnType<typeof prismaClientSingleton>;
  namespace PrismaJson {
    type UserDeckOrderStore = {
      [key: number]: string;
    };
    type UserDeckViewStore = {
      [key: string]: {
        confidence: 0 | 1 | 2 | 3 | 4;
        viewedAt?: Date;
      };
    };
  }
}

const prisma = globalThis.prismaGlobal ?? prismaClientSingleton();

export default prisma;

if (process.env.NODE_ENV !== "production") globalThis.prismaGlobal = prisma;
