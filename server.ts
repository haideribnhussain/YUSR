import express from "express";
import path from "path";
import nodemailer from "nodemailer";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

// Rate limiter helper structures
interface RateLimitInfo {
  count: number;
  resetTime: number;
}
const rateLimits = new Map<string, RateLimitInfo>();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parsers
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // API Route: Handle Booking Call and send two Emails
  app.post("/api/book", async (req, res) => {
    // 1. IP Hour-based Rate Limiter (Max 5 requests per IP per hour)
    const ip = (req.headers["x-forwarded-for"] as string || req.socket.remoteAddress || "127.0.0.1").split(",")[0].trim();
    const now = Date.now();
    const oneHour = 60 * 60 * 1000;

    let limitInfo = rateLimits.get(ip);
    if (limitInfo) {
      if (now > limitInfo.resetTime) {
        // Reset window if hour has passed
        limitInfo.count = 1;
        limitInfo.resetTime = now + oneHour;
      } else {
        if (limitInfo.count >= 5) {
          console.warn(`[Rate Limit] IP ${ip} exceeded booking attempts.`);
          return res.status(429).json({ success: false, error: "Rate limit exceeded" });
        }
        limitInfo.count += 1;
      }
    } else {
      limitInfo = {
        count: 1,
        resetTime: now + oneHour,
      };
      rateLimits.set(ip, limitInfo);
    }

    try {
      const { name, email, phone, service, message, dateString, timeSlot, timezone } = req.body;

      // 2. Validate inputs
      if (!name || !name.trim()) {
        return res.status(400).json({ success: false, error: "Name is required." });
      }
      if (!email || !email.trim()) {
        return res.status(400).json({ success: false, error: "Email is required." });
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({ success: false, error: "Invalid email format." });
      }

      console.log(`[Booking Request] IP ${ip} - Name: ${name}, Email: ${email}, Service: ${service}`);

      // Transporter configuration with fallback to Ethereal or safe placeholder
      let transporter: nodemailer.Transporter;
      const host = process.env.EMAIL_HOST;
      const user = process.env.EMAIL_USER;
      const pass = process.env.EMAIL_PASS;
      const port = parseInt(process.env.EMAIL_PORT || "587", 10);
      const secure = process.env.EMAIL_SECURE === "true";

      if (host && user && pass) {
        transporter = nodemailer.createTransport({
          host,
          port,
          secure,
          auth: { user, pass }
        });
      } else {
        console.log(`[SMTP] Missing credentials in environment. Creating debug Ethereal tester...`);
        const testAccount = await nodemailer.createTestAccount();
        transporter = nodemailer.createTransport({
          host: "smtp.ethereal.email",
          port: 587,
          secure: false,
          auth: {
            user: testAccount.user,
            pass: testAccount.pass
          }
        });
        console.log(`[SMTP] Ethereal account ready: user=${testAccount.user}`);
      }

      // 3. Build HTML Templates
      const computedDuration = timeSlot ? `${timeSlot} - ${timeSlot.replace(":00", ":15")}` : "Scheduled Time Slot";

      // Client Confirmation Template (Highly Polished Editorial Minimal Theme)
      const clientHtml = `
        <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; padding: 40px 20px; border: 1px solid #e1e1e1; background-color: #ffffff; color: #111111; line-height: 1.6;">
          <div style="border-bottom: 2px solid #111111; padding-bottom: 20px; margin-bottom: 30px;">
            <h1 style="font-size: 26px; text-transform: uppercase; letter-spacing: 2px; margin: 0; font-weight: normal; font-style: italic;">YUSR Agency</h1>
            <p style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.3em; margin: 5px 0 0 0; color: #666666;">Booking Confirmed</p>
          </div>
          <p style="font-size: 15px; margin-bottom: 20px;">Dear ${name},</p>
          <p style="font-size: 15px; margin-bottom: 20px;">Thank you for scheduling a discovery call with YUSR. We are looking forward to discussing your brand's growth and scale opportunities.</p>
          
          <div style="background-color: #f9f9f9; padding: 25px; margin: 30px 0; border-left: 2px solid #111111;">
            <h3 style="font-size: 13px; text-transform: uppercase; letter-spacing: 0.15em; margin-top: 0; margin-bottom: 15px; color: #111111;">Your Meeting Details</h3>
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr>
                <td style="padding: 6px 0; font-weight: bold; color: #666666; width: 35%">Service:</td>
                <td style="padding: 6px 0; color: #111111;">${service || "Discovery Call"}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; font-weight: bold; color: #666666;">Date:</td>
                <td style="padding: 6px 0; color: #111111;">${dateString || "To be decided"}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; font-weight: bold; color: #666666;">Time Slot:</td>
                <td style="padding: 6px 0; color: #111111;">${computedDuration}</td>
              </tr>
              <tr>
                <td style="padding: 6px 0; font-weight: bold; color: #666666;">Timezone:</td>
                <td style="padding: 6px 0; color: #666666; font-size: 12px;">${timezone || "Coordinated Universal Time"}</td>
              </tr>
            </table>
          </div>

          <p style="font-size: 14px; color: #555555; margin-bottom: 30px;">If you need to reschedule or change any specifications, please contact us by reply to this email.</p>
          <div style="border-top: 1px solid #e1e1e1; padding-top: 20px; font-size: 11px; text-align: center; color: #888888; font-family: sans-serif; letter-spacing: 1px; text-transform: uppercase;">
            YUSR Agency &copy; ${new Date().getFullYear()} &bull; Dubai, UAE
          </div>
        </div>
      `;

      // Agency Notification Template (Details Rich)
      const agencyHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 650px; margin: 0 auto; padding: 30px 20px; border: 1px solid #1a1a1a; background-color: #0b0b0b; color: #ffffff; line-height: 1.6;">
          <div style="border-bottom: 2px solid #3b82f6; padding-bottom: 15px; margin-bottom: 25px;">
            <h1 style="color: #3b82f6; margin: 0; font-size: 20px; text-transform: uppercase; letter-spacing: 2px;">NEW DISCOVERY MEETING</h1>
            <p style="color: #aaaaaa; margin: 5px 0 0 0; font-size: 12px;">YUSR Agency Website Booking Lead</p>
          </div>
          
          <p style="font-size: 15px;">A new discovery meeting has been successfully booked. Details are outlined below:</p>
          
          <div style="background-color: #161616; padding: 20px; margin: 25px 0; border: 1px solid #333333; border-radius: 6px;">
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr>
                <td style="padding: 8px; font-weight: bold; width: 30%; color: #999999; border-bottom: 1px solid #222222;">Full Name:</td>
                <td style="padding: 8px; color: #ffffff; border-bottom: 1px solid #222222;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 8px; font-weight: bold; color: #999999; border-bottom: 1px solid #222222;">Client Email:</td>
                <td style="padding: 8px; border-bottom: 1px solid #222222;"><a href="mailto:${email}" style="color: #3b82f6; text-decoration: none;">${email}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px; font-weight: bold; color: #999999; border-bottom: 1px solid #222222;">Phone Number:</td>
                <td style="padding: 8px; color: #ffffff; border-bottom: 1px solid #222222;">${phone || "Not specified"}</td>
              </tr>
              <tr>
                <td style="padding: 8px; font-weight: bold; color: #999999; border-bottom: 1px solid #222222;">Service Selected:</td>
                <td style="padding: 8px; color: #3b82f6; font-weight: bold; border-bottom: 1px solid #222222;">${service || "Discovery Call"}</td>
              </tr>
              <tr>
                <td style="padding: 8px; font-weight: bold; color: #999999; border-bottom: 1px solid #222222;">Appointment Date:</td>
                <td style="padding: 8px; color: #ffffff; border-bottom: 1px solid #222222;">${dateString || "To be defined"}</td>
              </tr>
              <tr>
                <td style="padding: 8px; font-weight: bold; color: #999999; border-bottom: 1px solid #222222;">Time Slot:</td>
                <td style="padding: 8px; color: #ffffff; border-bottom: 1px solid #222222;">${computedDuration}</td>
              </tr>
              <tr>
                <td style="padding: 8px; font-weight: bold; color: #999999; border-bottom: 1px solid #222222;">Timezone:</td>
                <td style="padding: 8px; color: #aaaaaa; border-bottom: 1px solid #222222;">${timezone || "N/A"}</td>
              </tr>
              <tr>
                <td style="padding: 8px; font-weight: bold; color: #999999; vertical-align: top;">Message Notes:</td>
                <td style="padding: 8px; color: #dddddd;">${message ? message.replace(/\n/g, "<br/>") : "No custom message provided."}</td>
              </tr>
            </table>
          </div>

          <p style="font-size: 13px; color: #999999;">IP Origin: ${ip}</p>
          <div style="text-align: center; margin-top: 30px;">
            <a href="mailto:${email}" style="display: inline-block; background-color: #3b82f6; color: #ffffff; padding: 12px 25px; text-decoration: none; font-weight: bold; border-radius: 4px; text-transform: uppercase; font-size: 13px;">Reply to ${name}</a>
          </div>
        </div>
      `;

      // 4. Send Emails
      const senderAddress = user ? `"YUSR Hub" <${user}>` : '"YUSR Booking System" <notifications@yusr.agency>';

      // a) Send confirmation email to client
      const infoClient = await transporter.sendMail({
        from: senderAddress,
        to: email,
        subject: `Discovery Call Schedule Confirmed - YUSR`,
        html: clientHtml
      });

      // b) Send notification email to agency
      const infoAgency = await transporter.sendMail({
        from: senderAddress,
        to: "info.yusr@gmail.com",
        subject: `📅 New YUSR Meeting Booked - ${name}`,
        html: agencyHtml
      });

      console.log(`[SMTP] Success clientMsgId=${infoClient.messageId} agencyMsgId=${infoAgency.messageId}`);

      // Ethereal debug logging aid
      if (!host) {
        console.log(`[SMTP Client Preview URL]: ${nodemailer.getTestMessageUrl(infoClient)}`);
        console.log(`[SMTP Agency Preview URL]: ${nodemailer.getTestMessageUrl(infoAgency)}`);
      }

      return res.json({ success: true, message: "Booking confirmed" });

    } catch (error: any) {
      console.error("[Booking Error] Failed to complete email processing:", error);
      return res.status(500).json({ success: false, error: error.message || "Failed to process booking email confirmation." });
    }
  });

  // Serve static assets in production, mount Vite development in local/dev
  if (process.env.NODE_ENV !== "production") {
    console.log("[Server] Launching in DEVELOPMENT mode with Vite dev middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("[Server] Launching in PRODUCTION mode serving statically compiled dist folder...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server fully booted on port ${PORT}`);
  });
}

startServer();
