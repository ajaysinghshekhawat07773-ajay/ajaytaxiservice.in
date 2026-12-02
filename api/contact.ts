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
  const email = cleanString(parsedBody.email, 160);
  const message = cleanString(parsedBody.message, 2000);

  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Please provide a valid email address" });
  }

  const USER = process.env.EMAIL_USER;
  const PASS = process.env.EMAIL_PASS;

  if (!USER || !PASS) {
    return res.status(200).json({ message: "Message received!" });
  }

  const year = new Date().getFullYear();
  const htmlContent = `
    <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 650px; margin: 30px auto; border-radius: 12px; box-shadow: 0 6px 18px rgba(0,0,0,0.15); overflow: hidden; border: 1px solid #e0e0e0;">
      <div style="background: linear-gradient(135deg, #0A2540, #1D4ED8); color: #fff; text-align: center; padding: 25px 15px;">
        <h1 style="margin: 0; font-size: 24px;">📩 New Contact Message</h1>
        <p style="margin: 5px 0 0; font-size: 14px;">Message Details Received</p>
      </div>
      <div style="background-color: #ffffff; padding: 25px;">
        <table style="width: 100%; border-collapse: separate; border-spacing: 0 10px;">
          <tr><td style="width: 30%; font-weight: bold; color: #1D4ED8; padding: 8px;">Name</td><td style="padding: 8px; color: #333;">${escapeHtml(name)}</td></tr>
          <tr style="background-color: #f5f7ff;"><td style="font-weight: bold; color: #1D4ED8; padding: 8px;">Email</td><td style="padding: 8px; color: #333;">${escapeHtml(email)}</td></tr>
          <tr><td style="font-weight: bold; color: #1D4ED8; padding: 8px;">Message</td><td style="padding: 8px; color: #333; white-space: pre-wrap;">${escapeHtml(message)}</td></tr>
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
      subject: sanitizeHeader(`New Contact Message from ${name}`),
      html: htmlContent,
    });

    return res.status(200).json({ message: "Message received! Contact email sent." });
  } catch (err) {
    console.error("Contact email dispatch error:", err);
    return res.status(200).json({ message: "Message received!" });
  }
}
