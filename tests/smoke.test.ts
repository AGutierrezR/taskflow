import { describe, it, expect } from "vitest";
import { app } from "../src/app.js";

describe("smoke", () => {
  it("app is defined", () => {
    expect(app).toBeDefined();
  });
});
