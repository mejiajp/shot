import { Request, Response } from "express";
import * as userService from "../services/users.service";

export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await userService.getUsersAll();

    return res.status(200).json(users);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Failed to fetch users, Error, ", error });
  }
};

export const createUser = async (req: Request, res: Response) => {
  const { username, password, role } = req.body;

  if (!username || !password || !role) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    const newUser = await userService.createUser({
      username,
      password,
      role,
    });

    return res.status(201).json(newUser);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to create user",
      error,
    });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { username, role } = req.body;

  if (!username?.trim() || !["ADMIN", "BASIC"].includes(role)) {
    return res.status(400).json({
      message: "Valid username and role are required.",
    });
  }

  try {
    const updatedUser = await userService.updateUser(id, username.trim(), role);

    return res.status(200).json({
      message: "User updated successfully.",
      user: updatedUser,
    });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === "USER_NOT_FOUND") {
        return res.status(404).json({ message: "User not found." });
      }

      if (error.message === "LAST_ACTIVE_ADMIN") {
        return res.status(400).json({
          message: "At least one active administrator must remain.",
        });
      }
    }

    return res.status(500).json({
      message: "Failed to update user.",
    });
  }
};

export const deactivateUser = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const deactivatedUser = await userService.deactivateUser(id);

    return res.status(200).json({
      message: "User deactivated successfully.",
      user: deactivatedUser,
    });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === "USER_NOT_FOUND") {
        return res.status(404).json({ message: "User not found." });
      }

      if (error.message === "USER_ALREADY_DEACTIVATED") {
        return res.status(400).json({
          message: "This account is already deactivated.",
        });
      }

      if (error.message === "LAST_ACTIVE_ADMIN") {
        return res.status(400).json({
          message: "At least one active administrator must remain.",
        });
      }
    }

    return res.status(500).json({
      message: "Failed to deactivate user.",
    });
  }
};
