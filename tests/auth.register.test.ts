import request from "supertest";
import { describe, it, expect, beforeEach } from "vitest";
import { app } from "../src/app.js";
import { clearUsers } from "../src/users/store.js";

describe("auth register", () => {
  beforeEach(() => clearUsers());

  it("registers a valid user", async () => {
    const res = await request(app)
      .post("/auth/register")
      .send({ email: "user@example.com", password: "password123" });

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ email: "user@example.com" });
    expect(res.body).toHaveProperty("id");
    expect(res.body).not.toHaveProperty("password");
    expect(res.body).not.toHaveProperty("passwordHash");
  });

  it("rejects invalid email", async () => {
    const res = await request(app)
      .post("/auth/register")
      .send({ email: "not-an-email", password: "password123" });

    expect(res.status).toBe(400);
  });

  it("rejects short password", async () => {
    const res = await request(app)
      .post("/auth/register")
      .send({ email: "user@example.com", password: "short" });

    expect(res.status).toBe(400);
  });

  it("rejects duplicate email", async () => {
    await request(app)
      .post("/auth/register")
      .send({ email: "dup@example.com", password: "password123" });

    const res = await request(app)
      .post("/auth/register")
      .send({ email: "dup@example.com", password: "password123" });

    expect(res.status).toBe(409);
  });
});