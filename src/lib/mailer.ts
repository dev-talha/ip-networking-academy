import nodemailer from "nodemailer";

interface SendMailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export async function sendMail({ to, subject, html, text }: SendMailOptions): Promise<{ sent: boolean; mode: "smtp" | "log" }> {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const port = Number(process.env.SMTP_PORT || 587);
  const from = process.env.SMTP_FROM || "IP Academy <noreply@abutalha.com.bd>";

  if (!host || !user || !pass) {
    console.log(`[MAILER-LOG-FALLBACK] To: ${to} | Subject: ${subject}`);
    return { sent: false, mode: "log" };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from,
    to,
    subject,
    html,
    text,
  });

  return { sent: true, mode: "smtp" };
}
