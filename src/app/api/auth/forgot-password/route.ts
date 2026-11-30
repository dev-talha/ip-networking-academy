import { NextResponse } from "next/server";
import crypto from "crypto";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { sendMail } from "@/lib/mailer";

const schema = z.object({ email: z.string().email() });

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Valid email required" }, { status: 400 });
    }

    const email = parsed.data.email.trim().toLowerCase();
    const user = await prisma.user.findUnique({ where: { email } });

    if (user) {
      const token = crypto.randomBytes(24).toString("hex");
      const expiresAt = new Date(Date.now() + 3600 * 1000);
      await prisma.passwordResetToken.create({
        data: { userId: user.id, token, expiresAt },
      });

      const baseUrl = process.env.NEXTAUTH_URL || "https://ip.abutalha.com.bd";
      const resetUrl = `${baseUrl}/reset-password?token=${token}`;
      await sendMail({
        to: email,
        subject: "Reset your IP Academy password",
        html: `<p>Hello ${user.name},</p><p><a href="${resetUrl}">Click here to reset your password</a> (expires in 1 hour).</p>`,
      });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Forgot password error:", err);
    return NextResponse.json({ error: "Request failed" }, { status: 500 });
  }
}
