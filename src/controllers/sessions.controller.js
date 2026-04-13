import { pool } from "../db.js";

export const getSessions = async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT s.id, s.user_id, u.username, s.token, s.created_at, s.expires_at FROM sessions s JOIN users u ON s.user_id = u.id"
    );
    res.json(rows);
  } catch (error) {
    return res.status(500).json({ message: "Something goes wrong" });
  }
};

export const getSession = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query(
      "SELECT s.id, s.user_id, u.username, s.token, s.created_at, s.expires_at FROM sessions s JOIN users u ON s.user_id = u.id WHERE s.id = ?",
      [id]
    );

    if (rows.length <= 0) {
      return res.status(404).json({ message: "Session not found" });
    }

    res.json(rows[0]);
  } catch (error) {
    return res.status(500).json({ message: "Something goes wrong" });
  }
};

export const createSession = async (req, res) => {
  try {
    const { user_id, token, expires_at } = req.body;

    if (!user_id || !token || !expires_at) {
      return res.status(400).json({
        message: "user_id, token and expires_at (YYYY-MM-DD HH:MM:SS) are required",
      });
    }

    const [rows] = await pool.query(
      "INSERT INTO sessions (user_id, token, expires_at) VALUES (?, ?, ?)",
      [user_id, token, expires_at]
    );
    res.status(201).json({ id: rows.insertId, user_id, token, expires_at });
  } catch (error) {
    return res.status(500).json({ message: "Something goes wrong" });
  }
};

export const deleteSession = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query("DELETE FROM sessions WHERE id = ?", [id]);

    if (rows.affectedRows <= 0) {
      return res.status(404).json({ message: "Session not found" });
    }

    res.sendStatus(204);
  } catch (error) {
    return res.status(500).json({ message: "Something goes wrong" });
  }
};
