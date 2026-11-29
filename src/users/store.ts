import { randomUUID } from "node:crypto";

export interface User {
  id: string;
  email: string;
  passwordHash: string;
}

const users: User[] = [];

export function findByEmail(email: string): User | undefined {
  return users.find((u) => u.email === email);
}

export function createUser(email: string, passwordHash: string): User {
  const user: User = { id: randomUUID(), email, passwordHash };
  users.push(user);
  return user;
}

export function clearUsers(): void {
  users.length = 0;
}