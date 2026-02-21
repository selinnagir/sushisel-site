import { createMailer } from "../config/mailer.js";

export async function createReservation(req, res, next) {
  try {
    const data = req.validatedBody;

    const mailer = createMailer();

    const to = process.env.MAIL_TO || "info@sushisel.com";
    const from = process.env.MAIL_FROM || "Sushisel <info@sushisel.com>";

    const subject = `Yeni Rezervasyon: ${data.name} - ${data.date} ${data.time}`;

    const text = `Yeni rezervasyon geldi:

Ad Soyad: ${data.name}
Telefon: ${data.phone}
Kişi sayısı: ${data.people}
Tarih: ${data.date}
Saat: ${data.time}
Not: ${data.note || "-"}

(IP: ${req.ip})`;

    const html = `
      <div style="font-family:Arial,sans-serif;line-height:1.6">
        <h2>Yeni Rezervasyon</h2>
        <ul>
          <li><b>Ad Soyad:</b> ${escapeHtml(data.name)}</li>
          <li><b>Telefon:</b> ${escapeHtml(data.phone)}</li>
          <li><b>Kişi sayısı:</b> ${data.people}</li>
          <li><b>Tarih:</b> ${escapeHtml(data.date)}</li>
          <li><b>Saat:</b> ${escapeHtml(data.time)}</li>
          <li><b>Not:</b> ${escapeHtml(data.note || "-")}</li>
        </ul>
        <p style="color:#666;font-size:12px">IP: ${escapeHtml(req.ip)}</p>
      </div>
    `;

    await mailer.sendMail({ from, to, subject, text, html });

    return res.status(201).json({
      success: true,
      message: "Reservation created.",
    });
  } catch (err) {
    next(err);
  }
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

