import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import {
  findUserByEmail,
  findUserByUsername,
  createUser,
} from "../repositories/auth.repository.js";

interface RegisterInput {
  name: string;
  email: string;
  username: string;
  password: string;
}

export async function registerUser(input: RegisterInput) {
  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();
  const username = input.username.trim().toLowerCase();
  const password = input.password;

  if (!name || !email || !username || !password) {
    throw new Error("MISSING_FIELDS");
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("INVALID_EMAIL");
  }

  if (username.length < 3 || username.length > 20) {
    throw new Error("INVALID_USERNAME");
  }

  if (!/^[a-zA-Z0-9_]+$/.test(username)) {
    throw new Error("INVALID_USERNAME");
  }

  if (password.length < 8) {
    throw new Error("WEAK_PASSWORD");
  }

  if (password.length > 72) {
    throw new Error("PASSWORD_TOO_LONG");
  }

  if (name.length > 100) {
    throw new Error("INVALID_NAME");
  }

  const existingEmail = await findUserByEmail(email);

  if (existingEmail) {
    throw new Error("EMAIL_ALREADY_EXISTS");
  }

  const existingUsername = await findUserByUsername(username);

  if (existingUsername) {
    throw new Error("USERNAME_ALREADY_EXISTS");
  }

  const passwordHash = await bcrypt.hash(password, 12);

  return createUser({
    name,
    email,
    username,
    passwordHash,
  });
}

interface LoginInput {
  email: string;
  password: string;
}

export async function loginUser(input: LoginInput) {
  if (
    typeof input.email !== "string" ||
    typeof input.password !== "string" ||
    !input.email.trim() ||
    !input.password
  ) {
    throw new Error("MISSING_CREDENTIALS");
  }

  const email = input.email.trim().toLowerCase();
  const password = input.password;

  const user = await findUserByEmail(email);

  if (!user) {
    throw new Error("INVALID_CREDENTIALS");
  }

  const passwordMatches = await bcrypt.compare(
    password,
    user.passwordHash
  );

  if (!passwordMatches) {
    throw new Error("INVALID_CREDENTIALS");
  }

  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    throw new Error("JWT_SECRET_MISSING");
  }

  const token = jwt.sign(
    { userId: user.id },
    jwtSecret,
    { expiresIn: "7d" }
  );

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      username: user.username,
    },
  };
}