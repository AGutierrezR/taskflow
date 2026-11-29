import { Router } from "express";
import { registerSchema } from "../schemas/auth.js";
import { findByEmail, createUser } from "../users/store.js";
import { hashPassword } from "../lib/password.js";

export const authRouter = Router();

authRouter.post("/register", async (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ errors: parsed.error.flatten() });
  }

  const { email, password } = parsed.data;

  if (findByEmail(email)) {
    return res.status(409).json({ error: "Email already registered" });
  }

  const passwordHash = await hashPassword(password);
  const user = createUser(email, passwordHash);

  return res.status(201).json({ id: user.id, email: user.email });
});