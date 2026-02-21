import nodemailer from "nodemailer";

function bool(v) {
  return String(v).toLowerCase() === "true";
}

export function createMailer() {
  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_SECURE,
    SMTP_USER,
    SMTP_PASS,
  } = process.env;

  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
    throw new Error("SMTP is not configured. Please set SMTP_* in .env");
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: bool(SMTP_SECURE), // 465 true, 587 false
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
}
