import request from "supertest";
import { describe, it, expect, beforeEach } from "vitest";
import { app } from "../src/app.js";
import { clearUsers } from "../src/users/store.js";

describe("auth login/logout", () => {
  beforeEach(() => clearUsers());

  async function register() {
    await request(app)
      .post("/auth/register")
      .send({ email: "user@example.com", password: "password123" });
  }

  it("logs in with valid credentials and sets httpOnly cookie", async () => {
    await register();
    const res = await request(app)
      .post("/auth/login")
      .send({ email: "user@example.com", password: "password123" });

    expect(res.status).toBe(200);
    const cookies = res.headers["set-cookie"] as unknown as string[] | string;
    const cookieStr = Array.isArray(cookies) ? cookies.join(";") : String(cookies);
    expect(cookieStr).toMatch(/token=/);
    expect(cookieStr.toLowerCase()).toContain("httponly");
  });

  it("rejects invalid credentials", async () => {
    await register();
    const res = await request(app)
      .post("/auth/login")
      .send({ email: "user@example.com", password: "wrongpassword" });

    expect(res.status).toBe(401);
  });

  it("logout clears cookie", async () => {
    const res = await request(app).post("/auth/logout");
    expect(res.status).toBe(204);
    const cookies = res.headers["set-cookie"] as unknown as string[] | string;
    const cookieStr = Array.isArray(cookies) ? cookies.join(";") : String(cookies);
    expect(cookieStr).toMatch(/token=/);
  });
});