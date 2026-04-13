import request from "supertest";
import app from "../src/app";
import { pool } from "../src/db";

let createdUserId;

describe("Users Routes", () => {
  it("should create a new user", async () => {
    const res = await request(app).post("/api/users").send({
      username: "testuser",
      email: "testuser@example.com",
      password: "secret123",
    });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toEqual(
      expect.objectContaining({
        id: expect.any(Number),
        username: "testuser",
        email: "testuser@example.com",
      })
    );
    createdUserId = res.body.id;
  });

  it("should respond a list of users", async () => {
    const res = await request(app).get("/api/users");
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: expect.any(Number),
          username: expect.any(String),
          email: expect.any(String),
        }),
      ])
    );
  });

  it("should get a user by id", async () => {
    const res = await request(app).get(`/api/users/${createdUserId}`);
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual(
      expect.objectContaining({
        id: createdUserId,
        username: expect.any(String),
        email: expect.any(String),
      })
    );
  });

  it("should delete a user by id", async () => {
    const res = await request(app).delete(`/api/users/${createdUserId}`);
    expect(res.statusCode).toEqual(204);
  });

  afterAll(async () => {
    await pool.end();
  });
});
