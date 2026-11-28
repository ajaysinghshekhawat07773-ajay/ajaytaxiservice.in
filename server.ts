import "dotenv/config";
import express from "express";
import path from "path";
import fs from "fs";
import nodemailer from "nodemailer";

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.disable("x-powered-by");
app.use(express.json({ limit: "100kb" }));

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

// Helper function to save backups locally
function saveToBackup(fileName: string, data: Record<string, string>) {
  try {
    const filePath = path.join(process.cwd(), path.basename(fileName));
    let currentData: Record<string, unknown>[] = [];
    if (fs.existsSync(filePath)) {
      const parsed = JSON.parse(fs.readFileSync(filePath, "utf-8"));
      if (Array.isArray(parsed)) {
        currentData = parsed;
      }
    }
    currentData.push({ ...data, timestamp: new Date().toISOString() });
    fs.writeFileSync(filePath, JSON.stringify(currentData, null, 2), "utf-8");
  } catch (error) {
    console.error(`Error writing backup to ${fileName}:`, error);
  }
}

// Low-level SMTP email sender utilizing nodemailer
function sendSMTPFallback(
  toEmail: string,
  subject: string,
  htmlContent: string,
  onComplete: (err: Error | null) => void
) {
  const USER = process.env.EMAIL_USER;
  const PASS = process.env.EMAIL_PASS;

  if (!USER || !PASS) {
    console.warn("SMTP email variables (EMAIL_USER, EMAIL_PASS) are not configured.");
    return onComplete(new Error("SMTP credentials missing"));
  }

  // Create transporter for Gmail using verified SSL connection on port 465
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: USER,
      pass: PASS,
    },
  });

  const mailOptions = {
    from: `"Ajay Taxi Service" <${USER}>`,
    to: toEmail,
    subject: sanitizeHeader(subject),
    html: htmlContent,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error("Nodemailer SMTP Dispatch Error:", error);
      onComplete(error);
    } else {
      console.log("Email successfully dispatched via Nodemailer:", info.response);
      onComplete(null);
    }
  });
}

// Health check endpoint
app.get("/api/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

// API Routes
app.post("/api/booking", (req, res) => {
  const body = req.body && typeof req.body === "object" ? req.body : {};
  const name = cleanString(body.name, 100);
  const phone = cleanString(body.phone, 30);
  const pickup = cleanString(body.pickup, 200);
  const drop = cleanString(body.drop, 200);
  const date = cleanString(body.date, 30);
  const time = cleanString(body.time, 30);
  const vehicle = cleanString(body.vehicle, 100);

  if (!name || !phone || !pickup || !drop || !date || !time || !vehicle) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const bookingRecord = { name, phone, pickup, drop, date, time, vehicle };
  saveToBackup("bookings.json", bookingRecord);

  const year = new Date().getFullYear();
  const htmlContent = `
    <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 650px; margin: 30px auto; border-radius: 12px; box-shadow: 0 6px 18px rgba(0,0,0,0.15); overflow: hidden; border: 1px solid #e0e0e0;">
      <div style="background: linear-gradient(135deg, #0A2540, #1D4ED8); color: #fff; text-align: center; padding: 25px 15px;">
        <h1 style="margin: 0; font-size: 24px;">🚖 New Taxi Booking</h1>
        <p style="margin: 5px 0 0; font-size: 14px;">Booking Details Received</p>
      </div>
      <div style="background-color: #ffffff; padding: 25px;">
        <table style="width: 100%; border-collapse: separate; border-spacing: 0 10px;">
          <tr>
            <td style="width: 35%; font-weight: bold; color: #1D4ED8; padding: 8px;">Name</td>
            <td style="padding: 8px; color: #333;">${escapeHtml(name)}</td>
          </tr>
          <tr style="background-color: #f5f7ff;">
            <td style="font-weight: bold; color: #1D4ED8; padding: 8px;">Phone</td>
            <td style="padding: 8px; color: #333;">${escapeHtml(phone)}</td>
          </tr>
          <tr>
            <td style="font-weight: bold; color: #1D4ED8; padding: 8px;">Pickup</td>
            <td style="padding: 8px; color: #333;">${escapeHtml(pickup)}</td>
          </tr>
          <tr style="background-color: #f5f7ff;">
            <td style="font-weight: bold; color: #1D4ED8; padding: 8px;">Drop</td>
            <td style="padding: 8px; color: #333;">${escapeHtml(drop)}</td>
          </tr>
          <tr>
            <td style="font-weight: bold; color: #1D4ED8; padding: 8px;">Date</td>
            <td style="padding: 8px; color: #333;">${escapeHtml(date)}</td>
          </tr>
          <tr style="background-color: #f5f7ff;">
            <td style="font-weight: bold; color: #1D4ED8; padding: 8px;">Time</td>
            <td style="padding: 8px; color: #333;">${escapeHtml(time)}</td>
          </tr>
          <tr>
            <td style="font-weight: bold; color: #1D4ED8; padding: 8px;">Vehicle</td>
            <td style="padding: 8px; color: #333;">${escapeHtml(vehicle)}</td>
          </tr>
        </table>
        <p style="text-align: center; margin-top: 30px; color: #555; font-size: 14px;">
          Thank you for choosing Ajay Taxi Service! <br/>
          <span style="color: #1D4ED8;">We have processed your booking inquiry successfully.</span>
        </p>
      </div>
      <div style="background-color: #f0f4ff; text-align: center; padding: 15px; font-size: 12px; color: #555;">
        &copy; ${year} Ajay Taxi Service. All rights reserved.
      </div>
    </div>
  `;

  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    sendSMTPFallback("ajjubannaofficial@gmail.com", `New Taxi Booking from ${sanitizeHeader(name)}`, htmlContent, (err) => {
      if (err) {
        return res.status(200).json({
          message: "Booking received and saved! Email dispatch encountered a temporary issue.",
        });
      }
      return res.status(200).json({ message: "Booking received! Confirmation email sent." });
    });
  } else {
    return res.status(200).json({
      message: "Booking received and saved!",
    });
  }
});

