import { Router } from "express";
import {
  getUsers,
  getUser,
  createUser,
  updateUser,
  deleteUser,
} from "../controllers/users.controller.js";

const router = Router();

// GET all users
router.get("/users", getUsers);

// GET a user by id
router.get("/users/:id", getUser);

// CREATE a user
router.post("/users", createUser);

// UPDATE a user
router.patch("/users/:id", updateUser);

// DELETE a user
router.delete("/users/:id", deleteUser);

export default router;
