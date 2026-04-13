import request from "supertest";
import app from "../src/app";
import { pool } from "../src/db";

let createdSessionId;

describe("Sessions Routes", () => {
  it("should create a new session", async () => {
    const res = await request(app).post("/api/sessions").send({
      user_id: 1,
      token: "test-token-abc123",
      expires_at: "2099-12-31 23:59:59",
    });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toEqual(
      expect.objectContaining({
        id: expect.any(Number),
        user_id: 1,
        token: "test-token-abc123",
      })
    );
    createdSessionId = res.body.id;
  });

  it("should respond a list of sessions", async () => {
    const res = await request(app).get("/api/sessions");
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("should get a session by id", async () => {
    const res = await request(app).get(`/api/sessions/${createdSessionId}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual(
      expect.objectContaining({
        id: createdSessionId,
        token: expect.any(String),
      })
    );
  });

  it("should delete a session by id", async () => {
    const res = await request(app).delete(`/api/sessions/${createdSessionId}`);
    expect(res.statusCode).toEqual(204);
  });

  afterAll(async () => {
    await pool.end();
  });
});
