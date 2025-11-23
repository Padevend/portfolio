import "dotenv/config";
import express, { Request, Response } from "express";
import cors from "cors";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

// Create transporter from environment variables
const transporter = nodemailer.createTransport({
  host: "smtp-relay.brevo.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.post("/api/send", async (req: Request, res: Response) => {
    transporter.verify((err, success) => {
      console.log(err || success);
    });
    try {
      const { name, email, subject, message } = req.body ?? {};

      if (!message || (!email && !name)) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      const toAddress = process.env.TO_EMAIL;

      const mailOptions = {
        from: process.env.TO_EMAIL,
        to: toAddress,
        subject: subject ?? `New contact message from ${name ?? email}`,
        text: [
          `Name: ${name ?? "N/A"}`,
          `Email: ${email ?? "N/A"}`,
          "",
          message,
        ].join("\n"),
        html: `<p><strong>Name:</strong> ${name ?? "N/A"}</p>
                           <p><strong>Email:</strong> ${email ?? "N/A"}</p>
                           <hr/>
                           <p>${(message ?? "").replace(/\n/g, "<br/>")}</p>`,
      };

      const info = await transporter.sendMail(mailOptions);
      return res.status(200).json({ success: true, messageId: info.messageId });
    } catch (err) {
      console.log(err);
      return res.status(500).json({
        error: "Failed to send email",
        details: (err as Error).message,
      });
    }
  });

  return app;
}
