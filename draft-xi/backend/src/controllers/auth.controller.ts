import type { Request, Response } from "express";
import { registerUser, loginUser } from "../services/auth.service.js";

export async function register(req: Request, res: Response) {
  try {
    const { name, email, username, password } = req.body;

    const user = await registerUser({
      name,
      email,
      username,
      password,
    });

    return res.status(201).json({
      success: true,
      message: "Account created successfully.",
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        username: user.username,
      },
    });
  } catch (error) {
    if (error instanceof Error) {
      const errors: Record<string, { status: number; message: string }> = {
        MISSING_FIELDS: {
          status: 400,
          message: "All fields are required.",
        },
        INVALID_EMAIL: {
          status: 400,
          message: "Please provide a valid email address.",
        },
        INVALID_USERNAME: {
          status: 400,
          message:
            "Username must be 3–20 characters and contain only letters, numbers or underscores.",
        },
        WEAK_PASSWORD: {
          status: 400,
          message: "Password must contain at least 8 characters.",
        },
        PASSWORD_TOO_LONG: {
          status: 400,
          message: "Password cannot exceed 72 characters.",
        },
        INVALID_NAME: {
          status: 400,
          message: "Name cannot exceed 100 characters.",
        },
        EMAIL_ALREADY_EXISTS: {
          status: 409,
          message: "Email is already registered.",
        },
        USERNAME_ALREADY_EXISTS: {
          status: 409,
          message: "Username is already taken.",
        },
      };

      const knownError = errors[error.message];

      if (knownError) {
        return res.status(knownError.status).json({
          success: false,
          message: knownError.message,
        });
      }
    }

    console.error("Registration failed:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create account.",
    });
  }
}

export async function login(
  req: Request,
  res: Response
) {
  try {
    const { email, password } = req.body;

    const result = await loginUser({
      email,
      password,
    });

    return res.status(200).json({
      success: true,
      message: 'Login successful.',
      data: result,
    });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === 'MISSING_CREDENTIALS') {
        return res.status(400).json({
          success: false,
          message: 'Email and password are required.',
        });
      }

      if (error.message === 'INVALID_CREDENTIALS') {
        return res.status(401).json({
          success: false,
          message: 'Invalid email or password.',
        });
      }

      if (error.message === 'JWT_SECRET_MISSING') {
        console.error('JWT_SECRET is missing.');

        return res.status(500).json({
          success: false,
          message: 'Authentication service is not configured.',
        });
      }
    }

    console.error('Login failed:', error);

    return res.status(500).json({
      success: false,
      message: 'Unable to log in.',
    });
  }
}