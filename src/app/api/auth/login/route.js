import { NextResponse } from "next/server";
import { getPool } from "@/lib/db";
import jwt from "jsonwebtoken";
import crypto from "crypto";

export async function POST(req) {
  try {
    const { username, password } = await req.json();

    if (!username || !password) {
      return NextResponse.json(
        { message: "Username and password required" },
        { status: 400 }
      );
    }

    const pool = getPool();

    const [rows] = await pool.query(
      "SELECT * FROM login WHERE username=?",
      [username]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 }
      );
    }

    const user = rows[0];

    const hashedPassword = crypto
      .createHash("md5")
      .update(password)
      .digest("hex");

    if (hashedPassword !== user.password) {
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 }
      );
    }

    const token = jwt.sign(
      { id: user.id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    const response = NextResponse.json({
  message: "Login successful"
});

response.cookies.set("token", token, {
  httpOnly: true, // Prevents JS from accessing the cookie (XSS protection)
  secure: process.env.NODE_ENV === "production", // Only send over HTTPS in production
  path: "/", // Crucial: makes cookie available for the whole site
  maxAge: 60 * 60, // 1 hour in seconds
  sameSite: "lax", // CSRF protection
});

return response;

  } catch (error) {
    console.error("Login error:", error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}