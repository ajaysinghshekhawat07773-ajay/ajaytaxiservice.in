import nodemailer from "nodemailer";

interface ApiRequest {
  method?: string;
  body?: Record<string, unknown> | string;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (payload: Record<string, unknown>) => void;
  setHeader?: (name: string, value: string) => void;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function cleanString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "POST") {
    res.setHeader?.("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  let parsedBody: Record<string, unknown> = {};
  if (typeof req.body === "string") {
    try {
      parsedBody = JSON.parse(req.body);
    } catch {
      return res.status(400).json({ error: "Invalid JSON payload" });
    }
  } else if (req.body && typeof req.body === "object") {
    parsedBody = req.body;
  }

  const name = cleanString(parsedBody.name, 100);
  const phone = cleanString(parsedBody.phone, 30);
  const pickup = cleanString(parsedBody.pickup, 200);
  const drop = cleanString(parsedBody.drop, 200);
  const date = cleanString(parsedBody.date, 30);
  const time = cleanString(parsedBody.time, 30);
  const vehicle = cleanString(parsedBody.vehicle, 100);

  if (!name || !phone || !pickup || !drop || !date || !time || !vehicle) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const USER = process.env.EMAIL_USER;
  const PASS = process.env.EMAIL_PASS;

  if (!USER || !PASS) {
    return res.status(200).json({ message: "Booking received!" });
  }

  const year = new Date().getFullYear();
  const htmlContent = `
    <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 650px; margin: 30px auto; border-radius: 12px; box-shadow: 0 6px 18px rgba(0,0,0,0.15); overflow: hidden; border: 1px solid #e0e0e0;">
      <div style="background: linear-gradient(135deg, #0A2540, #1D4ED8); color: #fff; text-align: center; padding: 25px 15px;">
        <h1 style="margin: 0; font-size: 24px;">🚖 New Taxi Booking</h1>
        <p style="margin: 5px 0 0; font-size: 14px;">Booking Details Received</p>
      </div>
      <div style="background-color: #ffffff; padding: 25px;">
        <table style="width: 100%; border-collapse: separate; border-spacing: 0 10px;">
          <tr><td style="width: 35%; font-weight: bold; color: #1D4ED8; padding: 8px;">Name</td><td style="padding: 8px; color: #333;">${escapeHtml(name)}</td></tr>
          <tr style="background-color: #f5f7ff;"><td style="font-weight: bold; color: #1D4ED8; padding: 8px;">Phone</td><td style="padding: 8px; color: #333;">${escapeHtml(phone)}</td></tr>
          <tr><td style="font-weight: bold; color: #1D4ED8; padding: 8px;">Pickup</td><td style="padding: 8px; color: #333;">${escapeHtml(pickup)}</td></tr>
          <tr style="background-color: #f5f7ff;"><td style="font-weight: bold; color: #1D4ED8; padding: 8px;">Drop</td><td style="padding: 8px; color: #333;">${escapeHtml(drop)}</td></tr>
          <tr><td style="font-weight: bold; color: #1D4ED8; padding: 8px;">Date</td><td style="padding: 8px; color: #333;">${escapeHtml(date)}</td></tr>
          <tr style="background-color: #f5f7ff;"><td style="font-weight: bold; color: #1D4ED8; padding: 8px;">Time</td><td style="padding: 8px; color: #333;">${escapeHtml(time)}</td></tr>
          <tr><td style="font-weight: bold; color: #1D4ED8; padding: 8px;">Vehicle</td><td style="padding: 8px; color: #333;">${escapeHtml(vehicle)}</td></tr>
        </table>
      </div>
      <div style="background-color: #f0f4ff; text-align: center; padding: 15px; font-size: 12px; color: #555;">
        &copy; ${year} Ajay Taxi Service. All rights reserved.
      </div>
    </div>
  `;

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: USER, pass: PASS },
    });

    await transporter.sendMail({
      from: `"Ajay Taxi Service" <${USER}>`,
      to: "ajjubannaofficial@gmail.com",
      subject: sanitizeHeader(`New Taxi Booking from ${name}`),
      html: htmlContent,
    });

    return res.status(200).json({ message: "Booking received! Confirmation email sent." });
  } catch (err) {
    console.error("Booking email dispatch error:", err);
    return res.status(200).json({ message: "Booking received!" });
  }
}