app.post("/api/contact", (req, res) => {
  const body = req.body && typeof req.body === "object" ? req.body : {};
  const name = cleanString(body.name, 100);
  const email = cleanString(body.email, 160);
  const message = cleanString(body.message, 2000);

  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Please provide a valid email address" });
  }

  const contactRecord = { name, email, message };
  saveToBackup("contacts.json", contactRecord);

  const year = new Date().getFullYear();
  const htmlContent = `
    <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 650px; margin: 30px auto; border-radius: 12px; box-shadow: 0 6px 18px rgba(0,0,0,0.15); overflow: hidden; border: 1px solid #e0e0e0;">
      <div style="background: linear-gradient(135deg, #0A2540, #1D4ED8); color: #fff; text-align: center; padding: 25px 15px;">
        <h1 style="margin: 0; font-size: 24px;">📩 New Contact Message</h1>
        <p style="margin: 5px 0 0; font-size: 14px;">Message Details Received</p>
      </div>
      <div style="background-color: #ffffff; padding: 25px;">
        <table style="width: 100%; border-collapse: separate; border-spacing: 0 10px;">
          <tr>
            <td style="width: 30%; font-weight: bold; color: #1D4ED8; padding: 8px;">Name</td>
            <td style="padding: 8px; color: #333;">${escapeHtml(name)}</td>
          </tr>
          <tr style="background-color: #f5f7ff;">
            <td style="font-weight: bold; color: #1D4ED8; padding: 8px;">Email</td>
            <td style="padding: 8px; color: #333;">${escapeHtml(email)}</td>
          </tr>
          <tr>
            <td style="font-weight: bold; color: #1D4ED8; padding: 8px;">Message</td>
            <td style="padding: 8px; color: #333; white-space: pre-wrap;">${escapeHtml(message)}</td>
          </tr>
        </table>
        <p style="text-align: center; margin-top: 30px; color: #555; font-size: 14px;">
          Thank you for reaching out! <br/>
          <span style="color: #1D4ED8;">We value your message and will respond as soon as we can.</span>
        </p>
      </div>
      <div style="background-color: #f0f4ff; text-align: center; padding: 15px; font-size: 12px; color: #555;">
        &copy; ${year} Ajay Taxi Service. All rights reserved.
      </div>
    </div>
  `;

  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    sendSMTPFallback("ajjubannaofficial@gmail.com", `New Contact Message from ${sanitizeHeader(name)}`, htmlContent, (err) => {
      if (err) {
        return res.status(200).json({
          message: "Message received and saved! Email dispatch encountered a temporary issue.",
        });
      }
      return res.status(200).json({ message: "Message received! Contact email sent." });
    });
  } else {
    return res.status(200).json({
      message: "Message received and saved!",
    });
  }
});

// Return JSON 404 for unknown API routes
app.use("/api", (_req, res) => {
  res.status(404).json({ error: "API route not found" });
});

// Start integration with Vite standard dev/prod environment
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production static serving
    const distPath = fs.existsSync(path.join(process.cwd(), "dist", "index.html"))
      ? path.join(process.cwd(), "dist")
      : path.resolve(process.cwd(), "dist");

    // Block public access to bundled server files or source maps inside dist/
    app.use((req, res, next) => {
      if (/\.(cjs|map)$/i.test(req.path)) {
        return res.status(404).end();
      }
      next();
    });

    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Ajay Taxi Service server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
