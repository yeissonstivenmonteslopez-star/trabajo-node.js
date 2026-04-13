import { Router } from "express";
import {
  getSessions,
  getSession,
  createSession,
  deleteSession,
} from "../controllers/sessions.controller.js";

const router = Router();

// GET all sessions
router.get("/sessions", getSessions);

// GET a session by id
router.get("/sessions/:id", getSession);

// CREATE a session
router.post("/sessions", createSession);

// DELETE a session
router.delete("/sessions/:id", deleteSession);

export default router;
