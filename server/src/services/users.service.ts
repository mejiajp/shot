import { PrismaClient, Role } from "@prisma/client";
import { CreateUserInput } from "../types/user.types";

const prisma = new PrismaClient();

export const getUsersAll = async () => {
  return await prisma.user.findMany();
};

export const createUser = async (user: CreateUserInput) => {
  const { username, password, role } = user;

  return await prisma.user.create({
    data: {
      username,
      password,
      role,
    },
  });
};

export const updateUser = async (id: string, username: string, role: Role) => {
  return await prisma.$transaction(
    async (tx) => {
      const existingUser = await tx.user.findUnique({
        where: { id },
      });

      if (!existingUser) {
        throw new Error("USER_NOT_FOUND");
      }

      // Prevent removing the last active administrator.
      if (
        existingUser.isActive &&
        existingUser.role === "ADMIN" &&
        role !== "ADMIN"
      ) {
        const activeAdmins = await tx.user.count({
          where: {
            role: "ADMIN",
            isActive: true,
          },
        });

        if (activeAdmins <= 1) {
          throw new Error("LAST_ACTIVE_ADMIN");
        }
      }

      return await tx.user.update({
        where: { id },
        data: {
          username,
          role,
        },
        select: {
          id: true,
          username: true,
          role: true,
          isActive: true,
        },
      });
    },
    {
      isolationLevel: "Serializable",
    }
  );
};

export const deactivateUser = async (id: string) => {
  return await prisma.$transaction(
    async (tx) => {
      const user = await tx.user.findUnique({
        where: { id },
      });

      if (!user) {
        throw new Error("USER_NOT_FOUND");
      }

      if (!user.isActive) {
        throw new Error("USER_ALREADY_DEACTIVATED");
      }

      if (user.role === "ADMIN") {
        const activeAdmins = await tx.user.count({
          where: {
            role: "ADMIN",
            isActive: true,
          },
        });

        if (activeAdmins <= 1) {
          throw new Error("LAST_ACTIVE_ADMIN");
        }
      }

      return await tx.user.update({
        where: { id },
        data: {
          isActive: false,
        },
        select: {
          id: true,
          username: true,
          role: true,
          isActive: true,
        },
      });
    },
    {
      isolationLevel: "Serializable",
    }
  );
};
