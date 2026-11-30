import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { sendMail } from "@/lib/mailer";

const registerSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  password: z.string().min(6).max(100),
  country: z.string().min(2).max(80).default("Bangladesh"),
  experienceLevel: z.enum(["beginner", "intermediate", "advanced"]).default("beginner"),
  learningGoals: z.string().max(300).optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const email = parsed.data.email.trim().toLowerCase();
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 });
    }

    const passwordHash = await bcrypt.hash(parsed.data.password, 12);
    const token = crypto.randomBytes(24).toString("hex");
    const expiresAt = new Date(Date.now() + 24 * 3600 * 1000);

    const user = await prisma.user.create({
      data: {
        name: parsed.data.name.trim(),
        email,
        passwordHash,
        role: "STUDENT",
        profile: {
          create: {
            country: parsed.data.country,
            experienceLevel: parsed.data.experienceLevel,
            learningGoals: parsed.data.learningGoals || "",
          },
        },
        learningStreak: {
          create: {
            currentStreak: 1,
            longestStreak: 1,
          },
        },
        verificationTokens: {
          create: { token, expiresAt },
        },
      },
      select: { id: true, name: true, email: true, role: true },
    });

    const baseUrl = process.env.NEXTAUTH_URL || "https://ip.abutalha.com.bd";
    const verifyUrl = `${baseUrl}/verify-email?token=${token}`;
    await sendMail({
      to: email,
      subject: "Verify your IP Academy account",
      html: `<p>Welcome to IPv4 &amp; IPv6 Networking Academy, ${user.name}!</p><p><a href="${verifyUrl}">Click here to verify your email</a></p>`,
    });

    return NextResponse.json({ ok: true, user }, { status: 201 });
  } catch (err) {
    console.error("Register error:", err);
    return NextResponse.json({ error: "Registration failed" }, { status: 500 });
  }
}
